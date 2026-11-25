import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Icon } from "../components/Icons";
import { SceneHeader } from "../components/SceneHeader";
import { FONT_SANS, FONT_SANS_ITALIC } from "../theme/fonts";
import { ACCENTS, COLORS, LAYOUT } from "../theme/tokens";
import type { WarningStampSceneConfig } from "../types/schema";

export const WarningStampScene: React.FC<{ scene: WarningStampSceneConfig }> = ({
  scene,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const doIn = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 15, stiffness: 160 },
  });

  const dontIn = spring({
    frame: Math.max(0, frame - 20),
    fps,
    config: { damping: 15, stiffness: 160 },
  });

  // Heavy stamp slam animation
  const stampIn = spring({
    frame: Math.max(0, frame - 36),
    fps,
    config: { damping: 11, stiffness: 220, mass: 0.9 },
  });
  const stampScale = interpolate(stampIn, [0, 1], [1.65, 1]);

  return (
    <AbsoluteFill
      style={{
        padding: `0 ${LAYOUT.paddingX}px`,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        paddingBottom: 220,
      }}
    >
      <SceneHeader
        eyebrow={scene.eyebrow}
        eyebrowIcon="alert"
        accent="amber"
      />

      <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: 36 }}>
        {/* Green DO card */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 36,
            padding: "46px 44px",
            borderRadius: 28,
            border: `3px solid ${ACCENTS.green.border}`,
            backgroundColor: ACCENTS.green.bgTint,
            opacity: doIn,
            transform: `translateY(${interpolate(doIn, [0, 1], [24, 0])}px)`,
          }}
        >
          <Icon name={scene.doCard.icon} size={86} />
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 48,
              fontWeight: 900,
              color: COLORS.textPrimary,
            }}
          >
            {scene.doCard.title}
          </div>
        </div>

        {/* Red DON'T card */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 36,
            padding: "46px 44px",
            borderRadius: 28,
            border: `3px solid ${ACCENTS.red.border}`,
            backgroundColor: ACCENTS.red.bgTint,
            opacity: dontIn,
            transform: `translateY(${interpolate(dontIn, [0, 1], [24, 0])}px)`,
          }}
        >
          <Icon name={scene.dontCard.icon} size={86} />
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 46,
              fontWeight: 900,
              lineHeight: 1.25,
              color: COLORS.textPrimary,
              whiteSpace: "pre-line",
            }}
          >
            {scene.dontCard.title}
          </div>
        </div>

        {/* Slanted double-bordered translucent stamp */}
        <div
          style={{
            alignSelf: "center",
            marginTop: -26,
            padding: 8,
            borderRadius: 16,
            border: "3px solid rgba(212, 179, 86, 0.72)",
            backgroundColor: "rgba(18, 16, 12, 0.72)",
            opacity: stampIn,
            transform: `rotate(-7.5deg) scale(${stampScale})`,
            boxShadow: "0 16px 40px rgba(0,0,0,0.5)",
          }}
        >
          <div
            style={{
              padding: "16px 44px",
              borderRadius: 10,
              border: "2px solid rgba(212, 179, 86, 0.55)",
              fontFamily: FONT_SANS,
              fontSize: 58,
              fontWeight: 900,
              letterSpacing: "0.06em",
              color: "rgba(218, 186, 94, 0.88)",
              whiteSpace: "nowrap",
            }}
          >
            {scene.stampText}
          </div>
        </div>
      </div>

      {scene.footnote && (
        <div
          style={{
            marginTop: 48,
            fontFamily: FONT_SANS_ITALIC,
            fontStyle: "italic",
            fontSize: 27,
            lineHeight: 1.4,
            color: COLORS.textMuted,
          }}
        >
          {scene.footnote}
        </div>
      )}
    </AbsoluteFill>
  );
};
