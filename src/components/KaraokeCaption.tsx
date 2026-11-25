import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_SANS } from "../theme/fonts";
import { COLORS, LAYOUT } from "../theme/tokens";
import type { CaptionSafeMode, WordCaption } from "../types/schema";

interface KaraokeCaptionProps {
  words: WordCaption[];
  safeMode: CaptionSafeMode;
  hiddenRanges?: Array<{ startSec: number; endSec: number }>;
  /** Max words shown in one subtitle pill window */
  wordsPerLine?: number;
}

/**
 * Karaoke word-by-word highlighted bottom captions:
 * Dark translucent rounded pill + crisp white words + vivid purple (#a253f3)
 * rounded highlight box with dark (#080b14) text for the active word — exact match
 * to the Nghiền AI Reel style.
 */
export const KaraokeCaption: React.FC<KaraokeCaptionProps> = ({
  words,
  safeMode,
  hiddenRanges = [],
  wordsPerLine = 5,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  if (
    hiddenRanges.some(
      (r) => currentSec >= r.startSec && currentSec <= r.endSec,
    )
  ) {
    return null;
  }

  // Group words into fixed-size chunks (breaking cleanly on punctuation)
  const chunks: WordCaption[][] = [];
  let current: WordCaption[] = [];
  for (const w of words) {
    current.push(w);
    const endsSentence = /[.!?;:]$/.test(w.text);
    const endsClause = /,$/.test(w.text) && current.length >= 3;
    if (current.length >= wordsPerLine || endsSentence || endsClause) {
      chunks.push(current);
      current = [];
    }
  }
  if (current.length > 0) {
    chunks.push(current);
  }

  const activeChunk = chunks.find((chunk) => {
    const first = chunk[0];
    const last = chunk[chunk.length - 1];
    return currentSec >= first.startSec && currentSec <= last.endSec + 0.15;
  });

  if (!activeChunk) {
    return null;
  }

  const bottomOffset =
    safeMode === "reel-safe"
      ? LAYOUT.captionBottomReelSafe
      : LAYOUT.captionBottomClassic;

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: bottomOffset,
        display: "flex",
        justifyContent: "center",
        padding: "0 48px",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "inline-flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          gap: "6px 12px",
          padding: "12px 24px",
          borderRadius: 16,
          backgroundColor: COLORS.captionBarBg,
          boxShadow: "0 12px 32px rgba(0, 0, 0, 0.55)",
        }}
      >
        {activeChunk.map((word, i) => {
          const isActive =
            currentSec >= word.startSec && currentSec <= word.endSec + 0.04;
          return (
            <span
              key={`${word.text}-${i}`}
              style={{
                fontFamily: FONT_SANS,
                fontSize: 45,
                fontWeight: 900,
                lineHeight: 1.25,
                padding: isActive ? "2px 12px" : "2px 2px",
                borderRadius: 10,
                backgroundColor: isActive
                  ? COLORS.captionHighlightBg
                  : "transparent",
                color: isActive
                  ? COLORS.captionHighlightText
                  : COLORS.textPrimary,
                transition: "none",
              }}
            >
              {word.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};
