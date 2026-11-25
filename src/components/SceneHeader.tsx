import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_SANS } from "../theme/fonts";
import { ACCENTS, COLORS, type AccentKey } from "../theme/tokens";
import { Icon } from "./Icons";
import type { IconName } from "../types/schema";

interface SceneHeaderProps {
  stepNumber?: string;
  eyebrow: string;
  eyebrowIcon?: IconName;
  title?: string;
  titleTop?: string;
  titleBottom?: string;
  /** Which line receives accent color when using two-line titles */
  accentLine?: "top" | "bottom" | "none";
  accent: AccentKey;
  align?: "left" | "center";
}

export const SceneHeader: React.FC<SceneHeaderProps> = ({
  stepNumber,
  eyebrow,
  eyebrowIcon,
  title,
  titleTop,
  titleBottom,
  accentLine = "none",
  accent,
  align = "left",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const palette = ACCENTS[accent];

  const eyebrowProgress = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 160, mass: 0.7 },
  });

  const titleProgress = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 15, stiffness: 150, mass: 0.8 },
  });

  const eyebrowY = interpolate(eyebrowProgress, [0, 1], [18, 0]);
  const titleY = interpolate(titleProgress, [0, 1], [24, 0]);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: align === "center" ? "center" : "flex-start",
        textAlign: align,
        marginBottom: 34,
      }}
    >
      {/* Eyebrow row (supports outlined step numbers like "02 — CẢNH AI") */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          opacity: eyebrowProgress,
          transform: `translateY(${eyebrowY}px)`,
          marginBottom: 14,
        }}
      >
        {stepNumber && (
          <>
            <span
              style={{
                fontFamily: FONT_SANS,
                fontSize: 44,
                fontWeight: 900,
                lineHeight: 1,
                color: "transparent",
                WebkitTextStroke: `2.5px ${palette.solid}`,
                letterSpacing: "0.02em",
              }}
            >
              {stepNumber}
            </span>
            <span
              style={{
                width: 34,
                height: 4,
                borderRadius: 2,
                backgroundColor: palette.solid,
                display: "inline-block",
              }}
            />
          </>
        )}
        {eyebrowIcon && <Icon name={eyebrowIcon} size={34} />}
        <span
          style={{
            fontFamily: FONT_SANS,
            fontSize: 34,
            fontWeight: 800,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            color: palette.text,
          }}
        >
          {eyebrow}
        </span>
      </div>

      {/* Main Title */}
      {(title || titleTop) && (
        <div
          style={{
            opacity: titleProgress,
            transform: `translateY(${titleY}px)`,
            fontFamily: FONT_SANS,
            fontSize: 74,
            fontWeight: 900,
            lineHeight: 1.14,
            letterSpacing: "-0.02em",
            color: COLORS.textPrimary,
          }}
        >
          {title && <div>{title}</div>}
          {titleTop && (
            <div
              style={{
                color:
                  accentLine === "top" ? palette.text : COLORS.textPrimary,
              }}
            >
              {titleTop}
            </div>
          )}
          {titleBottom && (
            <div
              style={{
                color:
                  accentLine === "bottom" ? palette.text : COLORS.textPrimary,
              }}
            >
              {titleBottom}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
