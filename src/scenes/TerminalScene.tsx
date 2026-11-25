import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { SceneHeader } from "../components/SceneHeader";
import { FONT_MONO, FONT_SANS } from "../theme/fonts";
import { ACCENTS, COLORS, LAYOUT } from "../theme/tokens";
import type { TerminalSceneConfig } from "../types/schema";

export const TerminalScene: React.FC<{ scene: TerminalSceneConfig }> = ({
  scene,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const palette = ACCENTS[scene.accent];

  const boxIn = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 16, stiffness: 140 },
  });

  // Smooth typewriter effect starting at frame 12
  const typingDurationFrames = Math.max(
    45,
    Math.round(scene.durationSec * fps * 0.62),
  );
  const charsVisible = Math.floor(
    interpolate(frame, [12, 12 + typingDurationFrames], [0, scene.commandText.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const typedText = scene.commandText.slice(0, charsVisible);
  const cursorVisible = Math.floor(frame / 10) % 2 === 0 || charsVisible < scene.commandText.length;

  return (
    <AbsoluteFill
      style={{
        padding: `${LAYOUT.contentTop + 90}px ${LAYOUT.paddingX}px 0`,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <SceneHeader
        eyebrow={scene.eyebrow}
        titleTop={scene.titleTop}
        titleBottom={scene.titleBottom}
        accentLine="top"
        accent={scene.accent}
      />

      {/* Glowing Terminal Window */}
      <div
        style={{
          marginTop: 20,
          width: "100%",
          borderRadius: 24,
          border: `3px solid ${palette.border}`,
          backgroundColor: "#0c111c",
          boxShadow: `0 24px 64px rgba(0,0,0,0.55), 0 0 38px ${palette.radialBg}`,
          overflow: "hidden",
          opacity: boxIn,
          transform: `translateY(${interpolate(boxIn, [0, 1], [28, 0])}px)`,
        }}
      >
        {/* Terminal top bar */}
        <div
          style={{
            height: 64,
            padding: "0 24px",
            backgroundColor: palette.bgTint,
            borderBottom: `1px solid ${palette.border}44`,
            display: "flex",
            alignItems: "center",
            gap: 20,
          }}
        >
          <div style={{ display: "flex", gap: 10 }}>
            <span style={{ width: 16, height: 16, borderRadius: "50%", backgroundColor: COLORS.trafficRed }} />
            <span style={{ width: 16, height: 16, borderRadius: "50%", backgroundColor: COLORS.trafficYellow }} />
            <span style={{ width: 16, height: 16, borderRadius: "50%", backgroundColor: COLORS.trafficGreen }} />
          </div>
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 26,
              fontWeight: 700,
              color: palette.text,
            }}
          >
            {scene.terminalTitle}
          </span>
        </div>

        {/* Typed prompt body */}
        <div
          style={{
            minHeight: 330,
            padding: "38px 34px",
            fontFamily: FONT_MONO,
            fontSize: 33,
            fontWeight: 600,
            lineHeight: 1.56,
            color: COLORS.textPrimary,
            display: "flex",
            gap: 16,
            alignItems: "flex-start",
          }}
        >
          <span style={{ color: palette.solid, fontWeight: 800, flexShrink: 0 }}>
            &gt;
          </span>
          <div style={{ wordBreak: "break-word", whiteSpace: "pre-wrap" }}>
            {typedText}
            <span
              style={{
                display: "inline-block",
                width: 6,
                height: 44,
                marginLeft: 4,
                verticalAlign: "middle",
                backgroundColor: palette.solid,
                opacity: cursorVisible ? 1 : 0,
              }}
            />
          </div>
        </div>
      </div>

      {scene.footnote && (
        <div
          style={{
            marginTop: 28,
            fontFamily: FONT_SANS,
            fontSize: 26,
            fontWeight: 500,
            color: COLORS.textMuted,
          }}
        >
          {scene.footnote}
        </div>
      )}
    </AbsoluteFill>
  );
};
