import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Icon } from "../components/Icons";
import { SceneHeader } from "../components/SceneHeader";
import { FONT_SANS } from "../theme/fonts";
import { ACCENTS, COLORS, LAYOUT } from "../theme/tokens";
import type { InfoCardsSceneConfig } from "../types/schema";

export const InfoCardsScene: React.FC<{ scene: InfoCardsSceneConfig }> = ({
  scene,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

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
      <SceneHeader eyebrow={scene.eyebrow} accent={scene.accent} />

      <div style={{ display: "flex", flexDirection: "column", gap: 36 }}>
        {scene.cards.map((card, idx) => {
          const p = spring({
            frame: Math.max(0, frame - (8 + idx * 18)),
            fps,
            config: { damping: 15, stiffness: 150 },
          });
          const palette = ACCENTS[card.accent];

          return (
            <div
              key={card.title}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 36,
                padding: "46px 44px",
                borderRadius: 28,
                border: `3px solid ${palette.border}`,
                backgroundColor: palette.bgTint,
                boxShadow: `0 20px 50px rgba(0,0,0,0.45), 0 0 32px ${palette.radialBg}`,
                opacity: p,
                transform: `translateY(${interpolate(p, [0, 1], [28, 0])}px) scale(${interpolate(p, [0, 1], [0.95, 1])})`,
              }}
            >
              <div
                style={{
                  width: 112,
                  height: 112,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Icon name={card.icon} size={96} />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10, minWidth: 0 }}>
                <div
                  style={{
                    fontFamily: FONT_SANS,
                    fontSize: card.title.length > 26 ? 36 : card.title.length > 20 ? 44 : 50,
                    fontWeight: 900,
                    lineHeight: 1.15,
                    color: palette.text,
                    overflowWrap: "anywhere",
                  }}
                >
                  {card.title}
                </div>
                <div
                  style={{
                    fontFamily: FONT_SANS,
                    fontSize: 34,
                    fontWeight: 700,
                    lineHeight: 1.38,
                    color: COLORS.textPrimary,
                    whiteSpace: "pre-line",
                  }}
                >
                  {card.subtitle}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {scene.footnote && (
        <div
          style={{
            marginTop: 32,
            fontFamily: FONT_SANS,
            fontSize: 28,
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
