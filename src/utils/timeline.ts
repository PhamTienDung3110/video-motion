import type { ReelProjectConfig, SceneConfig, WordCaption } from "../types/schema";

export interface TimelineEntry {
  scene: SceneConfig;
  startFrame: number;
  durationFrames: number;
  endFrame: number;
}

/**
 * Computes exact frame ranges matching @remotion/transitions TransitionSeries
 * (each transition overlaps adjacent scenes by `transitionFrames`).
 */
export function computeTimeline(config: ReelProjectConfig): {
  entries: TimelineEntry[];
  totalFrames: number;
} {
  const entries: TimelineEntry[] = [];
  let cursor = 0;

  config.scenes.forEach((scene) => {
    const durationFrames = Math.max(
      config.transitionFrames + 10,
      Math.round(scene.durationSec * config.fps),
    );
    const startFrame = cursor;
    const endFrame = startFrame + durationFrames;
    entries.push({ scene, startFrame, durationFrames, endFrame });
    cursor = endFrame;
  });

  return {
    entries,
    totalFrames: Math.max(1, cursor),
  };
}

/**
 * Fallback word-level timing generator when exact TTS/Whisper timestamps aren't provided.
 * Distributes each scene's `narration` across its active duration proportionally to word length.
 */
export function buildAutoCaptions(
  config: ReelProjectConfig,
  entries: TimelineEntry[],
): WordCaption[] {
  const words: WordCaption[] = [];
  const fps = config.fps;

  for (const entry of entries) {
    const narration = entry.scene.narration?.trim();
    if (!narration || entry.scene.hideCaptions) continue;

    const tokens = narration.split(/\s+/).filter(Boolean);
    if (tokens.length === 0) continue;

    const padStart = 0.2;
    const padEnd = 0.35;
    const startSec = entry.startFrame / fps + padStart;
    const availSec = Math.max(
      0.5,
      entry.durationFrames / fps - padStart - padEnd,
    );

    const weights = tokens.map((t) => Math.max(2, t.length));
    const totalWeight = weights.reduce((a, b) => a + b, 0);

    let tCursor = startSec;
    tokens.forEach((token, idx) => {
      const dur = (weights[idx] / totalWeight) * availSec;
      words.push({
        text: token,
        startSec: tCursor,
        endSec: tCursor + dur,
      });
      tCursor += dur;
    });
  }

  return words;
}
