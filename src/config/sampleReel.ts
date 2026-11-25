import { staticFile } from "remotion";
import { LAYOUT } from "../theme/tokens";
import type { ReelProjectConfig } from "../types/schema";
import {
  GENERATED_SCENE_DURATIONS,
  GENERATED_WORD_CAPTIONS,
} from "./generatedAudio";

/**
 * Full 13-scene template demo reproducing every visual archetype of the
 * Nghiền AI Facebook Reel (vertical dark-tech explainer style).
 *
 * Edit `narration` or any scene below, then run `npm run audio` to regenerate
 * the 48 kHz VieNeu-TTS voiceover, synced word-level karaoke timestamps, and 110 BPM BGM.
 */
const BASE_REEL_CONFIG: ReelProjectConfig = {
  id: "rea-video-style-demo",
  platform: "facebook",
  captionSafeMode: "reel-safe",
  fps: LAYOUT.fps,
  transitionFrames: LAYOUT.transitionFrames,
  scenes: [
    // 1. HOOK — Pain point + Player scrubbing mockup + 3 question chips
    {
      id: "01-hook",
      type: "hook-player",
      durationSec: 3.8,
      accent: "purple",
      headlineTop: "Video này",
      headlineBottom: "dựng kiểu gì?",
      chips: [
        { label: "Quay thật?", accent: "green" },
        { label: "AI?", accent: "purple" },
        { label: "Code?", accent: "amber" },
      ],
      narration: "Thấy một video hay mà không biết người ta dựng kiểu gì?",
    },

    // 2. SOCIAL PROOF — GitHub repo zoom + animated star counter
    {
      id: "02-github-proof",
      type: "showcase-zoom",
      durationSec: 4.6,
      accent: "purple",
      eyebrow: "TRÊN GITHUB",
      title: "rea-video",
      windowUrl: "github.com/JuneYaooo/rea-video",
      content: {
        kind: "github-repo",
        owner: "JuneYaooo",
        repo: "rea-video",
        description:
          "Reverse-engineer any video, shot by shot: tells whether each shot was filmed, AI-generated or coded, and how to remake it.",
        starsLabel: "3.7k",
        forksLabel: "531",
        commitsLabel: "66 Commits",
      },
      zoom: {
        fromScale: 1,
        toScale: 1.42,
        originX: 88,
        originY: 16,
        startFrame: 16,
      },
      footer: {
        kind: "countup",
        from: 0.4,
        to: 3.7,
        decimals: 1,
        suffix: "K",
        icon: "star",
        label: "sao · 10 ngày",
        statAccent: "amber",
      },
      narration:
        "rea-video phân tích ngược từng cảnh cho bạn, gần bốn nghìn sao trên GitHub chỉ sau mười ngày.",
    },

    // 3. STEP 01 — Pipeline split diagram (dark-mode consistent) + 4 badges
    {
      id: "03-split",
      type: "showcase-zoom",
      durationSec: 4.8,
      accent: "blue",
      stepNumber: "01",
      eyebrow: "TÁCH NHỎ",
      title: "Cắt cảnh, tách tiếng",
      windowUrl: "docs/rea-flow_en.svg",
      content: {
        kind: "pipeline-flow",
        title: "A worked example: product video → shots + 3 audio stems",
        steps: [
          {
            num: "1",
            label: "Split",
            sub: "cut shots & audio",
            tags: [
              { text: "0:00–0:06", accent: "amber" },
              { text: "0:06–0:11", accent: "blue" },
              { text: "0:11–0:16", accent: "purple" },
            ],
          },
          {
            num: "2",
            label: "Evidence",
            sub: "frames + noise + stems",
            tags: [
              { text: "60fps cadence", accent: "green" },
              { text: "Sensor noise", accent: "blue" },
              { text: "AIGC metadata", accent: "purple" },
            ],
          },
          {
            num: "3",
            label: "Decide",
            sub: "hard evidence first",
            tags: [
              { text: "Live action", accent: "green" },
              { text: "AI video", accent: "purple" },
              { text: "Code render", accent: "amber" },
            ],
          },
        ],
      },
      footer: {
        kind: "badges",
        items: [
          { icon: "scissors", label: "Từng cảnh", accent: "blue" },
          { icon: "mic", label: "Giọng", accent: "green" },
          { icon: "music", label: "Nhạc", accent: "purple" },
          { icon: "spark", label: "Tiếng động", accent: "amber" },
        ],
      },
      narration:
        "Đưa vào một video, nó cắt thành từng cảnh, tách riêng giọng nói, nhạc và tiếng động.",
    },

    // 4. CLASSIFICATION — 6 timeline slots + tilted stamp legends
    {
      id: "04-classification",
      type: "classification",
      durationSec: 4.2,
      accent: "purple",
      eyebrow: "TỪNG CẢNH MỘT",
      titleTop: "Quay, AI",
      titleBottom: "hay code?",
      slots: [
        { icon: "camera", accent: "green" },
        { icon: "monitor", accent: "blue" },
        { icon: "robot", accent: "purple" },
        { icon: "robot", accent: "purple" },
        { icon: "laptop", accent: "amber" },
        { icon: "camera", accent: "green" },
      ],
      legends: [
        { icon: "camera", label: "Quay thật", accent: "green" },
        { icon: "robot", label: "AI tạo", accent: "purple" },
        { icon: "laptop", label: "Dựng bằng code", accent: "amber" },
      ],
      footnote: "* Ví dụ minh họa",
      narration:
        "Mỗi cảnh được phán xét: quay thật, do AI tạo, hay dựng bằng code.",
    },

    // 5. STEP 02 — AI Video row highlight
    {
      id: "05-ai-shot",
      type: "showcase-zoom",
      durationSec: 4.2,
      accent: "purple",
      stepNumber: "02",
      eyebrow: "CẢNH AI",
      title: "Câu lệnh dựng lại",
      windowUrl: "README · What it can break down",
      content: {
        kind: "markdown-table",
        heading: "What it can break down",
        columns: ["Video type", "Examples", "What you get"],
        highlightRowIndex: 1,
        rows: [
          [
            "Live footage",
            "Talking-head, tabletop, product demo, vlog",
            "Setups, camera positions, framing, lighting, color grade",
          ],
          [
            "AI video",
            "Text/image-to-video, AI short drama, AI MV",
            "Evidence, reverse-engineered prompt per shot, which model to use",
          ],
          [
            "Avatar",
            "Portrait driven by audio, lip-sync",
            "Which shots are avatar, what portrait & audio needed",
          ],
          [
            "Code / template",
            "Kinetic type, UI demos, charts, cards",
            "Text, layout & motion timing ready for Remotion",
          ],
        ],
      },
      footer: {
        kind: "badges",
        items: [
          { icon: "doc", label: "Câu lệnh từng cảnh", accent: "purple" },
          { icon: "brain", label: "Nên dùng mô hình nào", accent: "blue" },
        ],
      },
      narration:
        "Cảnh AI thì có câu lệnh dựng lại, kèm gợi ý nên dùng mô hình nào.",
    },

    // 6. LIVE FOOTAGE — Same README table, green highlight on row 0
    {
      id: "06-live-footage",
      type: "showcase-zoom",
      durationSec: 4.0,
      accent: "green",
      eyebrow: "CẢNH QUAY THẬT",
      title: "Máy, khung, đèn, màu",
      windowUrl: "README · What it can break down",
      content: {
        kind: "markdown-table",
        heading: "What it can break down",
        columns: ["Video type", "Examples", "What you get"],
        highlightRowIndex: 0,
        rows: [
          [
            "Live footage",
            "Talking-head, tabletop, product demo, vlog",
            "Setups, camera positions, framing, lighting, color grade",
          ],
          [
            "AI video",
            "Text/image-to-video, AI short drama, AI MV",
            "Evidence, reverse-engineered prompt per shot, which model to use",
          ],
          [
            "Avatar",
            "Portrait driven by audio, lip-sync",
            "Which shots are avatar, what portrait & audio needed",
          ],
          [
            "Code / template",
            "Kinetic type, UI demos, charts, cards",
            "Text, layout & motion timing ready for Remotion",
          ],
        ],
      },
      footer: {
        kind: "badges",
        items: [
          { icon: "pin", label: "Vị trí máy", accent: "green" },
          { icon: "frame", label: "Góc khung", accent: "blue" },
          { icon: "bulb", label: "Ánh sáng", accent: "amber" },
          { icon: "palette", label: "Màu", accent: "purple" },
        ],
      },
      narration:
        "Cảnh quay thật thì có vị trí máy, góc khung, ánh sáng và màu.",
    },

    // 7. AUDIO & SUBTITLE REPORT — Blue glow + waveform report
    {
      id: "07-audio-report",
      type: "showcase-zoom",
      durationSec: 4.6,
      accent: "blue",
      eyebrow: "BÁO CÁO MẪU",
      title: "Cả phụ đề và âm thanh",
      windowUrl: "Báo cáo mẫu · Audio breakdown",
      content: {
        kind: "audio-report",
        heading: "Audio breakdown",
        metrics: [
          "Overall loudness: -14.1 LUFS, peak: -0.6 dBFS, LRA: 2.0 LU",
          "Voiceover: ~200 words/min, studio normalized (AI TTS signature)",
          "Background music: 100% duration, ~110 BPM, steady 4/4 tech groove",
          "Scene rhythm: 15 smooth dissolves (~4.4s / 2 musical bars avg)",
        ],
        verdictLines: [
          "Audio source: TTS voiceover + royalty-free synth BGM",
          "Separated stems: stems/vocals.wav · stems/music.wav · stems/sfx.wav",
        ],
      },
      highlightRect: { x: 2.5, y: 31, width: 95, height: 37 },
      footer: {
        kind: "badges",
        items: [
          { icon: "caption", label: "Phụ đề", accent: "blue" },
          { icon: "scissors", label: "Điểm cắt", accent: "red" },
          { icon: "bpm", label: "BPM", accent: "purple" },
          { icon: "voice", label: "Người hay AI", accent: "green" },
        ],
      },
      narration:
        "Ngoài phần hình, nó còn đọc phụ đề, điểm cắt, nhịp nhạc, và giọng là người thật hay AI.",
    },

    // 8. ACCURACY & CAVEAT — Benchmark table + compare pill
    {
      id: "08-accuracy",
      type: "showcase-zoom",
      durationSec: 4.8,
      accent: "amber",
      eyebrow: "VIDEO ĐÃ NÉN",
      title: "Cần thêm Gemini",
      windowUrl: "README · Accuracy",
      content: {
        kind: "accuracy-table",
        heading: "Accuracy (weighted by shot duration)",
        columns: ["Mode", "Original (16)", "Compressed (10)"],
        highlightColIndex: 2,
        rows: [
          ["Tools only (offline, free)", "99.6%", "88.6%"],
          ["+ vision model (Gemini)", "99.6%", "99.6%"],
          ["+ agent visual review", "99.8%", "100%"],
        ],
        footnote:
          "Video tải từ mạng bị nén sẽ mất dấu vân tay nhiễu cảm biến — gắn thêm Gemini để kéo độ chính xác lên >99%.",
      },
      highlightRect: { x: 64, y: 18, width: 32, height: 47 },
      footer: {
        kind: "compare",
        leftValue: "88.6%",
        rightValue: "99.6% với Gemini",
        accent: "green",
      },
      narration:
        "Video gốc chính xác trên 98%. Video tải từ mạng bị nén lại thì thấp hơn, cần thêm Gemini để đạt 99,6%.",
    },

    // 9. INSTALL — One-line agent terminal typer
    {
      id: "09-install",
      type: "terminal",
      durationSec: 5.0,
      accent: "green",
      eyebrow: "CÀI ĐẶT",
      titleTop: "Một câu",
      titleBottom: "gửi cho agent",
      terminalTitle: "Claude Code · Codex",
      commandText:
        "Install https://github.com/\nJuneYaooo/rea-video,\nthen break down this video:\nvideo.mp4",
      footnote: "Câu lệnh mẫu trong README · cần Python 3.10+ và ffmpeg",
      narration:
        "Cài chỉ bằng một câu: bảo Claude Code hoặc Codex cài repo này, rồi phân tích video của bạn.",
    },

    // 10. PRICING — 2 stacked color-coded cards
    {
      id: "10-pricing",
      type: "info-cards",
      durationSec: 4.2,
      accent: "green",
      eyebrow: "CHI PHÍ",
      cards: [
        {
          icon: "toolbox",
          title: "Công cụ offline",
          subtitle: "Miễn phí · Apache-2.0",
          accent: "green",
        },
        {
          icon: "eye",
          title: "Mô hình đọc hình",
          subtitle: "Gemini, Doubao...\ntrả phí theo dịch vụ",
          accent: "amber",
        },
      ],
      footnote: "Không có mô hình vẫn chạy được",
      narration:
        "Công cụ chạy offline miễn phí, còn mô hình đọc hình thì trả phí theo dịch vụ.",
    },

    // 11. WARNING STAMP — Ethics / Do & Don't + slamming stamp
    {
      id: "11-warning",
      type: "warning-stamp",
      durationSec: 3.8,
      accent: "red",
      eyebrow: "NHỚ NHÉ",
      doCard: { icon: "grad", title: "Học cách dựng" },
      dontCard: { icon: "ban", title: "Đăng lại video\ncủa người khác" },
      stampText: "TỰ QUAY · TỰ TẠO",
      footnote: 'README · FAQ: "Can I just repost someone else\'s video? No."',
      narration:
        "Nhớ, dùng để học cách dựng, đừng đăng lại video của người khác.",
    },

    // 12. RECAP SAVE — Centered bookmark + 3 colored summary bars
    {
      id: "12-recap",
      type: "recap-save",
      durationSec: 3.4,
      accent: "purple",
      title: "Lưu lại",
      items: [
        { icons: ["scissors"], label: "Cắt cảnh · tách tiếng", accent: "blue" },
        {
          icons: ["camera", "robot", "laptop"],
          label: "Quay, AI hay code",
          accent: "purple",
        },
        { icons: ["wrench"], label: "Kế hoạch làm lại", accent: "green" },
      ],
      footerUrl: "github.com/JuneYaooo/rea-video",
      narration: "Lưu lại cho lần tới gặp video hay!",
    },

    // 13. CTA OUTRO — White speech bubble + platform-aware CTA button (tight tail!)
    {
      id: "13-cta",
      type: "cta-outro",
      durationSec: 4.5,
      accent: "purple",
      hideCaptions: true,
      questionLines: ["Bạn muốn mổ xẻ", "kiểu video nào nhất?"],
      commentPrompt: "Bình luận cho mình biết nhé",
      narration:
        "Theo dõi trang và bình luận cho mình biết bạn muốn mổ xẻ kiểu video nào nhất nhé!",
    },
  ],
};

export const SAMPLE_REEL_CONFIG: ReelProjectConfig = {
  ...BASE_REEL_CONFIG,
  audio: {
    voiceoverSrc: staticFile("audio/voiceover.mp3"),
    voiceoverVolume: 1,
    bgmSrc: staticFile("audio/bgm.mp3"),
    bgmVolume: 0.24,
    bgmFadeOutSec: 2,
  },
  wordCaptions: GENERATED_WORD_CAPTIONS,
  scenes: BASE_REEL_CONFIG.scenes.map((scene) => ({
    ...scene,
    durationSec: GENERATED_SCENE_DURATIONS[scene.id] ?? scene.durationSec,
  })),
};
