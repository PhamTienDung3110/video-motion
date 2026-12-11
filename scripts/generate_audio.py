#!/usr/bin/env python3
"""
Automated Vietnamese Voiceover + Word-Timestamp + 110 BPM Tech BGM Pipeline
for the Remotion Reel Explainer Template.

Engines supported:
  --engine vieneu  (default) pnnbao97/VieNeu-TTS v3 Turbo (48 kHz, ONNX CPU, Northern male "Hải Đăng")
  --engine edge    rany2/edge-tts (Microsoft Neural TTS vi-VN-NamMinhNeural, native word boundaries)

Outputs:
  - public/audio/voiceover.mp3     (-14 LUFS normalized 48 kHz voiceover)
  - public/audio/bgm.mp3           (48 kHz stereo 110 BPM modern synth-pop tech groove)
  - src/config/generatedAudio.ts   (exact scene durations + word-level karaoke captions)
"""

from __future__ import annotations

import argparse
import asyncio
import difflib
import json
import math
import os
import re
import subprocess
import sys
import tempfile
import unicodedata
from pathlib import Path
from typing import Dict, List, Optional, Tuple

import imageio_ffmpeg
import numpy as np
from scipy import signal
import soundfile as sf


ROOT = Path(__file__).resolve().parent.parent
SAMPLE_REEL_TS = ROOT / "src" / "config" / "sampleReel.ts"
OUT_AUDIO_DIR = ROOT / "public" / "audio"
OUT_TS_FILE = ROOT / "src" / "config" / "generatedAudio.ts"
SR = 48_000


def extract_scenes_from_ts(ts_path: Path) -> List[Dict]:
    """Parse scene id, narration, hideCaptions, and default durationSec from a .ts or .json config."""
    if ts_path.suffix.lower() == ".json":
        data = json.loads(ts_path.read_text(encoding="utf-8"))
        raw_scenes = data.get("scenes") if isinstance(data, dict) else None
        if not raw_scenes and isinstance(data, dict) and isinstance(data.get("config"), dict):
            raw_scenes = data["config"].get("scenes")
        if not raw_scenes:
            raise RuntimeError(f"No `scenes` array in {ts_path}")
        return [
            {
                "id": str(sc["id"]),
                "defaultDurationSec": float(sc.get("durationSec", 4.0)),
                "hideCaptions": bool(sc.get("hideCaptions", False)),
                "narration": str(sc.get("narration") or "").strip(),
            }
            for sc in raw_scenes
        ]
    # Use node with esbuild/strip or a lightweight regex block extractor per scene object.
    text = ts_path.read_text(encoding="utf-8")
    # Match each scene block inside `scenes: [ ... ]`
    scenes_match = re.search(r"scenes\s*:\s*\[(.*?)\]\s*,?\s*\}\s*;", text, re.S)
    if not scenes_match:
        raise RuntimeError(f"Could not find `scenes: [...]` in {ts_path}")
    body = scenes_match.group(1)

    # Split top-level scene objects by `id: "..."`
    id_matches = list(re.finditer(r'\bid\s*:\s*"([^"]+)"', body))
    scenes: List[Dict] = []
    for i, m in enumerate(id_matches):
        start = m.start()
        end = id_matches[i + 1].start() if i + 1 < len(id_matches) else len(body)
        chunk = body[start:end]

        scene_id = m.group(1)
        dur_m = re.search(r"\bdurationSec\s*:\s*([\d.]+)", chunk)
        dur = float(dur_m.group(1)) if dur_m else 4.0

        hide_m = re.search(r"\bhideCaptions\s*:\s*(true|false)", chunk)
        hide = hide_m.group(1) == "true" if hide_m else False

        # Match narration: "..." (possibly multiline string literal)
        nar_m = re.search(r'\bnarration\s*:\s*\n?\s*"((?:[^"\\]|\\.)*)"', chunk)
        narration = nar_m.group(1).replace('\\"', '"').replace("\\n", " ") if nar_m else ""

        scenes.append(
            {
                "id": scene_id,
                "defaultDurationSec": dur,
                "hideCaptions": hide,
                "narration": narration.strip(),
            }
        )
    return scenes


def normalize_token_for_match(token: str) -> str:
    t = token.lower()
    t = re.sub(r"[^\w\u00C0-\u1EF9]+", "", t)
    # Strip diacritics for robust fuzzy matching against Whisper output
    t_nfd = unicodedata.normalize("NFD", t)
    return "".join(ch for ch in t_nfd if unicodedata.category(ch) != "Mn")


_EN_ONES = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten",
            "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"]
_EN_TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"]


def en_number(n: int) -> str:
    """English words for 0..999 (enough for percentiles, status codes, model numbers)."""
    if n < 20:
        return _EN_ONES[n]
    if n < 100:
        return _EN_TENS[n // 10] + ("" if n % 10 == 0 else "-" + _EN_ONES[n % 10])
    rest = n % 100
    return _EN_ONES[n // 100] + " hundred" + ("" if rest == 0 else " " + en_number(rest))


def en_status_code(n: int) -> str:
    """HTTP-style reading: 429 -> 'four twenty-nine', 500 -> 'five hundred'."""
    if n % 100 == 0:
        return en_number(n)
    return _EN_ONES[n // 100] + " " + (("oh " + _EN_ONES[n % 100]) if n % 100 < 10 else en_number(n % 100))


# All-caps tokens that are said as words, not letter by letter.
EN_WORD_ACRONYMS = {
    "JSON": "JSON", "RAG": "rag", "HIPAA": "HIPAA", "FedRAMP": "FedRAMP", "SaaS": "SaaS", "CSAT": "C SAT",
    "NASA": "NASA", "OAuth": "O auth", "GitHub": "GitHub", "YAML": "YAML", "ONNX": "ONNX", "SKU": "S K U",
}
_EN_SPAN = re.compile(r"(<en>.*?</en>)")
_ACRONYM = re.compile(r"(?<![\w])([A-Z][A-Z0-9]*[A-Z0-9])s?(?![\w])")


def _spell_acronym(tok: str) -> str:
    parts = re.findall(r"[A-Z]|\d+", tok)
    return " ".join(en_number(int(x)) if x.isdigit() else x for x in parts)


def prepare_tts_text(narration: str) -> str:
    """Make VieNeu-TTS v3 Turbo (bilingual sea-g2p) read English terms in English.

    Rule for every video: technical terms stay in English in the script and are spoken
    with English pronunciation. sea-g2p already reads ordinary English words (context
    window, fallback, tenant...) as English, but reads many all-caps acronyms with
    Vietnamese letter names (MCP -> "mờ xê pê"). Wrapping a span in <en>…</en> forces
    English, and spelling acronyms as separate letters gives English letter names.
    Digits inside <en> are not expanded, so numbers there are written as English words.
    """
    s = narration
    # Vietnamese numbers that the normalizer reads awkwardly.
    for pattern, repl in [
        (r"\b2026\b", "hai nghìn không trăm hai mươi sáu"),
        (r"\b99,6%", "chín mươi chín phẩy sáu phần trăm"),
    ]:
        s = re.sub(pattern, repl, s)
    # Special English forms (each becomes an <en> span).
    specials = [
        (r"\bClaude\.ai\b", lambda m: "<en>Claude dot A I</en>"),
        (r"\b[pP](\d{2})\b", lambda m: f"<en>P {en_number(int(m.group(1)))}</en>"),
        (r"\bA/B\b", lambda m: "<en>A B</en>"),
        (r"\b([1-5])xx\b", lambda m: f"<en>{_EN_ONES[int(m.group(1))]} x x</en>"),
        (r"\b(HTTP|[Ll]ỗi|[Mm]ã)\s+([1-5]\d\d)\b",
         lambda m: m.group(1) + " " + f"<en>{en_status_code(int(m.group(2)))}</en>"),
        (r"\b([A-Za-z]+)_([A-Za-z_]+)\b", lambda m: "<en>" + m.group(0).replace("_", " ") + "</en>"),
        (r"\bVS Code\b", lambda m: "<en>V S Code</en>"),
    ]
    for pattern, fn in specials:
        s = re.sub(pattern, fn, s)

    def per_plain_span(text: str) -> str:
        for word, spoken in EN_WORD_ACRONYMS.items():
            text = re.sub(rf"(?<![\w]){re.escape(word)}(?![\w])", f"<en>{spoken}</en>", text)
        out = []
        for part in _EN_SPAN.split(text):
            if part.startswith("<en>"):
                out.append(part)
                continue
            out.append(_ACRONYM.sub(lambda m: f"<en>{_spell_acronym(m.group(1))}</en>"
                                    if sum(c.isalpha() for c in m.group(1)) >= 2 else m.group(0), part))
        return "".join(out)

    return "".join(p if p.startswith("<en>") else per_plain_span(p) for p in _EN_SPAN.split(s))


def trim_silence(wav: np.ndarray, sr: int, threshold_db: float = -38.0, pad_sec: float = 0.04) -> np.ndarray:
    if wav.size == 0:
        return wav
    peak = float(np.max(np.abs(wav)))
    if peak < 1e-6:
        return wav
    thresh = peak * (10.0 ** (threshold_db / 20.0))
    # Smooth envelope with 15ms window
    win = max(1, int(sr * 0.015))
    env = np.convolve(np.abs(wav), np.ones(win) / win, mode="same")
    idx = np.flatnonzero(env > thresh)
    if idx.size == 0:
        return wav
    pad = int(sr * pad_sec)
    s = max(0, int(idx[0]) - pad)
    e = min(len(wav), int(idx[-1]) + pad)
    out = wav[s:e].copy()
    # 8ms anti-click edge fade
    fade = min(int(sr * 0.008), len(out) // 4)
    if fade > 1:
        ramp = np.linspace(0.0, 1.0, fade, dtype=np.float32)
        out[:fade] *= ramp
        out[-fade:] *= ramp[::-1]
    return out


def resample_audio(wav: np.ndarray, src_sr: int, dst_sr: int) -> np.ndarray:
    if src_sr == dst_sr:
        return wav.astype(np.float32)
    g = math.gcd(src_sr, dst_sr)
    up, down = dst_sr // g, src_sr // g
    return signal.resample_poly(wav, up, down).astype(np.float32)


def align_words_energy_fallback(
    display_words: List[str],
    wav: np.ndarray,
    sr: int,
    clip_start_sec: float,
) -> List[Dict]:
    """Syllable-weighted alignment inside active voice bounds of a single scene clip."""
    dur = len(wav) / sr
    if not display_words or dur <= 0:
        return []
    weights = [max(2.0, len(normalize_token_for_match(w)) + (1.5 if re.search(r"[,.;:?!]$", w) else 0.0)) for w in display_words]
    total = sum(weights)
    cursor = clip_start_sec
    out = []
    for w, wt in zip(display_words, weights):
        wdur = (wt / total) * dur
        out.append({"text": w, "startSec": round(cursor, 3), "endSec": round(cursor + wdur, 3)})
        cursor += wdur
    return out


def align_words_with_whisper(
    display_words: List[str],
    wav: np.ndarray,
    sr: int,
    clip_start_sec: float,
    clip_dur_sec: float,
    whisper_model,
) -> List[Dict]:
    """Run faster-whisper word timestamps on a 16 kHz numpy array (bypassing PyAV)
    and align back onto exact ground-truth script words."""
    if not display_words:
        return []
    try:
        audio_16k = resample_audio(wav, sr, 16_000)
        segments, _ = whisper_model.transcribe(
            audio_16k,
            language="vi",
            word_timestamps=True,
            vad_filter=False,
            beam_size=3,
        )
        w_words: List[Tuple[str, float, float]] = []
        for seg in segments:
            for w in seg.words or []:
                txt = w.word.strip()
                if txt:
                    w_words.append((txt, float(w.start), float(w.end)))
    except Exception as e:
        print(f"  [align] whisper error ({e}), falling back to proportional alignment")
        w_words = []

    if len(w_words) < max(2, len(display_words) // 3):
        return align_words_energy_fallback(display_words, wav, sr, clip_start_sec)

    gt_norm = [normalize_token_for_match(w) for w in display_words]
    asr_norm = [normalize_token_for_match(w[0]) for w in w_words]

    matcher = difflib.SequenceMatcher(None, gt_norm, asr_norm, autojunk=False)
    mapped: List[Optional[Tuple[float, float]]] = [None] * len(display_words)

    for tag, i1, i2, j1, j2 in matcher.get_opcodes():
        if tag == "equal":
            for k in range(i2 - i1):
                mapped[i1 + k] = (w_words[j1 + k][1], w_words[j1 + k][2])
        elif tag == "replace" and (j2 - j1) > 0:
            span_s = w_words[j1][1]
            span_e = w_words[j2 - 1][2]
            span_dur = max(0.05, span_e - span_s)
            n = i2 - i1
            weights = [max(2.0, len(gt_norm[i1 + k])) for k in range(n)]
            tot = sum(weights)
            cur = span_s
            for k in range(n):
                d = (weights[k] / tot) * span_dur
                mapped[i1 + k] = (cur, cur + d)
                cur += d

    # Fill any unmapped ("delete") gaps by interpolating between known neighbor anchors
    n = len(display_words)
    i = 0
    while i < n:
        if mapped[i] is not None:
            i += 1
            continue
        gap_start = i
        while i < n and mapped[i] is None:
            i += 1
        gap_end = i  # exclusive
        t_left = mapped[gap_start - 1][1] if gap_start > 0 and mapped[gap_start - 1] else 0.0
        t_right = mapped[gap_end][0] if gap_end < n and mapped[gap_end] else clip_dur_sec
        if t_right <= t_left:
            t_right = min(clip_dur_sec, t_left + 0.18 * (gap_end - gap_start))
        cnt = gap_end - gap_start
        step = (t_right - t_left) / cnt
        for k in range(cnt):
            mapped[gap_start + k] = (t_left + k * step, t_left + (k + 1) * step)

    result = []
    for word, pair in zip(display_words, mapped):
        s, e = pair if pair else (0.0, clip_dur_sec)
        s = max(0.0, min(clip_dur_sec, s))
        e = max(s + 0.04, min(clip_dur_sec, e))
        result.append(
            {
                "text": word,
                "startSec": round(clip_start_sec + s, 3),
                "endSec": round(clip_start_sec + e, 3),
            }
        )
    return result


def split_sentences(text: str) -> List[str]:
    """Split a scene narration into natural sentences/clauses for deliberate study pauses."""
    parts = [p.strip() for p in re.split(r"(?<=[.?!;])\s+", text.strip()) if p.strip()]
    return parts if parts else [text.strip()]


def time_stretch_audio(wav: np.ndarray, sr: int, speed: float, ffmpeg_exe: str, tmp_dir: Path, tag: str) -> np.ndarray:
    """Pitch-preserving tempo change via FFmpeg atempo filter (e.g. speed=0.90 = 10% calmer)."""
    if abs(speed - 1.0) < 1e-3 or wav.size == 0:
        return wav
    in_wav = tmp_dir / f"{tag}_in.wav"
    out_wav = tmp_dir / f"{tag}_out.wav"
    sf.write(str(in_wav), wav, sr)
    # Clamp within single atempo range [0.5, 2.0]
    spd = max(0.5, min(2.0, speed))
    subprocess.run(
        [
            ffmpeg_exe,
            "-y",
            "-i",
            str(in_wav),
            "-af",
            f"atempo={spd:.3f}",
            "-ar",
            str(sr),
            "-ac",
            "1",
            str(out_wav),
        ],
        capture_output=True,
        check=True,
    )
    stretched, _ = sf.read(str(out_wav), dtype="float32")
    return np.asarray(stretched, dtype=np.float32).squeeze()


def synth_vieneu(
    scenes: List[Dict],
    voice: str,
    precision: str,
    ref_audio: Optional[str],
    ref_text: Optional[str],
    tmp_dir: Path,
    ffmpeg_exe: str,
    speed: float = 1.0,
    lead_in_sec: float = 0.25,
    sentence_gap_sec: float = 0.35,
    scene_tail_sec: float = 0.50,
) -> Tuple[List[np.ndarray], List[Dict], Dict[str, float]]:
    from vieneu import Vieneu
    from faster_whisper import WhisperModel

    print(
        f"Loading VieNeu-TTS v3 Turbo (ONNX CPU, precision={precision}, voice={voice!r}, "
        f"speed={speed:.2f}x, sentence_gap={sentence_gap_sec:.2f}s, scene_tail={scene_tail_sec:.2f}s)..."
    )
    tts = Vieneu(mode="v3turbo", precision=precision)

    print("Loading faster-whisper (base, int8 CPU) for exact word-level karaoke alignment...")
    whisper_model = WhisperModel("base", device="cpu", compute_type="int8")

    clips: List[np.ndarray] = []
    captions: List[Dict] = []
    scene_durations: Dict[str, float] = {}

    timeline_cursor = 0.0
    gap_samples = int(round(sentence_gap_sec * SR))
    gap_zeros = np.zeros(gap_samples, dtype=np.float32)

    for idx, sc in enumerate(scenes):
        sid = sc["id"]
        narration = sc["narration"]
        if not narration:
            dur = sc["defaultDurationSec"]
            clips.append(np.zeros(int(dur * SR), dtype=np.float32))
            scene_durations[sid] = round(dur, 2)
            timeline_cursor += dur
            continue

        sentences = split_sentences(narration)
        print(f"  [{idx+1:02d}/{len(scenes)}] Synthesizing {sid} ({len(sentences)} câu): {narration}")

        sent_wavs: List[np.ndarray] = []
        sent_spans: List[Tuple[str, np.ndarray, float]] = []  # (orig_sentence, wav, local_offset_sec)
        local_cursor = 0.0

        for s_idx, sent in enumerate(sentences):
            tts_text = prepare_tts_text(sent)
            if ref_audio:
                swav = tts.infer(
                    text=tts_text,
                    ref_audio=ref_audio,
                    ref_text=ref_text,
                    apply_watermark=False,
                )
            else:
                swav = tts.infer(
                    text=tts_text,
                    voice=voice,
                    apply_watermark=False,
                )
            swav = np.asarray(swav, dtype=np.float32).squeeze()
            swav = resample_audio(swav, tts.sample_rate, SR)
            swav = trim_silence(swav, SR)
            swav = time_stretch_audio(swav, SR, speed, ffmpeg_exe, tmp_dir, f"{sid}_s{s_idx}")

            sent_spans.append((sent, swav, local_cursor))
            sent_wavs.append(swav)
            local_cursor += len(swav) / SR
            if s_idx < len(sentences) - 1 and gap_samples > 0:
                sent_wavs.append(gap_zeros)
                local_cursor += sentence_gap_sec

        wav = np.concatenate(sent_wavs) if sent_wavs else np.zeros(0, dtype=np.float32)
        clip_dur = len(wav) / SR

        lead_in = lead_in_sec
        tail = max(1.6, scene_tail_sec) if sc["hideCaptions"] else scene_tail_sec
        scene_dur = max(3.2, round(lead_in + clip_dur + tail, 2))
        scene_durations[sid] = scene_dur

        if not sc["hideCaptions"]:
            # Align each sentence individually against its exact audio slice -> razor-sharp sync!
            for orig_sent, swav, local_off in sent_spans:
                words = orig_sent.split()
                aligned = align_words_with_whisper(
                    words,
                    swav,
                    SR,
                    clip_start_sec=timeline_cursor + lead_in + local_off,
                    clip_dur_sec=len(swav) / SR,
                    whisper_model=whisper_model,
                )
                captions.extend(aligned)

        total_samples = int(round(scene_dur * SR))
        buf = np.zeros(total_samples, dtype=np.float32)
        start_sample = int(round(lead_in * SR))
        end_sample = min(total_samples, start_sample + len(wav))
        buf[start_sample:end_sample] = wav[: end_sample - start_sample]
        clips.append(buf)

        print(f"      -> voice={clip_dur:.2f}s, scene={scene_dur:.2f}s")
        timeline_cursor += scene_dur

    return clips, captions, scene_durations


async def _edge_tts_one(text: str, voice: str, rate: str, out_mp3: Path) -> List[Dict]:
    import edge_tts

    comm = edge_tts.Communicate(text=text, voice=voice, rate=rate, boundary="WordBoundary")
    words: List[Dict] = []
    with open(out_mp3, "wb") as f:
        async for chunk in comm.stream():
            if chunk["type"] == "audio":
                f.write(chunk["data"])
            elif chunk["type"] == "WordBoundary":
                s = chunk["offset"] / 10_000_000.0
                d = chunk["duration"] / 10_000_000.0
                words.append({"text": chunk["text"], "startSec": s, "endSec": s + d})
    return words


def synth_edge(
    scenes: List[Dict],
    voice: str,
    rate: str,
    tmp_dir: Path,
    ffmpeg_exe: str,
) -> Tuple[List[np.ndarray], List[Dict], Dict[str, float]]:
    clips: List[np.ndarray] = []
    captions: List[Dict] = []
    scene_durations: Dict[str, float] = {}
    timeline_cursor = 0.0

    for idx, sc in enumerate(scenes):
        sid = sc["id"]
        narration = sc["narration"]
        if not narration:
            dur = sc["defaultDurationSec"]
            clips.append(np.zeros(int(dur * SR), dtype=np.float32))
            scene_durations[sid] = round(dur, 2)
            timeline_cursor += dur
            continue

        print(f"  [{idx+1:02d}/{len(scenes)}] Edge-TTS {sid}: {narration}")
        mp3_path = tmp_dir / f"{sid}.mp3"
        wav_path = tmp_dir / f"{sid}.wav"
        wb = asyncio.run(_edge_tts_one(narration, voice, rate, mp3_path))
        subprocess.run(
            [ffmpeg_exe, "-y", "-i", str(mp3_path), "-ar", str(SR), "-ac", "1", str(wav_path)],
            capture_output=True,
            check=True,
        )
        wav, _ = sf.read(str(wav_path), dtype="float32")
        clip_dur = len(wav) / SR
        lead_in = 0.18 if idx > 0 else 0.25
        tail = 1.4 if sc["hideCaptions"] else 0.32
        scene_dur = max(2.8, round(lead_in + clip_dur + tail, 2))
        scene_durations[sid] = scene_dur

        if not sc["hideCaptions"]:
            if wb:
                for w in wb:
                    captions.append(
                        {
                            "text": w["text"],
                            "startSec": round(timeline_cursor + lead_in + w["startSec"], 3),
                            "endSec": round(timeline_cursor + lead_in + w["endSec"], 3),
                        }
                    )
            else:
                captions.extend(
                    align_words_energy_fallback(narration.split(), wav, SR, timeline_cursor + lead_in)
                )

        total_samples = int(round(scene_dur * SR))
        buf = np.zeros(total_samples, dtype=np.float32)
        start_sample = int(round(lead_in * SR))
        end_sample = min(total_samples, start_sample + len(wav))
        buf[start_sample:end_sample] = wav[: end_sample - start_sample]
        clips.append(buf)
        timeline_cursor += scene_dur

    return clips, captions, scene_durations


def generate_tech_bgm(duration_sec: float, bpm: float = 110.0) -> np.ndarray:
    """
    Synthesize a lush, studio-clean 48 kHz stereo 110 BPM modern chill-tech
    explainer instrumental in B minor (Bm7 -> Gmaj7 -> Dmaj7 -> Aadd9).
    Carved gently around 400–2400 Hz so male Vietnamese voiceover cuts through clearly.
    """
    n_samples = int(math.ceil(duration_sec * SR))
    t = np.arange(n_samples, dtype=np.float64) / SR
    beat_sec = 60.0 / bpm
    bar_sec = beat_sec * 4.0

    # MIDI note -> Hz
    def midi_hz(m: float) -> float:
        return 440.0 * (2.0 ** ((m - 69.0) / 12.0))

    # 4-bar progression in B minor / D major: Bm7 -> Gmaj7 -> Dmaj7 -> Aadd9
    chords = [
        [47, 54, 57, 62, 66],  # Bm7 (B2, F#3, A3, D4, F#4)
        [43, 50, 54, 59, 62],  # Gmaj7 (G2, D3, F#3, B3, D4)
        [50, 57, 61, 66, 69],  # Dmaj7 (D3, A3, C#4, F#4, A4)
        [45, 52, 57, 61, 64],  # Aadd9 / A (A2, E3, A3, C#4, E4)
    ]
    bass_notes = [35, 31, 38, 33]  # B1, G1, D2, A1

    left = np.zeros(n_samples, dtype=np.float64)
    right = np.zeros(n_samples, dtype=np.float64)

    n_bars = int(math.ceil(duration_sec / bar_sec)) + 1

    # 1. Warm Stereo Detuned Pad + Sub-Bass
    for bar_idx in range(n_bars):
        b_start = int(bar_idx * bar_sec * SR)
        b_end = min(n_samples, int((bar_idx + 1) * bar_sec * SR))
        if b_start >= n_samples:
            break
        seg_len = b_end - b_start
        seg_t = np.arange(seg_len, dtype=np.float64) / SR
        chord = chords[bar_idx % 4]

        # Smooth chord envelope to avoid clicks at bar transitions
        env = np.ones(seg_len, dtype=np.float64)
        att = min(int(0.08 * SR), seg_len // 4)
        rel = min(int(0.08 * SR), seg_len // 4)
        env[:att] = np.linspace(0.0, 1.0, att)
        env[-rel:] = np.linspace(1.0, 0.0, rel)

        pad_l = np.zeros(seg_len, dtype=np.float64)
        pad_r = np.zeros(seg_len, dtype=np.float64)
        for note in chord:
            f = midi_hz(note)
            # Soft warm triangle/sine hybrid with slight stereo detune
            ph_l = 2 * np.pi * (f * 0.9985) * seg_t
            ph_r = 2 * np.pi * (f * 1.0015) * seg_t
            pad_l += (np.sin(ph_l) + 0.25 * np.sin(2 * ph_l) + 0.08 * np.sin(3 * ph_l))
            pad_r += (np.sin(ph_r) + 0.25 * np.sin(2 * ph_r) + 0.08 * np.sin(3 * ph_r))

        pad_l = (pad_l / len(chord)) * env * 0.19
        pad_r = (pad_r / len(chord)) * env * 0.19

        # Warm sub-bass with gentle rhythmic pulse
        bf = midi_hz(bass_notes[bar_idx % 4])
        bass = (np.sin(2 * np.pi * bf * seg_t) + 0.35 * np.sin(4 * np.pi * bf * seg_t)) * env * 0.22

        left[b_start:b_end] += pad_l + bass
        right[b_start:b_end] += pad_r + bass

    # 2. Modern Electric Pluck / Marimba Arpeggio (8th-note melodic pattern)
    arp_pattern = [1, 2, 3, 4, 3, 2, 4, 3]
    eighth_sec = beat_sec / 2.0
    n_eighths = int(math.ceil(duration_sec / eighth_sec))
    pluck_len = int(0.42 * SR)
    pt = np.arange(pluck_len, dtype=np.float64) / SR
    pluck_env = np.exp(-pt * 9.5) * (1.0 - np.exp(-pt * 280.0))

    for step in range(n_eighths):
        bar_idx = step // 8
        pos_in_bar = step % 8
        # Subtle syncopated velocity so it breathes musically
        vel = [0.85, 0.45, 0.72, 0.55, 0.80, 0.42, 0.68, 0.50][pos_in_bar]
        chord = chords[bar_idx % 4]
        note = chord[arp_pattern[pos_in_bar]] + 12  # octave up for airy sparkle
        f = midi_hz(note)
        # Soft FM Rhodes/bell pluck
        tone = (
            np.sin(2 * np.pi * f * pt + 0.45 * np.exp(-pt * 18.0) * np.sin(2 * np.pi * 2 * f * pt))
            + 0.18 * np.sin(2 * np.pi * 3 * f * pt) * np.exp(-pt * 22.0)
        ) * pluck_env * (0.11 * vel)

        s = int(step * eighth_sec * SR)
        e = min(n_samples, s + pluck_len)
        if s >= n_samples:
            break
        pan = 0.35 if (step % 2 == 0) else 0.65
        left[s:e] += tone[: e - s] * (1.0 - pan) * 1.4
        right[s:e] += tone[: e - s] * pan * 1.4

        # Subtle ping-pong delay (dotted 8th = 0.75 * beat_sec)
        ds = s + int(0.75 * beat_sec * SR)
        de = min(n_samples, ds + pluck_len)
        if ds < n_samples:
            echo = tone[: de - ds] * 0.28
            left[ds:de] += echo * pan * 1.4
            right[ds:de] += echo * (1.0 - pan) * 1.4

    # 3. Sidechain ducking envelope locked to quarter-note kicks
    beat_phase = (t % beat_sec) / beat_sec
    sidechain = 0.72 + 0.28 * np.minimum(1.0, beat_phase * 2.8)
    left *= sidechain
    right *= sidechain

    # 4. Crisp Modern Drums (Punchy soft kick, warm clap/snare, subtle 8th hi-hats)
    rng = np.random.default_rng(42)
    kick_len = int(0.18 * SR)
    kt = np.arange(kick_len, dtype=np.float64) / SR
    kick_freq = 48.0 + 95.0 * np.exp(-kt * 32.0)
    kick_phase = 2 * np.pi * np.cumsum(kick_freq) / SR
    kick = np.sin(kick_phase) * np.exp(-kt * 16.0) * 0.34

    snare_len = int(0.14 * SR)
    st = np.arange(snare_len, dtype=np.float64) / SR
    noise_bp = signal.sosfilt(signal.butter(3, [900, 5500], btype="bandpass", fs=SR, output="sos"), rng.standard_normal(snare_len))
    snare = (noise_bp * np.exp(-st * 26.0) * 0.22 + np.sin(2 * np.pi * 190 * st) * np.exp(-st * 34.0) * 0.14)

    hat_len = int(0.05 * SR)
    ht = np.arange(hat_len, dtype=np.float64) / SR
    hat_noise = signal.sosfilt(signal.butter(3, 6500, btype="highpass", fs=SR, output="sos"), rng.standard_normal(hat_len))
    hat = hat_noise * np.exp(-ht * 75.0) * 0.08

    n_beats = int(math.ceil(duration_sec / beat_sec))
    for beat in range(n_beats):
        bs = int(beat * beat_sec * SR)
        b_in_bar = beat % 4
        # Kick on 1 & 3 (plus subtle ghost kick on 3.5)
        if b_in_bar in (0, 2):
            ke = min(n_samples, bs + kick_len)
            if bs < n_samples:
                left[bs:ke] += kick[: ke - bs]
                right[bs:ke] += kick[: ke - bs]
        if b_in_bar == 2:
            gs = bs + int(0.5 * beat_sec * SR)
            ge = min(n_samples, gs + kick_len)
            if gs < n_samples:
                left[gs:ge] += kick[: ge - gs] * 0.55
                right[gs:ge] += kick[: ge - gs] * 0.55
        # Soft clap/snare on 2 & 4
        if b_in_bar in (1, 3):
            se = min(n_samples, bs + snare_len)
            if bs < n_samples:
                left[bs:se] += snare[: se - bs]
                right[bs:se] += snare[: se - bs]
        # 8th-note closed hi-hats
        for sub, gain in ((0.0, 0.8), (0.5, 0.5)):
            hs = bs + int(sub * beat_sec * SR)
            he = min(n_samples, hs + hat_len)
            if hs < n_samples:
                left[hs:he] += hat[: he - hs] * gain
                right[hs:he] += hat[: he - hs] * gain

    stereo = np.stack([left, right], axis=1)

    # Gentle low-pass smoothing at 9.5 kHz + subtle soft clip so it sounds warm and silky
    lp_sos = signal.butter(2, 9500, btype="lowpass", fs=SR, output="sos")
    stereo = signal.sosfilt(lp_sos, stereo, axis=0)
    # Soft fade-in (0.4s) & fade-out (2.0s)
    fi = min(int(0.4 * SR), n_samples // 4)
    fo = min(int(2.0 * SR), n_samples // 4)
    stereo[:fi] *= np.linspace(0.0, 1.0, fi)[:, None]
    stereo[-fo:] *= np.linspace(1.0, 0.0, fo)[:, None]
    stereo = np.tanh(stereo * 1.15) * 0.75
    return stereo.astype(np.float32)


def write_generated_ts(
    out_ts_file: Path,
    engine: str,
    voice: str,
    scene_durations: Dict[str, float],
    captions: List[Dict],
) -> None:
    lines = [
        "// AUTO-GENERATED by scripts/generate_audio.py — do not hand-edit timestamps.",
        f"// Engine: {engine} | Voice: {voice}",
        'import type { WordCaption } from "../types/schema";',
        "",
        "export const GENERATED_AUDIO_META = "
        + json.dumps({"engine": engine, "voice": voice}, ensure_ascii=False, indent=2)
        + " as const;",
        "",
        "export const GENERATED_SCENE_DURATIONS: Record<string, number> = "
        + json.dumps(scene_durations, ensure_ascii=False, indent=2)
        + ";",
        "",
        "export const GENERATED_WORD_CAPTIONS: WordCaption[] = "
        + json.dumps(captions, ensure_ascii=False, indent=2)
        + ";",
        "",
    ]
    out_ts_file.write_text("\n".join(lines), encoding="utf-8")


def main() -> None:
    parser = argparse.ArgumentParser(description="Generate Vietnamese voiceover, karaoke timestamps, and 110 BPM BGM.")
    parser.add_argument("--config", default=str(SAMPLE_REEL_TS), help="Path to scene config .ts file")
    parser.add_argument("--out-ts", default=str(OUT_TS_FILE), help="Path to output generatedAudio .ts file")
    parser.add_argument("--out-prefix", default="", help="Optional filename prefix in public/audio/ (e.g. 'aws-s3-')")
    parser.add_argument("--out-audio-dir", default=None, help="Directory for voiceover/bgm mp3 (default: public/audio)")
    parser.add_argument("--out-json", default=None, help="Write durations + captions as JSON here instead of the .ts file")
    parser.add_argument("--engine", choices=["vieneu", "edge"], default="vieneu")
    parser.add_argument("--voice", default=None, help="Preset voice name (default: 'Hải Đăng' for vieneu, 'vi-VN-NamMinhNeural' for edge)")
    parser.add_argument("--precision", choices=["fp32", "int8"], default="fp32", help="VieNeu ONNX precision (use fp32 on non-VNNI CPUs)")
    parser.add_argument("--ref-audio", default=None, help="Optional 3-8s reference clip for VieNeu instant voice cloning")
    parser.add_argument("--ref-text", default=None, help="Transcript of ref-audio if cloning")
    parser.add_argument("--edge-rate", default="+8%", help="Speaking rate for edge-tts (e.g. +8%%)")
    parser.add_argument("--speed", type=float, default=1.0, help="Pitch-preserving voice tempo (e.g. 0.90 = 10%% slower/calmer)")
    parser.add_argument("--lead-in", type=float, default=0.30, help="Silence before speech at start of each scene (seconds)")
    parser.add_argument("--sentence-gap", type=float, default=0.45, help="Pause between sentences inside a scene (seconds)")
    parser.add_argument("--scene-tail", type=float, default=0.80, help="Digest hold time after last word before scene transitions (seconds)")
    parser.add_argument("--bpm", type=float, default=110.0, help="BGM tempo in BPM")
    args = parser.parse_args()

    config_path = Path(args.config).resolve()
    out_ts_path = Path(args.out_ts).resolve()
    prefix = args.out_prefix
    global OUT_AUDIO_DIR
    if args.out_audio_dir:
        OUT_AUDIO_DIR = Path(args.out_audio_dir).resolve()

    voice = args.voice or ("Hải Đăng" if args.engine == "vieneu" else "vi-VN-NamMinhNeural")
    ffmpeg_exe = imageio_ffmpeg.get_ffmpeg_exe()
    OUT_AUDIO_DIR.mkdir(parents=True, exist_ok=True)

    scenes = extract_scenes_from_ts(config_path)
    print(f"Loaded {len(scenes)} scenes from {config_path}")

    with tempfile.TemporaryDirectory(prefix="reel_audio_") as td:
        tmp_dir = Path(td)
        if args.engine == "vieneu":
            clips, captions, scene_durations = synth_vieneu(
                scenes,
                voice=voice,
                precision=args.precision,
                ref_audio=args.ref_audio,
                ref_text=args.ref_text,
                tmp_dir=tmp_dir,
                ffmpeg_exe=ffmpeg_exe,
                speed=args.speed,
                lead_in_sec=args.lead_in,
                sentence_gap_sec=args.sentence_gap,
                scene_tail_sec=args.scene_tail,
            )
        else:
            clips, captions, scene_durations = synth_edge(
                scenes,
                voice=voice,
                rate=args.edge_rate,
                tmp_dir=tmp_dir,
                ffmpeg_exe=ffmpeg_exe,
            )

        full_voice = np.concatenate(clips)
        total_dur = len(full_voice) / SR
        raw_voice_wav = tmp_dir / "voice_raw.wav"
        sf.write(str(raw_voice_wav), full_voice, SR)

        # Normalize voiceover to -14 LUFS (Reels/Shorts standard) & encode clean 192 kbps MP3
        out_voice_mp3 = OUT_AUDIO_DIR / f"{prefix}voiceover.mp3"
        subprocess.run(
            [
                ffmpeg_exe,
                "-y",
                "-i",
                str(raw_voice_wav),
                "-af",
                "highpass=f=75,loudnorm=I=-14:TP=-1.0:LRA=5",
                "-ar",
                str(SR),
                "-ac",
                "2",
                "-b:a",
                "192k",
                str(out_voice_mp3),
            ],
            capture_output=True,
            check=True,
        )
        print(f"Wrote normalized voiceover: {out_voice_mp3} ({total_dur:.2f}s)")

        # Synthesize matching 110 BPM BGM and normalize to -20 LUFS (sits smoothly under voice)
        print(f"Synthesizing {total_dur + 2.0:.1f}s stereo {args.bpm:.0f} BPM tech BGM...")
        bgm = generate_tech_bgm(total_dur + 2.0, bpm=args.bpm)
        raw_bgm_wav = tmp_dir / "bgm_raw.wav"
        sf.write(str(raw_bgm_wav), bgm, SR)

        out_bgm_mp3 = OUT_AUDIO_DIR / f"{prefix}bgm.mp3"
        subprocess.run(
            [
                ffmpeg_exe,
                "-y",
                "-i",
                str(raw_bgm_wav),
                "-af",
                "equalizer=f=950:t=q:w=1.2:g=-3.5,loudnorm=I=-20:TP=-1.5:LRA=6",
                "-ar",
                str(SR),
                "-ac",
                "2",
                "-b:a",
                "192k",
                str(out_bgm_mp3),
            ],
            capture_output=True,
            check=True,
        )
        print(f"Wrote BGM: {out_bgm_mp3}")

    if args.out_json:
        Path(args.out_json).write_text(
            json.dumps(
                {
                    "engine": args.engine,
                    "voice": voice,
                    "sceneDurations": scene_durations,
                    "wordCaptions": captions,
                },
                ensure_ascii=False,
            ),
            encoding="utf-8",
        )
        print(f"Wrote {args.out_json} ({len(captions)} synced word captions across {len(scene_durations)} scenes).")
        return
    write_generated_ts(out_ts_path, args.engine, voice, scene_durations, captions)
    print(f"Wrote {out_ts_path} ({len(captions)} synced word captions across {len(scene_durations)} scenes).")


if __name__ == "__main__":
    main()

