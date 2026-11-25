import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Icon } from "../components/Icons";
import { SceneHeader } from "../components/SceneHeader";
import { FONT_SANS, FONT_SANS_ITALIC } from "../theme/fonts";
import { ACCENTS, COLORS, LAYOUT } from "../theme/tokens";
import type { ClassificationSceneConfig } from "../types/schema";

export const ClassificationScene: React.FC<{
  scene: ClassificationSceneConfig;
}> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        padding: `${LAYOUT.contentTop + 40}px ${LAYOUT.paddingX}px 0`,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <SceneHeader
        eyebrow={scene.eyebrow}
        titleTop={scene.titleTop}
        titleBottom={scene.titleBottom}
        accentLine="bottom"
        accent={scene.accent}
      />

      {/* 6 color-coded timeline shot cards */}
      <div
        style={{
          display: "flex",
          gap: 14,
          width: "100%",
          marginTop: 18,
          marginBottom: 56,
        }}
      >
        {scene.slots.map((slot, idx) => {
          const p = spring({
            frame: Math.max(0, frame - (10 + idx * 8)),
            fps,
            config: { damping: 14, stiffness: 190 },
          });
          const palette = ACCENTS[slot.accent];
          return (
            <div
              key={idx}
              style={{
                flex: idx === 0 || idx === 2 || idx === 5 ? 1.3 : 1,
                height: 152,
                borderRadius: 20,
                backgroundColor: palette.bgTint,
                border: `3px solid ${palette.border}`,
                boxShadow: `0 10px 26px rgba(0,0,0,0.4), inset 0 0 18px ${palette.radialBg}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                opacity: p,
                transform: `scale(${interpolate(p, [0, 1], [0.75, 1])})`,
              }}
            >
              <Icon name={slot.icon} size={58} />
            </div>
          );
        })}
      </div>

      {/* Legend rows with tilted double-bordered stamp pills */}
      <div style={{ display: "flex", flexDirection: "column", gap: 30 }}>
        {scene.legends.map((leg, idx) => {
          const p = spring({
            frame: Math.max(0, frame - (24 + idx * 14)),
            fps,
            config: { damping: 13, stiffness: 180 },
          });
          const palette = ACCENTS[leg.accent];
          return (
            <div
              key={leg.label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 28,
                opacity: p,
                transform: `translateX(${interpolate(p, [0, 1], [-36, 0])}px)`,
              }}
            >
              {/* Solid rounded color swatch */}
              <div
                style={{
                  width: 68,
                  height: 68,
                  borderRadius: 16,
                  backgroundColor: palette.solid,
                  boxShadow: `0 6px 20px ${palette.glow}`,
                  flexShrink: 0,
                }}
              />

              {/* Double-bordered tilted stamp pill */}
              <div
                style={{
                  padding: 5,
                  borderRadius: 16,
                  border: `2.5px solid ${palette.border}`,
                  transform: "rotate(-3.5deg)",
                  boxShadow: `0 8px 24px rgba(0,0,0,0.35)`,
                }}
              >
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 18,
                    padding: "14px 32px",
                    borderRadius: 11,
                    border: `1.5px solid ${palette.border}`,
                    backgroundColor: palette.bgTint,
                  }}
                >
                  <Icon name={leg.icon} size={42} />
                  <span
                    style={{
                      fontFamily: FONT_SANS,
                      fontSize: 44,
                      fontWeight: 900,
                      color: palette.text,
                    }}
                  >
                    {leg.label}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {scene.footnote && (
        <div
          style={{
            marginTop: 72,
            fontFamily: FONT_SANS_ITALIC,
            fontStyle: "italic",
            fontSize: 30,
            color: COLORS.textMuted,
          }}
        >
          {scene.footnote}
        </div>
      )}
    </AbsoluteFill>
  );
};
