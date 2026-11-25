export type AccentKey = "purple" | "green" | "blue" | "amber" | "red";

export interface AccentPalette {
  solid: string;
  text: string;
  border: string;
  bgTint: string;
  glow: string;
  radialBg: string;
}

export const COLORS = {
  bgBase: "#080b14",
  bgSurface: "#0f1422",
  bgWindow: "#0d111a",
  bgWindowBar: "#131926",
  gridLine: "rgba(255, 255, 255, 0.042)",
  textPrimary: "#ffffff",
  textSecondary: "#c8d0e0",
  textMuted: "#8b95ad",
  textDark: "#080b14",
  captionBarBg: "rgba(6, 8, 16, 0.84)",
  captionHighlightBg: "#a253f3",
  captionHighlightText: "#080b14",
  windowBorder: "rgba(255, 255, 255, 0.14)",
  trafficRed: "#ff5f56",
  trafficYellow: "#ffbd2e",
  trafficGreen: "#27c93f",
  questionRed: "#ff4d6d",
  ctaBubbleBg: "#f4f6fa",
} as const;

export const ACCENTS: Record<AccentKey, AccentPalette> = {
  purple: {
    solid: "#a253f3",
    text: "#b46bff",
    border: "#a253f3",
    bgTint: "rgba(162, 83, 243, 0.12)",
    glow: "rgba(162, 83, 243, 0.55)",
    radialBg: "rgba(124, 58, 237, 0.22)",
  },
  green: {
    solid: "#78cf8e",
    text: "#78cf8e",
    border: "#78cf8e",
    bgTint: "rgba(120, 207, 142, 0.10)",
    glow: "rgba(120, 207, 142, 0.45)",
    radialBg: "rgba(34, 150, 110, 0.20)",
  },
  blue: {
    solid: "#7aa2f7",
    text: "#7aa2f7",
    border: "#7aa2f7",
    bgTint: "rgba(122, 162, 247, 0.11)",
    glow: "rgba(122, 162, 247, 0.50)",
    radialBg: "rgba(59, 130, 246, 0.20)",
  },
  amber: {
    solid: "#f5cc66",
    text: "#f5cc66",
    border: "#f5cc66",
    bgTint: "rgba(245, 204, 102, 0.10)",
    glow: "rgba(245, 204, 102, 0.45)",
    radialBg: "rgba(217, 155, 38, 0.20)",
  },
  red: {
    solid: "#f27474",
    text: "#f27474",
    border: "#f27474",
    bgTint: "rgba(242, 116, 116, 0.10)",
    glow: "rgba(242, 116, 116, 0.45)",
    radialBg: "rgba(220, 68, 88, 0.18)",
  },
};

export const LAYOUT = {
  width: 1080,
  height: 1920,
  fps: 30,
  paddingX: 60,
  contentTop: 260,
  /** Safe bottom offset for karaoke subtitles */
  captionBottomClassic: 210, // Matches original Reel (~y=1642)
  captionBottomReelSafe: 340, // Cleared above Facebook Reels / TikTok bottom UI
  transitionFrames: 10, // ~0.33s smooth fade dissolve
} as const;
