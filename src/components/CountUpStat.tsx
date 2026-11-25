import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { FONT_SANS } from "../theme/fonts";
import { ACCENTS, COLORS, type AccentKey } from "../theme/tokens";
import type { IconName } from "../types/schema";
import { Icon } from "./Icons";

interface CountUpStatProps {
  from: number;
  to: number;
  decimals?: number;
  suffix: string;
  label: string;
  icon?: IconName;
  accent?: AccentKey;
  startFrame?: number;
  durationFrames?: number;
}

export const CountUpStat: React.FC<CountUpStatProps> = ({
  from,
  to,
  decimals = 1,
  suffix,
  label,
  icon,
  accent = "amber",
  startFrame = 18,
  durationFrames = 36,
}) => {
  const frame = useCurrentFrame();
  const palette = ACCENTS[accent];

  const progress = interpolate(
    frame,
    [startFrame, startFrame + durationFrames],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    },
  );

  const opacity = interpolate(frame, [startFrame - 6, startFrame + 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const value = from + (to - from) * progress;
  const formatted =
    decimals === 0 ? Math.round(value).toString() : value.toFixed(decimals);

  return (
    <div
      style={{
        display: "flex",
        alignItems: "baseline",
        gap: 18,
        marginTop: 34,
        opacity,
      }}
    >
      <span
        style={{
          fontFamily: FONT_SANS,
          fontSize: 96,
          fontWeight: 900,
          lineHeight: 1,
          color: palette.solid,
          letterSpacing: "-0.03em",
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {formatted}
        {suffix}
      </span>
      {icon && (
        <span style={{ alignSelf: "center", display: "inline-flex" }}>
          <Icon name={icon} size={46} />
        </span>
      )}
      <span
        style={{
          fontFamily: FONT_SANS,
          fontSize: 40,
          fontWeight: 800,
          color: COLORS.textPrimary,
          letterSpacing: "-0.01em",
        }}
      >
        {label}
      </span>
    </div>
  );
};
