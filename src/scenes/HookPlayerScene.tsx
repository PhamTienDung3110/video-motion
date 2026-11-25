import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FONT_SANS } from "../theme/fonts";
import { ACCENTS, COLORS, LAYOUT } from "../theme/tokens";
import type { HookPlayerSceneConfig } from "../types/schema";

export const HookPlayerScene: React.FC<{ scene: HookPlayerSceneConfig }> = ({
  scene,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const slotCount = scene.slotCount ?? 6;
  const palette = ACCENTS[scene.accent];

  // Title spring entrance
  const titleIn = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 150 },
  });

  // Player card entrance
  const cardIn = spring({
    frame: Math.max(0, frame - 5),
    fps,
    config: { damping: 16, stiffness: 130 },
  });

  // Playhead scrubs smoothly from left (4%) to right (92%)
  const playheadPct = interpolate(frame, [6, 68], [4, 92], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });

  // 3 red question marks appear as playhead sweeps past 25%, 50%, 72%
  const qThresholds = [22, 46, 68];

  // Play button gentle pulse
  const playScale = 1 + Math.sin(frame * 0.14) * 0.03;

  return (
    <AbsoluteFill
      style={{
        padding: `${LAYOUT.contentTop + 100}px ${LAYOUT.paddingX}px 0`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {/* 2-line bold centered hook title */}
      <div
        style={{
          textAlign: "center",
          fontFamily: FONT_SANS,
          fontSize: 88,
          fontWeight: 900,
          lineHeight: 1.12,
          letterSpacing: "-0.025em",
          marginBottom: 56,
          opacity: titleIn,
          transform: `translateY(${interpolate(titleIn, [0, 1], [24, 0])}px)`,
        }}
      >
        <div style={{ color: COLORS.textPrimary }}>{scene.headlineTop}</div>
        <div style={{ color: palette.text }}>{scene.headlineBottom}</div>
      </div>

      {/* Stylized dark video editor/player mockup */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: 520,
          borderRadius: 28,
          backgroundColor: "rgba(15, 20, 32, 0.86)",
          border: `2.5px solid ${palette.border}`,
          boxShadow: `0 24px 64px rgba(0,0,0,0.55), 0 0 36px ${palette.radialBg}`,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "44px 26px 26px",
          opacity: cardIn,
          transform: `scale(${interpolate(cardIn, [0, 1], [0.94, 1])})`,
        }}
      >
        {/* Top 3 coral-red question marks */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 130,
            height: 92,
            alignItems: "center",
          }}
        >
          {qThresholds.map((th, idx) => {
            const triggerFrame = Math.round(
              interpolate(th, [4, 92], [6, 68]),
            );
            const pop = spring({
              frame: Math.max(0, frame - triggerFrame),
              fps,
              config: { damping: 11, stiffness: 220 },
            });
            return (
              <span
                key={idx}
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: 78,
                  fontWeight: 900,
                  color: COLORS.questionRed,
                  textShadow: "0 6px 24px rgba(255, 77, 109, 0.45)",
                  opacity: pop,
                  transform: `scale(${interpolate(pop, [0, 1], [0.4, 1])})`,
                }}
              >
                ?
              </span>
            );
          })}
        </div>

        {/* Center Play or AWS S3 Bucket Badge */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            marginBottom: 24,
          }}
        >
          {scene.centerIcon === "s3-bucket" ? (
            <div
              style={{
                width: 158,
                height: 158,
                borderRadius: 30,
                background: "linear-gradient(180deg, #3c8c4a 0%, #245c32 100%)",
                boxShadow:
                  "0 14px 36px rgba(36, 92, 50, 0.7), inset 0 2px 2px rgba(255,255,255,0.25)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 6,
                transform: `scale(${playScale})`,
              }}
            >
              <svg width="78" height="78" viewBox="0 0 64 64" fill="none">
                <ellipse cx="32" cy="17" rx="19" ry="7" fill="#e2f7e7" stroke="#ffffff" strokeWidth="2.5" />
                <path
                  d="M13 17l4.5 31c0.8 4 6.5 7 14.5 7s13.7-3 14.5-7L51 17"
                  stroke="#ffffff"
                  strokeWidth="3.5"
                  fill="rgba(255,255,255,0.16)"
                />
                <path
                  d="M15.5 31c3.5 3.5 9.5 5.5 16.5 5.5s13-2 16.5-5.5"
                  stroke="#b5f0c2"
                  strokeWidth="2.5"
                />
              </svg>
              <span
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: 24,
                  fontWeight: 900,
                  color: "#ffffff",
                  letterSpacing: "0.04em",
                }}
              >
                Amazon S3
              </span>
            </div>
          ) : (
            <div
              style={{
                width: 150,
                height: 150,
                borderRadius: 28,
                background: "linear-gradient(180deg, #3e70ad 0%, #284b7a 100%)",
                boxShadow:
                  "0 14px 32px rgba(20, 42, 80, 0.65), inset 0 2px 2px rgba(255,255,255,0.22)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transform: `scale(${playScale})`,
              }}
            >
              <svg width="68" height="68" viewBox="0 0 68 68" fill="none">
                <path
                  d="M22 14L54 34L22 54V14Z"
                  fill="#c2cad8"
                  stroke="#c2cad8"
                  strokeWidth="4"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          )}
        </div>

        {/* Bottom 6 timeline slots */}
        <div style={{ display: "flex", gap: 12, width: "100%" }}>
          {Array.from({ length: slotCount }).map((_, idx) => {
            const slotCenter = ((idx + 0.5) / slotCount) * 100;
            const passed = playheadPct >= slotCenter;
            return (
              <div
                key={idx}
                style={{
                  flex: idx === 0 || idx === 2 || idx === 5 ? 1.35 : 1,
                  height: 86,
                  borderRadius: 14,
                  backgroundColor: passed
                    ? "rgba(162, 83, 243, 0.12)"
                    : "rgba(255, 255, 255, 0.03)",
                  border: passed
                    ? "1.5px solid rgba(162, 83, 243, 0.45)"
                    : "1.5px solid rgba(255, 255, 255, 0.14)",
                }}
              />
            );
          })}
        </div>

        {/* Glowing vertical scanning playhead */}
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: `${playheadPct}%`,
            width: 5,
            backgroundColor: "#c084fc",
            boxShadow:
              "0 0 20px 4px rgba(168, 85, 247, 0.85), 0 0 42px 8px rgba(168, 85, 247, 0.45)",
          }}
        />
      </div>

      {/* Bottom 3 colored question chips ("Quay thật?" "AI?" "Code?") */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 20,
          marginTop: 48,
        }}
      >
        {scene.chips.map((chip, idx) => {
          const p = spring({
            frame: Math.max(0, frame - (38 + idx * 8)),
            fps,
            config: { damping: 13, stiffness: 200 },
          });
          const chipPalette = ACCENTS[chip.accent];
          return (
            <div
              key={chip.label}
              style={{
                padding: "16px 34px",
                borderRadius: 999,
                border: `2.5px solid ${chipPalette.border}`,
                backgroundColor: "rgba(12, 16, 28, 0.85)",
                boxShadow: `0 8px 24px rgba(0,0,0,0.4), 0 0 18px ${chipPalette.radialBg}`,
                fontFamily: FONT_SANS,
                fontSize: 38,
                fontWeight: 800,
                color: COLORS.textPrimary,
                opacity: p,
                transform: `translateY(${interpolate(p, [0, 1], [18, 0])}px) scale(${interpolate(p, [0, 1], [0.85, 1])})`,
              }}
            >
              {chip.label}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
