import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_SANS } from "../theme/fonts";
import { ACCENTS, COLORS, type AccentKey } from "../theme/tokens";
import type { BadgeItem } from "../types/schema";
import { Icon } from "./Icons";

interface BadgeListProps {
  items: BadgeItem[];
  defaultAccent: AccentKey;
  startFrame?: number;
  staggerFrames?: number;
}

export const BadgeList: React.FC<BadgeListProps> = ({
  items,
  defaultAccent,
  startFrame = 20,
  staggerFrames = 10,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: 16,
        marginTop: 34,
      }}
    >
      {items.map((item, idx) => {
        const delay = startFrame + idx * staggerFrames;
        const p = spring({
          frame: Math.max(0, frame - delay),
          fps,
          config: { damping: 14, stiffness: 190, mass: 0.7 },
        });
        const y = interpolate(p, [0, 1], [18, 0]);
        const scale = interpolate(p, [0, 1], [0.88, 1]);
        const palette = ACCENTS[item.accent ?? defaultAccent];

        return (
          <div
            key={`${item.label}-${idx}`}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 14,
              padding: "16px 28px",
              borderRadius: 999,
              border: `2.5px solid ${palette.border}`,
              backgroundColor: palette.bgTint,
              boxShadow: `0 6px 22px rgba(0,0,0,0.35), 0 0 18px ${palette.radialBg}`,
              opacity: p,
              transform: `translateY(${y}px) scale(${scale})`,
            }}
          >
            <Icon name={item.icon} size={34} />
            <span
              style={{
                fontFamily: FONT_SANS,
                fontSize: 34,
                fontWeight: 800,
                color: COLORS.textPrimary,
                letterSpacing: "-0.01em",
              }}
            >
              {item.label}
            </span>
          </div>
        );
      })}
    </div>
  );
};
