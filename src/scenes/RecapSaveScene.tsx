import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Icon } from "../components/Icons";
import { FONT_MONO, FONT_SANS } from "../theme/fonts";
import { ACCENTS, COLORS, LAYOUT } from "../theme/tokens";
import type { RecapSaveSceneConfig } from "../types/schema";

export const RecapSaveScene: React.FC<{ scene: RecapSaveSceneConfig }> = ({
  scene,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleIn = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 170 },
  });

  const urlIn = interpolate(frame, [30, 44], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        padding: `0 ${LAYOUT.paddingX}px`,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        paddingBottom: 220,
      }}
    >
      {/* Centered big title + bookmark icon */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 24,
          marginBottom: 46,
          opacity: titleIn,
          transform: `translateY(${interpolate(titleIn, [0, 1], [22, 0])}px)`,
        }}
      >
        <span
          style={{
            fontFamily: FONT_SANS,
            fontSize: 88,
            fontWeight: 900,
            color: COLORS.textPrimary,
            letterSpacing: "-0.02em",
          }}
        >
          {scene.title}
        </span>
        <Icon name="bookmark" size={82} />
      </div>

      {/* 3 full-width stacked colored summary bars */}
      <div
        style={{
          width: "100%",
          display: "flex",
          flexDirection: "column",
          gap: 26,
        }}
      >
        {scene.items.map((item, idx) => {
          const p = spring({
            frame: Math.max(0, frame - (8 + idx * 9)),
            fps,
            config: { damping: 14, stiffness: 180 },
          });
          const palette = ACCENTS[item.accent];
          return (
            <div
              key={item.label}
              style={{
                width: "100%",
                padding: "28px 32px",
                borderRadius: 24,
                border: `2.5px solid ${palette.border}`,
                backgroundColor: palette.bgTint,
                boxShadow: `0 12px 32px rgba(0,0,0,0.4), 0 0 24px ${palette.radialBg}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 18,
                opacity: p,
                transform: `translateY(${interpolate(p, [0, 1], [22, 0])}px) scale(${interpolate(p, [0, 1], [0.94, 1])})`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                {item.icons.map((ic, i) => (
                  <Icon key={i} name={ic} size={44} />
                ))}
              </div>
              <span
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: 42,
                  fontWeight: 900,
                  color: COLORS.textPrimary,
                }}
              >
                {item.label}
              </span>
            </div>
          );
        })}
      </div>

      {scene.footerUrl && (
        <div
          style={{
            marginTop: 52,
            fontFamily: FONT_MONO,
            fontSize: 30,
            fontWeight: 600,
            color: ACCENTS.purple.text,
            opacity: urlIn * 0.85,
          }}
        >
          {scene.footerUrl}
        </div>
      )}
    </AbsoluteFill>
  );
};
