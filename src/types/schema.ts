import type { AccentKey } from "../theme/tokens";

export type PlatformType = "facebook" | "youtube" | "tiktok" | "instagram";
/** Background mood for the whole video (all keep white text readable). */
export type ThemeName = "midnight" | "sunset" | "ocean" | "noir" | "vintage";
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

// ---------- Popular short-form formats (FB / IG Reels) ----------

/** Big kinetic text hook: 1–4 punchy lines, chosen words get a marker highlight. */
export interface TitleHookSceneConfig extends BaseScene {
  type: "title-hook";
  kicker?: string;
  lines: string[];
  highlight?: string[];
  icon?: IconName;
}

/** One entry of a "Top N" countdown / listicle. */
export interface ListItemSceneConfig extends BaseScene {
  type: "list-item";
  number: number;
  total?: number;
  listTitle?: string;
  title: string;
  body?: string;
  icon?: IconName;
}

/** Quote card, text revealed word by word. */
export interface QuoteSceneConfig extends BaseScene {
  type: "quote";
  text: string;
  author?: string;
  role?: string;
}

/** Myth vs fact / before vs after / sai vs đúng — the bottom card wins. */
export interface SplitCompareSceneConfig extends BaseScene {
  type: "split-compare";
  title?: string;
  top: { label: string; text: string };
  bottom: { label: string; text: string };
}

/** Multiple-choice quiz with a countdown, then the answer is revealed. */
export interface QuizSceneConfig extends BaseScene {
  type: "quiz";
  label?: string;
  question: string;
  options: string[];
  answerIndex: number;
  /** Seconds into the scene when the answer shows. Default: 60% of the scene. */
  revealAtSec?: number;
  explanation?: string;
}

/** One huge number that counts up, with a label. */
export interface BigStatSceneConfig extends BaseScene {
  type: "big-stat";
  eyebrow?: string;
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  context?: string;
}

/** Items get ticked one after another across the scene. */
export interface ChecklistSceneConfig extends BaseScene {
  type: "checklist";
  eyebrow?: string;
  title: string;
  items: string[];
}

/** Text-message story: bubbles arrive one by one, "typing…" before the other side replies. */
export interface ChatSceneConfig extends BaseScene {
  type: "chat";
  contactName: string;
  contactStatus?: string;
  messages: Array<{ from: "me" | "them"; text: string }>;
}

/** Tier list: items drop into S/A/B/C/D rows one after another. */
export interface TierListSceneConfig extends BaseScene {
  type: "tier-list";
  title: string;
  /** Row labels, top to bottom. Default S, A, B, C, D. */
  tiers?: string[];
  items: Array<{ label: string; tier: string; icon?: IconName }>;
}

/** This or that: two options side by side, then optional poll percentages. */
export interface ThisOrThatSceneConfig extends BaseScene {
  type: "this-or-that";
  question: string;
  left: { label: string; icon?: IconName; pct?: number };
  right: { label: string; icon?: IconName; pct?: number };
  /** Seconds into the scene when the percentages show. Default: 55% of the scene. */
  revealAtSec?: number;
  footnote?: string;
}

/** Vertical timeline / then-vs-now: events appear one by one along a growing line. */
export interface TimelineSceneConfig extends BaseScene {
  type: "timeline";
  title?: string;
  events: Array<{ year: string; title: string; text?: string; icon?: IconName }>;
}

/** One step of a "5 stages of …" video, with a meter that rises stage by stage. */
export interface StageSceneConfig extends BaseScene {
  type: "stage";
  index: number;
  total: number;
  listTitle?: string;
  title: string;
  caption?: string;
  /** 0–100. Default: index / total. */
  level?: number;
  icon?: IconName;
}

/** Forum-style text story: a post card whose body is revealed and scrolls with the narration. */
export interface TextStorySceneConfig extends BaseScene {
  type: "text-story";
  author?: string;
  community?: string;
  title: string;
  body: string;
}

/** Horizontal bar chart; bars grow and values count up. */
export interface BarChartSceneConfig extends BaseScene {
  type: "bar-chart";
  title: string;
  unit?: string;
  decimals?: number;
  bars: Array<{ label: string; value: number; accent?: AccentKey }>;
  highlightIndex?: number;
  footnote?: string;
}

/** Carousel post as video: cards slide left one by one, with page dots. */
export interface CarouselSceneConfig extends BaseScene {
  type: "carousel";
  eyebrow?: string;
  slides: Array<{ title: string; text?: string; icon?: IconName; /** e.g. "Ctrl+Shift+P" → keycaps */ keys?: string }>;
}

/** Flash sale / product spotlight: product visual, price drop, ticking countdown. */
export interface ProductSaleSceneConfig extends BaseScene {
  type: "product-sale";
  badge?: string;
  name: string;
  /** http(s) image URL. Without it a large icon is drawn. */
  image?: string;
  icon?: IconName;
  oldPrice?: string;
  price: string;
  discount?: string;
  features?: string[];
  /** "HH:MM:SS" that ticks down while the scene plays. */
  countdown?: string;
  cta?: string;
}

// ---------- History formats ----------

/** "Ngày này năm xưa": a tear-off calendar page, a year stamp, then the event. */
export interface OnThisDaySceneConfig extends BaseScene {
  type: "on-this-day";
  day: number;
  month: number;
  year: string;
  headline: string;
  detail?: string;
  place?: string;
}

/** Animated map: rivers/coasts drawn, places pop in, movement arrows draw one by one. Coordinates are % of the map box. */
export interface MapStorySceneConfig extends BaseScene {
  type: "map-story";
  title?: string;
  /** Optional http(s) map image; without it a parchment map is drawn. */
  image?: string;
  water?: Array<Array<[number, number]>>;
  markers?: Array<{ x: number; y: number; label: string; kind?: "city" | "battle" | "camp" }>;
  arrows?: Array<{ from: [number, number]; to: [number, number]; side?: "a" | "b"; label?: string; curve?: number }>;
  legend?: { a?: string; b?: string };
}

/** Historical figure card: framed portrait, name, years, facts revealed one by one. */
export interface FigureProfileSceneConfig extends BaseScene {
  type: "figure-profile";
  name: string;
  years?: string;
  title?: string;
  /** Optional http(s) portrait; without it a monogram is drawn. */
  image?: string;
  facts?: string[];
}

/** "Bạn có biết?": an aged document typed out, with a rubber stamp. */
export interface ArchiveFactSceneConfig extends BaseScene {
  type: "archive-fact";
  label?: string;
  year?: string;
  text: string;
  source?: string;
}

export type SceneConfig =
  | OnThisDaySceneConfig
  | MapStorySceneConfig
  | FigureProfileSceneConfig
  | ArchiveFactSceneConfig
  | ChatSceneConfig
  | TierListSceneConfig
  | ThisOrThatSceneConfig
  | TimelineSceneConfig
  | StageSceneConfig
  | TextStorySceneConfig
  | BarChartSceneConfig
  | CarouselSceneConfig
  | ProductSaleSceneConfig
  | TitleHookSceneConfig
  | ListItemSceneConfig
  | QuoteSceneConfig
  | SplitCompareSceneConfig
  | QuizSceneConfig
  | BigStatSceneConfig
  | ChecklistSceneConfig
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
  /** Background mood. Default "midnight" (dark grid). */
  theme?: ThemeName;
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
