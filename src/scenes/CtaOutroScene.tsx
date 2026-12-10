import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Icon } from "../components/Icons";
import { FONT_SANS } from "../theme/fonts";
import { ACCENTS, COLORS, LAYOUT } from "../theme/tokens";
import type { CtaOutroSceneConfig, PlatformType } from "../types/schema";

const DEFAULT_PLATFORM_CTA: Record<PlatformType, string> = {
  facebook: "Theo dõi trang",
  youtube: "Đăng ký kênh",
  tiktok: "Follow kênh",
  instagram: "Follow ngay",
};

export const CtaOutroScene: React.FC<{
  scene: CtaOutroSceneConfig;
  platform: PlatformType;
}> = ({ scene, platform }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const palette = ACCENTS[scene.accent];

  const bubbleIn = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 160 },
  });

  const promptIn = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: { damping: 15, stiffness: 150 },
  });

  const buttonIn = spring({
    frame: Math.max(0, frame - 24),
    fps,
    config: { damping: 12, stiffness: 180 },
  });

  // Gentle breathing pulse on CTA button
  const btnPulse = 1 + Math.sin(Math.max(0, frame - 36) * 0.14) * 0.025;
  const ctaLabel = scene.ctaLabelOverride ?? DEFAULT_PLATFORM_CTA[platform];

  return (
    <AbsoluteFill
      style={{
        padding: `0 ${LAYOUT.paddingX}px`,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        paddingBottom: 160,
      }}
    >
      {/* Off-white speech bubble question card */}
      <div
        style={{
          position: "relative",
          width: "100%",
          padding: "56px 52px",
          borderRadius: 36,
          backgroundColor: COLORS.ctaBubbleBg,
          boxShadow: "0 24px 64px rgba(0, 0, 0, 0.5)",
          textAlign: "center",
          opacity: bubbleIn,
          transform: `translateY(${interpolate(bubbleIn, [0, 1], [28, 0])}px) scale(${interpolate(bubbleIn, [0, 1], [0.92, 1])})`,
        }}
      >
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 54,
            fontWeight: 900,
            lineHeight: 1.28,
            letterSpacing: "-0.02em",
            color: COLORS.textDark,
          }}
        >
          {scene.questionLines.map((line, i) => (
            <div key={i}>{line}</div>
          ))}
        </div>

        {/* Speech bubble pointer triangle */}
        <div
          style={{
            position: "absolute",
            left: 92,
            bottom: -26,
            width: 0,
            height: 0,
            borderLeft: "26px solid transparent",
            borderRight: "26px solid transparent",
            borderTop: `28px solid ${COLORS.ctaBubbleBg}`,
          }}
        />
      </div>

      {/* Comment prompt */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          marginTop: 58,
          opacity: promptIn,
          transform: `translateY(${interpolate(promptIn, [0, 1], [16, 0])}px)`,
        }}
      >
        <Icon name="comment" size={40} />
        <span
          style={{
            fontFamily: FONT_SANS,
            fontSize: 38,
            fontWeight: 700,
            color: COLORS.textSecondary,
          }}
        >
          {scene.commentPrompt}
        </span>
      </div>

      {/* Glowing purple pill CTA button */}
      <div
        style={{
          marginTop: 48,
          padding: "28px 66px",
          borderRadius: 999,
          backgroundColor: palette.solid,
          boxShadow: `0 12px 46px ${palette.glow}, 0 0 80px ${palette.radialBg}`,
          display: "inline-flex",
          alignItems: "center",
          gap: 18,
          opacity: buttonIn,
          transform: `scale(${interpolate(buttonIn, [0, 1], [0.85, 1]) * btnPulse})`,
        }}
      >
        <Icon name="bell" size={44} />
        <span
          style={{
            fontFamily: FONT_SANS,
            fontSize: 46,
            fontWeight: 900,
            color: COLORS.textDark,
            letterSpacing: "-0.01em",
          }}
        >
          {ctaLabel}
        </span>
      </div>
    </AbsoluteFill>
  );
};
