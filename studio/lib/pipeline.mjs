import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import { BASE_URL, JOBS_DIR, PREVIEWS_DIR, ROOT, TMP_DIR } from "./paths.mjs";
import { db, now, save } from "./store.mjs";
import { GALLERY, slug, validateConfig } from "./catalog.mjs";
import * as drive from "./drive.mjs";

const queue = [];
let current = null; // { rowId, cancel: () => void, canceled: boolean } — rowId null while a gallery preview renders

const rowById = (id) => db.rows.find((r) => r.id === id);
export const jobDir = (rowId) => path.join(JOBS_DIR, rowId);

function update(row, patch) {
  Object.assign(row, patch, { updatedAt: now() });
  save();
}
function log(row, line) {
  row.log = [...(row.log || []), `[${new Date().toLocaleTimeString("vi-VN")}] ${line}`].slice(-60);
  update(row, { message: line });
}

export function enqueue(rowId) {
  const row = rowById(rowId);
  if (!row || row.status === "running" || row.status === "queued") return false;
  update(row, { status: "queued", stage: null, progress: 0, message: "Đang chờ tới lượt…", log: [] });
  queue.push(rowId);
  setImmediate(work);
  return true;
}

export function cancel(rowId) {
  const qi = queue.indexOf(rowId);
  const row = rowById(rowId);
  if (qi >= 0) {
    queue.splice(qi, 1);
    if (row) update(row, { status: "canceled", message: "Đã huỷ." });
    return true;
  }
  if (current?.rowId === rowId) {
    current.canceled = true;
    current.cancel?.();
    return true;
  }
  return false;
}

export const isBusy = (rowId) => queue.includes(rowId) || current?.rowId === rowId;

async function work() {
  if (current) return;
  if (queue.length === 0) return runNextPreview();
  const rowId = queue.shift();
  const row = rowById(rowId);
  if (!row) return setImmediate(work);
  current = { rowId, cancel: null, canceled: false };
  update(row, { status: "running", startedAt: now() });
  try {
    await runRow(row, current);
    update(row, { status: "done", stage: null, progress: 100, finishedAt: now() });
  } catch (e) {
    const canceled = current.canceled;
    update(row, { status: canceled ? "canceled" : "error", message: canceled ? "Đã dừng." : e.message });
    if (!canceled) log(row, `Lỗi: ${e.message}`);
  } finally {
    current = null;
    setImmediate(work);
  }
}

function checkCanceled(job) {
  if (job.canceled) throw new Error("Đã dừng.");
}

function resolveConfig(row) {
  const script = db.scripts.find((s) => s.id === row.scriptId);
  if (!script) throw new Error("Chưa chọn kịch bản, hoặc kịch bản đã bị xoá khỏi thư viện.");
  log(row, `Dùng kịch bản “${script.name}” (${script.config.scenes.length} cảnh).`);
  return validateConfig(script.config, row.videoType);
}

function runAudio(row, job, configPath, dir) {
  const s = db.settings;
  const args = [
    path.join(ROOT, "scripts/generate_audio.sh"),
    "--config", configPath,
    "--out-json", path.join(dir, "audio.json"),
    "--out-audio-dir", dir,
    "--engine", s.engine,
    "--bpm", String(s.bpm || 110),
  ];
  if (s.voice) args.push("--voice", s.voice);
  if (s.engine === "vieneu" && Number(s.speed) && Number(s.speed) !== 1) {
    const sp = Number(s.speed);
    args.push("--speed", String(sp));
    // keep pauses in proportion to the faster/slower voice (defaults: lead-in .30, gap .45, tail .80)
    args.push("--lead-in", (0.3 / sp).toFixed(2), "--sentence-gap", (0.45 / sp).toFixed(2), "--scene-tail", (0.8 / sp).toFixed(2));
  }
  return new Promise((resolve, reject) => {
    const child = spawn("bash", args, { cwd: ROOT, env: { ...process.env, TMPDIR: TMP_DIR } });
    job.cancel = () => child.kill("SIGTERM");
    let tail = "";
    const onData = (d) => {
      tail = (tail + d).slice(-3000);
      for (const line of String(d).split(/\r?\n/)) {
        const t = line.trim();
        if (t && !/^\s*[\d%|█▏▎▍▌▋▊▉ ]+$/.test(t) && t.length < 240) log(row, t);
      }
    };
    child.stdout.on("data", onData);
    child.stderr.on("data", onData);
    child.on("error", reject);
    child.on("close", (code, signal) => {
      if (signal) return reject(new Error("Đã dừng."));
      if (code !== 0) return reject(new Error(`Sinh giọng đọc lỗi (code ${code}): ${tail.slice(-300)}`));
      resolve(JSON.parse(fs.readFileSync(path.join(dir, "audio.json"), "utf-8")));
    });
  });
}

// ---- Remotion: bundle once, rebundle when anything under src/ changes ----
let bundleCache = null; // { stamp, promise }
function srcStamp() {
  let max = 0;
  const walk = (d) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) walk(p);
      else max = Math.max(max, fs.statSync(p).mtimeMs);
    }
  };
  walk(path.join(ROOT, "src"));
  return max;
}
async function getBundle() {
  const stamp = srcStamp();
  if (!bundleCache || bundleCache.stamp !== stamp) {
    const { bundle } = await import("@remotion/bundler");
    const promise = bundle({
      entryPoint: path.join(ROOT, "src/index.ts"),
      outDir: path.join(TMP_DIR, "remotion-bundle"),
      publicDir: path.join(ROOT, "public"),
    });
    bundleCache = { stamp, promise };
    promise.catch(() => (bundleCache = null));
  }
  return bundleCache.promise;
}

/**
 * Apply the real TTS duration to a scene. Reveal moments (quiz / this-or-that) were authored against an
 * estimated duration, so re-anchor them on the spoken "Đáp án" (answer) cue, or 60% of the real length.
 */
function withRealTiming(sc, durationSec) {
  const out = { ...sc, durationSec };
  if (sc.revealAtSec != null) {
    const text = sc.narration ?? "";
    const cue = text.search(/Đáp án/i);
    const frac = cue > 0 ? cue / text.length : 0.6;
    out.revealAtSec = Math.round((0.3 + frac * Math.max(0, durationSec - 1.1)) * 10) / 10;
  }
  return out;
}

async function renderVideo(row, job, config, outFile) {
  const { selectComposition, renderMedia, makeCancelSignal } = await import("@remotion/renderer");
  log(row, "Đang đóng gói template Remotion…");
  const serveUrl = await getBundle();
  checkCanceled(job);
  const inputProps = { config };
  const composition = await selectComposition({ serveUrl, id: "DynamicReel", inputProps });
  const { cancelSignal, cancel } = makeCancelSignal();
  job.cancel = cancel;
  log(row, `Render ${Math.round(composition.durationInFrames / composition.fps)}s video…`);
  let lastPct = -1;
  await renderMedia({
    composition,
    serveUrl,
    codec: "h264",
    outputLocation: outFile,
    inputProps,
    cancelSignal,
    concurrency: Math.max(1, Math.floor(os.cpus().length / 2)),
    timeoutInMilliseconds: 60_000,
    onProgress: ({ progress }) => {
      const pct = Math.round(progress * 100);
      if (pct !== lastPct) {
        lastPct = pct;
        update(row, { progress: 40 + Math.round(pct * 0.5), message: `Đang render… ${pct}%` });
      }
    },
  });
}

export async function uploadRow(row) {
  if (!row.videoFile || !fs.existsSync(path.join(JOBS_DIR, row.videoFile)))
    throw new Error("Chưa có file video để tải lên.");
  const folder = db.folders.find((f) => f.id === row.folderId);
  const rootId = await drive.ensureFolder(db.settings.driveRootName || "Video Studio", null, db.settings.driveRootId);
  db.settings.driveRootId = rootId;
  const folderId = await drive.ensureFolder(folder?.name || "Chưa phân loại", rootId, folder?.driveFolderId);
  if (folder) folder.driveFolderId = folderId;
  const file = await drive.uploadFile(path.join(JOBS_DIR, row.videoFile), path.basename(row.videoFile), folderId);
  update(row, { driveFileId: file.id, driveLink: file.webViewLink, uploadedAt: now() });
  return file;
}

async function runRow(row, job) {
  const dir = jobDir(row.id);
  fs.mkdirSync(dir, { recursive: true });

  update(row, { stage: "script", progress: 3, driveLink: null, driveFileId: null, uploadError: null });
  const config = resolveConfig(row);
  checkCanceled(job);
  const configPath = path.join(dir, "config.json");
  fs.writeFileSync(configPath, JSON.stringify(config, null, 2));

  update(row, { stage: "audio", progress: 15 });
  log(row, `Sinh giọng đọc (${db.settings.engine}) + phụ đề + nhạc nền…`);
  const audio = await runAudio(row, job, configPath, dir);
  checkCanceled(job);

  const stamp = Date.now(); // cache-buster so Remotion never reuses a stale download
  const finalConfig = {
    ...config,
    scenes: config.scenes.map((sc) => withRealTiming(sc, audio.sceneDurations[sc.id] ?? sc.durationSec)),
    wordCaptions: audio.wordCaptions,
    audio: {
      voiceoverSrc: `${BASE_URL}/media/${row.id}/voiceover.mp3?v=${stamp}`,
      voiceoverVolume: 1,
      bgmSrc: `${BASE_URL}/media/${row.id}/bgm.mp3?v=${stamp}`,
      bgmVolume: 0.22,
      bgmFadeOutSec: 2,
    },
  };
  fs.writeFileSync(path.join(dir, "final-config.json"), JSON.stringify(finalConfig, null, 2));

  update(row, { stage: "render", progress: 40 });
  const scriptName = db.scripts.find((x) => x.id === row.scriptId)?.name;
  const fileName = `${slug(scriptName || row.title || config.id) || "video"}-${row.id.slice(-6)}.mp4`;
  for (const old of fs.readdirSync(dir).filter((f) => f.endsWith(".mp4"))) fs.unlinkSync(path.join(dir, old));
  await renderVideo(row, job, finalConfig, path.join(dir, fileName));
  update(row, { videoFile: `${row.id}/${fileName}`, progress: 92 });
  log(row, "Render xong.");

  if (row.output === "drive") {
    update(row, { stage: "upload", progress: 94 });
    log(row, "Đang tải lên Google Drive…");
    try {
      await uploadRow(row);
      log(row, "Đã tải lên Google Drive.");
    } catch (e) {
      // The video is done locally; a Drive problem should not hide that.
      update(row, { uploadError: e.message });
      log(row, `Video đã lưu máy nhưng chưa lên Drive: ${e.message}`);
      return;
    }
  }
  update(row, { uploadError: null, message: row.output === "drive" ? "Hoàn tất · đã lên Drive" : "Hoàn tất · đã lưu máy" });
}

// ---- Gallery previews: silent half-size renders, only when no real video is waiting ----
const previewQueue = [];
const previewState = new Map(); // id -> { key, state: "queued"|"rendering"|"error", progress, error }

let stampCache = { at: 0, value: 0 };
const cachedSrcStamp = () => {
  if (Date.now() - stampCache.at > 3000) stampCache = { at: Date.now(), value: srcStamp() };
  return stampCache.value;
};
/** Changes when the template or any Remotion source changes, so previews never go stale. */
const previewKey = (item) =>
  crypto.createHash("sha1").update(JSON.stringify(item.config) + item.videoType + cachedSrcStamp()).digest("hex").slice(0, 10);
const previewFiles = (item, key) => ({ video: `${item.id}-${key}.mp4`, poster: `${item.id}-${key}.jpg` });

export function previewStatus(item) {
  const key = previewKey(item);
  const files = previewFiles(item, key);
  if (fs.existsSync(path.join(PREVIEWS_DIR, files.video)) && fs.existsSync(path.join(PREVIEWS_DIR, files.poster)))
    return { state: "ready", ...files };
  const st = previewState.get(item.id);
  if (st?.key === key) return { state: st.state, progress: st.progress ?? 0, error: st.error ?? null };
  queuePreview(item);
  return { state: "queued", progress: 0 };
}

export function queuePreview(item, force = false) {
  const key = previewKey(item);
  if (force) for (const f of fs.readdirSync(PREVIEWS_DIR)) if (f.startsWith(`${item.id}-`)) fs.rmSync(path.join(PREVIEWS_DIR, f), { force: true });
  const st = previewState.get(item.id);
  if (st?.key === key && st.state !== "error") return;
  previewState.set(item.id, { key, state: "queued", progress: 0 });
  if (!previewQueue.includes(item.id)) previewQueue.push(item.id);
  setImmediate(work);
}

async function runNextPreview() {
  const id = previewQueue.shift();
  const item = GALLERY.find((g) => g.id === id);
  if (!item) return previewQueue.length && setImmediate(work);
  const key = previewKey(item);
  const st = { key, state: "rendering", progress: 0 };
  previewState.set(id, st);
  current = { rowId: null, cancel: null, canceled: false };
  try {
    const { selectComposition, renderMedia, renderStill } = await import("@remotion/renderer");
    const serveUrl = await getBundle();
    const inputProps = { config: validateConfig(item.config, item.videoType) };
    const composition = await selectComposition({ serveUrl, id: "DynamicReel", inputProps });
    const files = previewFiles(item, key);
    const tmpVideo = path.join(TMP_DIR, `preview-${files.video}`);
    const tmpPoster = path.join(TMP_DIR, `preview-${files.poster}`);
    await renderMedia({
      composition,
      serveUrl,
      codec: "h264",
      outputLocation: tmpVideo,
      inputProps,
      scale: 0.5,
      muted: true,
      concurrency: Math.max(1, Math.floor(os.cpus().length / 2)),
      onProgress: ({ progress }) => (st.progress = Math.round(progress * 95)),
    });
    await renderStill({
      composition,
      serveUrl,
      output: tmpPoster,
      inputProps,
      frame: Math.min(composition.durationInFrames - 1, 75), // ~2.5s: hook text fully in
      imageFormat: "jpeg",
      scale: 0.5,
    });
    for (const f of fs.readdirSync(PREVIEWS_DIR)) if (f.startsWith(`${id}-`)) fs.rmSync(path.join(PREVIEWS_DIR, f), { force: true });
    fs.renameSync(tmpVideo, path.join(PREVIEWS_DIR, files.video));
    fs.renameSync(tmpPoster, path.join(PREVIEWS_DIR, files.poster));
    previewState.delete(id);
  } catch (e) {
    Object.assign(st, { state: "error", error: e.message.slice(0, 300) });
    console.error(`[preview ${id}]`, e);
  } finally {
    current = null;
    setImmediate(work);
  }
}
