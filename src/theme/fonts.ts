import { loadFont as loadBeVietnamPro } from "@remotion/google-fonts/BeVietnamPro";
import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";

const beVietnam = loadBeVietnamPro("normal", {
  weights: ["500", "600", "700", "800", "900"],
  subsets: ["vietnamese", "latin"],
});

const beVietnamItalic = loadBeVietnamPro("italic", {
  weights: ["500", "600"],
  subsets: ["vietnamese", "latin"],
});

const jetBrainsMono = loadJetBrainsMono("normal", {
  weights: ["500", "600", "700"],
  subsets: ["vietnamese", "latin"],
});

export const FONT_SANS = `${beVietnam.fontFamily}, "Be Vietnam Pro", system-ui, -apple-system, sans-serif`;
export const FONT_SANS_ITALIC = `${beVietnamItalic.fontFamily}, ${FONT_SANS}`;
export const FONT_MONO = `${jetBrainsMono.fontFamily}, "JetBrains Mono", ui-monospace, monospace`;
