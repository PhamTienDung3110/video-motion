import fs from "node:fs";
import path from "node:path";
import { GALLERY_DIR, ROOT, TEMPLATES_DIR } from "./paths.mjs";

export const VIDEO_TYPES = [
  {
    id: "reel-facebook",
    name: "Facebook Reels",
    platform: "facebook",
    captionSafeMode: "reel-safe",
    description: "9:16 · nút CTA “Theo dõi trang” · phụ đề đặt cao tránh UI",
  },
  {
    id: "reel-tiktok",
    name: "TikTok",
    platform: "tiktok",
    captionSafeMode: "reel-safe",
    description: "9:16 · nút CTA “Follow kênh” · phụ đề đặt cao tránh UI",
  },
  {
    id: "reel-instagram",
    name: "Instagram Reels",
    platform: "instagram",
    captionSafeMode: "reel-safe",
    description: "9:16 · nút CTA “Follow ngay” · phụ đề đặt cao tránh UI",
  },
  {
    id: "shorts-youtube",
    name: "YouTube Shorts",
    platform: "youtube",
    captionSafeMode: "classic",
    description: "9:16 · nút CTA “Đăng ký kênh” · phụ đề vị trí chuẩn",
  },
];
export const DEFAULT_VIDEO_TYPE = VIDEO_TYPES[0].id;
export const videoTypeById = (id) => VIDEO_TYPES.find((t) => t.id === id) ?? VIDEO_TYPES[0];

export const SCHEMA_TS = fs.readFileSync(path.join(ROOT, "src/types/schema.ts"), "utf-8");

export const SCENE_TYPES = [
  "on-this-day",
  "map-story",
  "figure-profile",
  "archive-fact",
  "chat",
  "tier-list",
  "this-or-that",
  "timeline",
  "stage",
  "text-story",
  "bar-chart",
  "carousel",
  "product-sale",
  "title-hook",
  "list-item",
  "quote",
  "split-compare",
  "quiz",
  "big-stat",
  "checklist",
  "hook-player",
  "showcase-zoom",
  "classification",
  "terminal",
  "info-cards",
  "warning-stamp",
  "recap-save",
  "cta-outro",
];
export const ACCENTS = ["purple", "green", "blue", "amber", "red"];
export const THEMES = ["midnight", "sunset", "ocean", "noir", "vintage"];
export const ICON_NAMES = (() => {
  const m = SCHEMA_TS.match(/export type IconName\s*=([\s\S]*?);/);
  return m ? [...m[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]) : [];
})();

const slug = (s) =>
  String(s || "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/gi, "d")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
export { slug };

/** Replace values the renderer cannot draw (unknown icons/accents) instead of failing the render. */
function repair(node) {
  if (Array.isArray(node)) return node.forEach(repair);
  if (!node || typeof node !== "object") return;
  for (const [k, v] of Object.entries(node)) {
    if ((k === "icon") && typeof v === "string" && !ICON_NAMES.includes(v)) node[k] = "spark";
    else if (k === "icons" && Array.isArray(v)) node[k] = v.map((i) => (ICON_NAMES.includes(i) ? i : "spark"));
    else if ((k === "accent" || k === "statAccent") && typeof v === "string" && !ACCENTS.includes(v)) node[k] = "purple";
    else repair(v);
  }
}

/** Validate + normalise a ReelProjectConfig coming from the library or an imported file. Throws on fatal problems. */
export function validateConfig(input, videoTypeId) {
  if (!input || typeof input !== "object") throw new Error("Kịch bản không phải object JSON.");
  const cfg = structuredClone(input.config && !input.scenes ? input.config : input);
  if (!Array.isArray(cfg.scenes) || cfg.scenes.length === 0) throw new Error("Kịch bản thiếu mảng `scenes`.");

  const seen = new Set();
  cfg.scenes.forEach((sc, i) => {
    if (!sc || typeof sc !== "object") throw new Error(`Cảnh #${i + 1} không hợp lệ.`);
    if (!SCENE_TYPES.includes(sc.type))
      throw new Error(`Cảnh #${i + 1} có type "${sc.type}" không hỗ trợ (chỉ: ${SCENE_TYPES.join(", ")}).`);
    let id = slug(sc.id) || `${String(i + 1).padStart(2, "0")}-${sc.type}`;
    while (seen.has(id)) id = `${id}-${i + 1}`;
    seen.add(id);
    sc.id = id;
    sc.durationSec = Number(sc.durationSec) > 0 ? Number(sc.durationSec) : 6;
    if (!ACCENTS.includes(sc.accent)) sc.accent = "purple";
    if (sc.content?.kind === "image" && !/^(https?:|data:)/.test(sc.content.src || ""))
      throw new Error(`Cảnh "${id}" dùng ảnh "${sc.content.src}" — app chỉ nhận ảnh dạng URL http(s).`);
    if (typeof sc.image === "string" && sc.image && !/^(https?:|data:)/.test(sc.image))
      throw new Error(`Cảnh "${id}" dùng ảnh "${sc.image}" — app chỉ nhận ảnh dạng URL http(s).`);
  });
  repair(cfg.scenes);

  const vt = videoTypeById(videoTypeId);
  delete cfg.audio;
  delete cfg.wordCaptions;
  return {
    ...cfg,
    id: slug(cfg.id) || "video",
    platform: vt.platform,
    captionSafeMode: vt.captionSafeMode,
    theme: THEMES.includes(cfg.theme) ? cfg.theme : "midnight",
    fps: 30,
    transitionFrames: Number(cfg.transitionFrames) > 0 ? Number(cfg.transitionFrames) : 10,
  };
}

/**
 * Accepted import shapes:
 *   [ item, item ]  |  { items: [ ... ] }  |  a single item  |  a bare ReelProjectConfig ({ scenes: [...] })
 * item = { title?, videoType?, output?, config: ReelProjectConfig }
 */
export function normalizeImport(json) {
  let list;
  if (Array.isArray(json)) list = json;
  else if (json && Array.isArray(json.items)) list = json.items;
  else if (json && typeof json === "object") list = [json];
  else throw new Error("File JSON phải là mảng hoặc object.");

  return list.map((raw, i) => {
    if (!raw || typeof raw !== "object") return { index: i, error: "Phần tử không phải object." };
    const config = raw.config ?? (Array.isArray(raw.scenes) ? raw : null);
    const title = String(raw.title ?? raw.name ?? config?.id ?? `Kịch bản ${i + 1}`).slice(0, 120);
    if (!config) return { index: i, title, error: "Thiếu `config` (kịch bản có mảng scenes)." };
    return {
      index: i,
      title,
      config,
      videoType: VIDEO_TYPES.some((t) => t.id === raw.videoType) ? raw.videoType : undefined,
      output: raw.output === "local" ? "local" : raw.output === "drive" ? "drive" : undefined,
    };
  });
}

export function buildTemplate() {
  const example = JSON.parse(fs.readFileSync(path.join(TEMPLATES_DIR, "aws-s3-chuyen-de-01.json"), "utf-8"));
  const scenes = example.config.scenes;
  const short = { ...example.config, id: "vi-du-kich-ban", scenes: [scenes[0], scenes[1], scenes[6], scenes.at(-2), scenes.at(-1)] };
  return {
    _huong_dan: [
      "Mỗi phần tử trong `items` là 1 kịch bản: { title, videoType?, output?, config }.",
      "Import ở trang thư mục video: mỗi kịch bản vào thư viện của thư mục đó + tạo 1 hàng video.",
      "Import ở Thư viện kịch bản: chỉ thêm kịch bản vào thư mục đang chọn.",
      "`videoType`: một trong các id ở `videoTypes`. Bỏ trống = loại mặc định.",
      "`output`: \"drive\" (mặc định, tự tải lên Google Drive) hoặc \"local\" (chỉ lưu máy).",
      "`config.theme`: tông nền, một trong `themes`. Mẫu cho từng kiểu cảnh: xem tab “Mẫu video” → Tải JSON.",
      "Kiểu dữ liệu đầy đủ của `config` nằm ở `schemaTypeScript`.",
    ],
    videoTypes: VIDEO_TYPES.map(({ id, name, description }) => ({ id, name, description })),
    sceneTypes: SCENE_TYPES,
    themes: THEMES,
    iconNames: ICON_NAMES,
    accents: ACCENTS,
    items: [
      {
        title: "Ví dụ kịch bản",
        videoType: "shorts-youtube",
        output: "drive",
        config: short,
      },
    ],
    schemaTypeScript: SCHEMA_TS,
  };
}

/** Template gallery: popular Reels formats, each a ready-to-use script (studio/gallery/*.json). */
export const GALLERY = fs
  .readdirSync(GALLERY_DIR)
  .filter((f) => f.endsWith(".json"))
  .sort()
  .map((f) => JSON.parse(fs.readFileSync(path.join(GALLERY_DIR, f), "utf-8")));
export const galleryById = (id) => GALLERY.find((g) => g.id === id);
