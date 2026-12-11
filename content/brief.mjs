// Video brief → Video Studio items.
// A brief is the JSON produced by prompts/VIDEO_BRIEF_PROMPT.md in another project:
//   { series: { name, code, folder? }, settings?: { speed?, theme?, videoType? }, videos: [{ part, title, source?, scenes: [...] }] }
// Each scene is { type, ...fields, narration } with the types listed in SCENES below.
import fs from "node:fs";
import * as L from "./lib.mjs";

export const ICONS = ["camera", "robot", "laptop", "monitor", "scissors", "mic", "music", "spark", "star", "doc", "brain", "pin", "frame",
  "bulb", "palette", "caption", "bpm", "voice", "code", "toolbox", "eye", "grad", "ban", "bookmark", "bell", "comment", "wrench", "alert"];
export const ACCENTS = ["purple", "green", "blue", "amber", "red"];
export const THEMES = ["midnight", "sunset", "ocean", "noir", "vintage"];
export const VIDEO_TYPES = ["shorts-youtube", "reel-tiktok", "reel-instagram", "reel-facebook"];

const arr = (v) => (Array.isArray(v) ? v : []);
const icon = (v, fallback = "spark") => (ICONS.includes(v) ? v : fallback);
const acc = (v, fallback) => (ACCENTS.includes(v) ? v : fallback);

/** type → [required fields, builder(scene) → Studio scene] */
const SCENES = {
  hook: [["kicker", "lines"], (s) => L.hook(s.kicker, s.lines, arr(s.highlight), s.narration, icon(s.icon, "bulb"), acc(s.accent, "purple"))],
  cards: [["cards"], (s) => L.cards(s.eyebrow ?? "", arr(s.cards).map((c) => [icon(c.icon), c.title, c.subtitle ?? "", acc(c.accent)]), s.narration, acc(s.accent, "blue"), s.footnote)],
  item: [["number", "total", "title"], (s) => L.item(s.number, s.total, s.listTitle ?? "", s.title, s.body ?? "", s.narration, icon(s.icon), acc(s.accent, "purple"))],
  compare: [["top", "bottom"], (s) => L.compare(s.title ?? "", [s.top.label, s.top.text], [s.bottom.label, s.bottom.text], s.narration, acc(s.accent, "blue"))],
  checklist: [["title", "items"], (s) => L.check(s.eyebrow ?? "", s.title, s.items, s.narration, acc(s.accent, "green"))],
  quiz: [["question", "options", "answerIndex"], (s) => L.quiz(s.label ?? "Câu hỏi", s.question, s.options, s.answerIndex, s.explanation ?? "", s.narration, acc(s.accent, "amber"))],
  quote: [["text"], (s) => L.quote(s.text, s.author ?? "", s.role ?? "", s.narration, acc(s.accent, "amber"))],
  slides: [["slides"], (s) => L.slides(s.eyebrow ?? "", arr(s.slides).map((x) => [x.title, x.text, x.icon && icon(x.icon), x.keys]), s.narration, acc(s.accent, "green"))],
  steps: [["title", "steps"], (s) => L.flow(s.title, arr(s.steps).map((x) => [x.title, x.text]), s.narration, acc(s.accent, "blue"))],
  stat: [["value", "label"], (s) => L.stat(s.eyebrow ?? "", s.value, s.suffix ?? "", s.label, s.context ?? "", s.narration, acc(s.accent, "amber"), s.decimals ?? 0)],
  chat: [["contactName", "messages"], (s) => L.chat(s.contactName, arr(s.messages).map((m) => [m.from === "me" ? "me" : "them", m.text]), s.narration, acc(s.accent, "blue"), s.contactStatus)],
  story: [["title", "body"], (s) => L.story(s.community ?? "Tình huống", s.title, s.body, s.narration, acc(s.accent, "amber"), s.author ?? "Tình huống minh hoạ")],
  timeline: [["title", "events"], (s) => L.timeline(s.title, arr(s.events).map((e) => [String(e.year), e.title, e.text]), s.narration, acc(s.accent, "blue"))],
  tier: [["title", "tiers", "items"], (s) => L.tier(s.title, s.tiers, arr(s.items).map((i) => [i.label, i.tier]), s.narration, acc(s.accent, "red"))],
  bars: [["title", "bars"], (s) => L.bars(s.title, arr(s.bars).map((b) => [b.label, Number(b.value), b.accent && acc(b.accent)]), s.narration,
    { unit: s.unit, decimals: s.decimals ?? 0, highlightIndex: s.highlightIndex, footnote: s.footnote, accent: acc(s.accent, "blue") })],
  recap: [["title", "items"], (s) => L.recap(s.title, arr(s.items).map((i) => [arr(i.icons).map((x) => icon(x)), i.label, i.accent && acc(i.accent)]), s.narration, acc(s.accent, "purple"))],
  outro: [["questionLines"], (s) => L.outro(s.questionLines, s.commentPrompt ?? "", s.narration, acc(s.accent, "purple"))],
};
export const SCENE_TYPES = Object.keys(SCENES);

/** Returns { errors: string[], warnings: string[] } — errors block the import. */
export function validateBrief(b) {
  const errors = [], warnings = [];
  const E = (m) => errors.push(m), W = (m) => warnings.push(m);
  if (!b || typeof b !== "object") return { errors: ["brief không phải JSON object"], warnings };
  if (!b.series?.name) E("thiếu series.name");
  if (!b.series?.code || !/^[A-Za-z0-9]{1,8}$/.test(b.series.code)) E("series.code phải là 1–8 ký tự chữ/số (vd: EW, KPI)");
  const st = b.settings ?? {};
  if (st.speed != null && !(st.speed >= 0.7 && st.speed <= 2)) E("settings.speed phải trong 0.7–2");
  if (st.theme && !THEMES.includes(st.theme)) W(`settings.theme “${st.theme}” không có — dùng midnight`);
  if (st.videoType && !VIDEO_TYPES.includes(st.videoType)) W(`settings.videoType “${st.videoType}” không có — dùng shorts-youtube`);
  const videos = arr(b.videos);
  if (!videos.length) E("videos rỗng");
  const parts = new Set();
  videos.forEach((v, vi) => {
    const at = `video ${v.part ?? "#" + (vi + 1)}`;
    if (!v.part || !/^\d{2}\.\d+$/.test(v.part)) E(`${at}: part phải dạng “01.1”`);
    if (parts.has(v.part)) E(`${at}: part bị trùng`);
    parts.add(v.part);
    if (!v.title) E(`${at}: thiếu title`);
    const sc = arr(v.scenes);
    if (sc.length < 3) E(`${at}: cần ít nhất 3 cảnh (hook, nội dung, outro)`);
    if (sc[0]?.type !== "hook") W(`${at}: cảnh đầu nên là hook`);
    if (sc.at(-1)?.type !== "outro") W(`${at}: cảnh cuối nên là outro`);
    sc.forEach((s, si) => {
      const where = `${at} cảnh ${si + 1} (${s?.type})`;
      const def = SCENES[s?.type];
      if (!def) return E(`${where}: type không hỗ trợ — dùng một trong: ${SCENE_TYPES.join(", ")}`);
      for (const f of def[0]) if (s[f] == null || (Array.isArray(s[f]) && !s[f].length)) E(`${where}: thiếu ${f}`);
      if (!s.narration || typeof s.narration !== "string") E(`${where}: thiếu narration`);
      else {
        if (/[`*_#<>{}\[\]|]/.test(s.narration)) W(`${where}: narration có ký hiệu markdown/code — TTS sẽ đọc lạc`);
        if (/\d{3,}/.test(s.narration)) W(`${where}: narration có số nhiều chữ số — nên viết bằng chữ`);
        if (s.narration.length > 450) W(`${where}: narration dài ${s.narration.length} ký tự (nên ≤ 400)`);
      }
      if (s.type === "cards" && arr(s.cards).length > 3) E(`${where}: tối đa 3 thẻ`);
      if (s.type === "quiz") {
        if (!(Number.isInteger(s.answerIndex) && s.answerIndex >= 0 && s.answerIndex < arr(s.options).length)) E(`${where}: answerIndex ngoài phạm vi options`);
        if (s.narration && !/Đáp án/i.test(s.narration)) W(`${where}: narration nên có cụm “Đáp án” ngay trước lời giải (để canh lúc hiện đáp án)`);
      }
      if (s.type === "hook" && arr(s.lines).some((l) => String(l).length > 22)) W(`${where}: dòng hook dài quá 22 ký tự sẽ bị co chữ`);
      if (s.type === "tier" && arr(s.items).some((i) => !arr(s.tiers).includes(i.tier))) E(`${where}: item.tier phải nằm trong tiers`);
      for (const k of ["icon"]) if (s[k] && !ICONS.includes(s[k])) W(`${where}: icon “${s[k]}” không có — thay bằng mặc định`);
    });
  });
  return { errors, warnings };
}

export function briefToItems(b) {
  const st = b.settings ?? {};
  const theme = THEMES.includes(st.theme) ? st.theme : "midnight";
  const videoType = VIDEO_TYPES.includes(st.videoType) ? st.videoType : "shorts-youtube";
  const code = b.series.code;
  return arr(b.videos).map((v) => ({
    title: `${code} · ${v.part} · ${v.title}`,
    videoType,
    output: "local",
    config: { id: `${code.toLowerCase()}-${v.part.replace(/\W+/g, "-")}`, theme, transitionFrames: 10, scenes: v.scenes.map((s) => SCENES[s.type][1](s)) },
  }));
}

/** Pull the brief JSON out of a .md (first ```json block containing "videos") or read a .json file. */
export function readBriefFile(file) {
  const text = fs.readFileSync(file, "utf8");
  if (/\.json$/i.test(file)) return JSON.parse(text);
  // Walk fences line by line so prose between blocks is never mistaken for a block.
  const blocks = [];
  let cur = null;
  for (const line of text.split(/\r?\n/)) {
    const fence = line.match(/^\s*```\s*([\w-]*)\s*$/);
    if (fence && cur === null) cur = { lang: fence[1].toLowerCase(), lines: [] };
    else if (fence && cur) { blocks.push(cur); cur = null; }
    else if (cur) cur.lines.push(line);
  }
  const hit = blocks
    .filter((b) => ["json", "video-brief", ""].includes(b.lang))
    .map((b) => b.lines.join("\n"))
    .find((x) => /"videos"\s*:/.test(x));
  if (!hit) throw new Error("Không tìm thấy khối ```json có \"videos\" trong file brief");
  return JSON.parse(hit);
}

export const loadBrief = (url) => briefToItems(JSON.parse(fs.readFileSync(url, "utf8")));
