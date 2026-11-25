import type { AccentKey } from "../theme/tokens";

export type PlatformType = "facebook" | "youtube" | "tiktok";
export type CaptionSafeMode = "reel-safe" | "classic";

export type IconName =
  | "camera"
  | "robot"
  | "laptop"
  | "monitor"
  | "scissors"
  | "mic"
  | "music"
  | "spark"
  | "star"
  | "doc"
  | "brain"
  | "pin"
  | "frame"
  | "bulb"
  | "palette"
  | "caption"
  | "bpm"
  | "voice"
  | "code"
  | "toolbox"
  | "eye"
  | "grad"
  | "ban"
  | "bookmark"
  | "bell"
  | "comment"
  | "wrench"
  | "alert";

export interface WordCaption {
  text: string;
  /** Start time in seconds relative to full video */
  startSec: number;
  /** End time in seconds relative to full video */
  endSec: number;
}

export interface BadgeItem {
  icon: IconName;
  label: string;
  accent?: AccentKey;
}

export interface BaseScene {
  id: string;
  /** Duration of scene in seconds */
  durationSec: number;
  accent: AccentKey;
  /** Optional raw speech script for reference / auto-generated demo captions */
  narration?: string;
  /** Hide bottom karaoke captions on this scene (e.g., CTA outro) */
  hideCaptions?: boolean;
}

export interface HookPlayerSceneConfig extends BaseScene {
  type: "hook-player";
  headlineTop: string;
  headlineBottom: string;
  chips: Array<{ label: string; accent: AccentKey }>;
  slotCount?: number;
  centerIcon?: "play" | "s3-bucket";
}

export interface HighlightRect {
  /** Percentage 0..100 inside the window content */
  x: number;
  y: number;
  width: number;
  height: number;
}

export type WindowContent =
  | {
      kind: "image";
      src: string;
      /** Natural aspect or cover behavior */
      objectFit?: "cover" | "contain";
    }
  | {
      kind: "github-repo";
      owner: string;
      repo: string;
      description: string;
      starsLabel: string;
      forksLabel: string;
      commitsLabel: string;
      language?: string;
    }
  | {
      kind: "pipeline-flow";
      title: string;
      steps: Array<{
        num: string;
        label: string;
        sub: string;
        tags: Array<{ text: string; accent: AccentKey }>;
      }>;
    }
  | {
      kind: "markdown-table";
      heading: string;
      columns: [string, string, string];
      rows: Array<[string, string, string]>;
      highlightRowIndex: number;
    }
  | {
      kind: "audio-report";
      heading: string;
      metrics: string[];
      verdictLines: string[];
    }
  | {
      kind: "accuracy-table";
      heading: string;
      columns: string[];
      rows: Array<string[]>;
      highlightColIndex?: number;
      footnote?: string;
    };

export interface ShowcaseZoomSceneConfig extends BaseScene {
  type: "showcase-zoom";
  stepNumber?: string; // e.g. "01", "02", "03" -> rendered hollow outlined
  eyebrow: string;
  title: string;
  windowUrl: string;
  content: WindowContent;
  /** Optional smooth pan & zoom on the window content */
  zoom?: {
    fromScale?: number;
    toScale: number;
    /** Target focal point in % (0..100) */
    originX: number;
    originY: number;
    startFrame?: number;
  };
  highlightRect?: HighlightRect;
  /** Bottom area: either animated badges, big count-up stat, or comparison pill */
  footer?:
    | {
        kind: "badges";
        items: BadgeItem[];
      }
    | {
        kind: "countup";
        from: number;
        to: number;
        decimals?: number;
        suffix: string;
        label: string;
        icon?: IconName;
        statAccent?: AccentKey;
      }
    | {
        kind: "compare";
        leftValue: string;
        rightValue: string;
        accent?: AccentKey;
      };
}

export interface ClassificationSceneConfig extends BaseScene {
  type: "classification";
  eyebrow: string;
  titleTop: string;
  titleBottom: string;
  slots: Array<{ icon: IconName; accent: AccentKey }>;
  legends: Array<{ icon: IconName; label: string; accent: AccentKey }>;
  footnote?: string;
}

export interface TerminalSceneConfig extends BaseScene {
  type: "terminal";
  eyebrow: string;
  titleTop: string;
  titleBottom: string;
  terminalTitle: string;
  commandText: string;
  footnote?: string;
}

export interface InfoCardsSceneConfig extends BaseScene {
  type: "info-cards";
  eyebrow: string;
  cards: Array<{
    icon: IconName;
    title: string;
    subtitle: string;
    accent: AccentKey;
  }>;
  footnote?: string;
}

export interface WarningStampSceneConfig extends BaseScene {
  type: "warning-stamp";
  eyebrow: string;
  doCard: { icon: IconName; title: string };
  dontCard: { icon: IconName; title: string };
  stampText: string;
  footnote?: string;
}

export interface RecapSaveSceneConfig extends BaseScene {
  type: "recap-save";
  title: string;
  items: Array<{
    icons: IconName[];
    label: string;
    accent: AccentKey;
  }>;
  footerUrl?: string;
}

export interface CtaOutroSceneConfig extends BaseScene {
  type: "cta-outro";
  questionLines: string[];
  commentPrompt: string;
  /** Optional explicit CTA button override; defaults automatically per platform */
  ctaLabelOverride?: string;
}

export type SceneConfig =
  | HookPlayerSceneConfig
  | ShowcaseZoomSceneConfig
  | ClassificationSceneConfig
  | TerminalSceneConfig
  | InfoCardsSceneConfig
  | WarningStampSceneConfig
  | RecapSaveSceneConfig
  | CtaOutroSceneConfig;

export interface ReelProjectConfig {
  id: string;
  platform: PlatformType;
  captionSafeMode: CaptionSafeMode;
  fps: number;
  transitionFrames: number;
  audio?: {
    voiceoverSrc?: string;
    voiceoverVolume?: number;
    bgmSrc?: string;
    bgmVolume?: number;
    bgmFadeOutSec?: number;
  };
  /**
   * Optional exact word-level timestamps (from TTS / Whisper).
   * If omitted, captions are automatically timed from each scene's `narration`.
   */
  wordCaptions?: WordCaption[];
  scenes: SceneConfig[];
}
