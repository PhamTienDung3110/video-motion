// Helpers to write course-video scripts compactly. Each helper returns one scene object
// in the Video Studio format (see studio/gallery/*.json and src/types/schema.ts).
// Scene durations are estimates from narration length; real renders use the TTS durations.

let n = 0;
const sid = (p) => `${p}-${String(++n).padStart(2, "0")}`;
/** ~13 Vietnamese characters per second of speech, plus breathing room. */
const dur = (narration, min = 3, extra = 1) => Math.max(min, Math.round((narration.length / 13 + extra) * 2) / 2);

export const hook = (kicker, lines, highlight, narration, icon, accent = "purple") => ({
  id: sid("hook"), type: "title-hook", accent, durationSec: dur(narration, 3), kicker, lines, highlight, icon, narration,
});

/** Up to 3 cards: [icon, title, subtitle, accent?] */
export const cards = (eyebrow, items, narration, accent = "blue", footnote) => ({
  id: sid("cards"), type: "info-cards", accent, durationSec: dur(narration, 5), eyebrow,
  cards: items.map(([icon, title, subtitle, a]) => ({ icon, title, subtitle, accent: a ?? accent })), footnote, narration,
});

export const item = (number, total, listTitle, title, body, narration, icon, accent = "purple") => ({
  id: sid("item"), type: "list-item", accent, durationSec: dur(narration, 4), number, total, listTitle, title, body, icon, narration,
});

export const compare = (title, top, bottom, narration, accent = "blue") => ({
  id: sid("cmp"), type: "split-compare", accent, durationSec: dur(narration, 5), title,
  top: { label: top[0], text: top[1] }, bottom: { label: bottom[0], text: bottom[1] }, narration,
});

export const check = (eyebrow, title, items, narration, accent = "green") => ({
  id: sid("check"), type: "checklist", accent, durationSec: dur(narration, 5), eyebrow, title, items, narration,
});

export const quiz = (label, question, options, answerIndex, explanation, narration, accent = "amber") => {
  const d = dur(narration, 7, 2);
  return { id: sid("quiz"), type: "quiz", accent, durationSec: d, label, question, options, answerIndex, explanation, revealAtSec: Math.round(d * 0.62 * 10) / 10, narration };
};

export const quote = (text, author, role, narration, accent = "amber") => ({
  id: sid("quote"), type: "quote", accent, durationSec: dur(narration, 5), text, author, role, narration,
});

/** slides: [title, text?, icon?, keys?] */
export const slides = (eyebrow, list, narration, accent = "green") => ({
  id: sid("car"), type: "carousel", accent, durationSec: dur(narration, 3 * list.length), eyebrow,
  slides: list.map(([title, text, icon, keys]) => ({ title, text, icon, keys })), narration,
});

/** Numbered steps shown as a vertical timeline (readable on 9:16). steps: [label, text?] */
export const flow = (title, steps, narration, accent = "blue") => ({
  id: sid("flow"), type: "timeline", accent, durationSec: dur(narration, 2.5 * steps.length), title,
  events: steps.map(([t, text], i) => ({ year: String(i + 1).padStart(2, "0"), title: t, text })), narration,
});

export const stat = (eyebrow, value, suffix, label, context, narration, accent = "amber", decimals = 0) => ({
  id: sid("stat"), type: "big-stat", accent, durationSec: dur(narration, 5), eyebrow, value, suffix, label, context, decimals, narration,
});

export const chat = (contactName, messages, narration, accent = "blue", contactStatus) => ({
  id: sid("chat"), type: "chat", accent, durationSec: dur(narration, 2 * messages.length), contactName, contactStatus,
  messages: messages.map(([from, text]) => ({ from, text })), narration,
});

export const story = (community, title, body, narration, accent = "amber", author = "Tình huống minh hoạ") => ({
  id: sid("story"), type: "text-story", accent, durationSec: dur(narration, 8), community, author, title, body, narration,
});

export const timeline = (title, events, narration, accent = "blue") => ({
  id: sid("tl"), type: "timeline", accent, durationSec: dur(narration, 2.5 * events.length), title,
  events: events.map(([year, t, text]) => ({ year, title: t, text })), narration,
});

export const fact = (label, text, narration, accent = "amber", source) => ({
  id: sid("fact"), type: "archive-fact", accent, durationSec: dur(narration, 6), label, text, source, narration,
});

export const tier = (title, tiers, items, narration, accent = "red") => ({
  id: sid("tier"), type: "tier-list", accent, durationSec: dur(narration, 1.6 * items.length), title, tiers,
  items: items.map(([label, t]) => ({ label, tier: t })), narration,
});

export const recap = (title, items, narration, accent = "purple") => ({
  id: sid("recap"), type: "recap-save", accent, durationSec: dur(narration, 6), title,
  items: items.map(([icons, label, a]) => ({ icons, label, accent: a ?? accent })), narration,
});

export const outro = (questionLines, commentPrompt, narration, accent = "purple") => ({
  id: sid("cta"), type: "cta-outro", accent, durationSec: Math.max(4, dur(narration, 4)), hideCaptions: true, questionLines, commentPrompt, narration,
});

let SERIES = "M1";
/** Set the title/id prefix for the videos defined after this call (e.g. "M2" for Module 2). */
export const setSeries = (code) => { SERIES = code; };

/** One video. `part` like "1.2" is prefixed to the title so videos sort in course order.
 *  `screen` (optional) is the course screen id the video belongs to — used by link-videos.mjs. */
export const video = (part, title, scenes, { theme = "midnight", videoType = "shorts-youtube", screen } = {}) => ({
  title: `${SERIES} · ${part} · ${title}`,
  videoType,
  output: "local",
  ...(screen ? { screen } : {}),
  config: { id: `${SERIES.toLowerCase()}-${part.replace(/\W+/g, "-")}`, theme, transitionFrames: 10, scenes },
});

/** Animated bar chart. list: [label, value, accent?] */
export const bars = (title, list, narration, { unit, decimals = 0, highlightIndex, footnote, accent = "blue" } = {}) => ({
  id: sid("bars"), type: "bar-chart", accent, durationSec: dur(narration, 2 + list.length), title, unit, decimals, highlightIndex, footnote,
  bars: list.map(([label, value, a]) => ({ label, value, accent: a })), narration,
});
