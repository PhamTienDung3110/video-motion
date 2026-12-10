import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ACCENTS, COLORS, type AccentKey } from "../theme/tokens";

import type { ThemeName } from "../types/schema";

interface BackgroundProps {
  accent: AccentKey;
  theme?: ThemeName;
}

/** Base fill per theme. All stay dark enough for white text + karaoke captions. */
const THEME_BASE: Record<ThemeName, { base: string; wash: string; grid: boolean }> = {
  midnight: { base: COLORS.bgBase, wash: "none", grid: true },
  sunset: {
    base: "#1a0b1e",
    wash: "linear-gradient(160deg, #3b0d3f 0%, #6d1b3b 45%, #b4471f 100%)",
    grid: false,
  },
  ocean: {
    base: "#04131c",
    wash: "linear-gradient(165deg, #062a3f 0%, #0b4a5e 50%, #0f6b6b 100%)",
    grid: false,
  },
  vintage: {
    base: "#1a120b",
    wash: "radial-gradient(ellipse at 50% 40%, #4a3520 0%, #2a1d12 55%, #120c07 100%)",
    grid: false,
  },
  noir: { base: "#000000", wash: "radial-gradient(circle at 50% 30%, #1c1c1c 0%, #000 70%)", grid: false },
};

const BOKEH_PARTICLES = [
  { x: 180, y: 260, size: 110, speedX: 0.18, speedY: -0.22, opacity: 0.14 },
  { x: 860, y: 380, size: 140, speedX: -0.15, speedY: -0.18, opacity: 0.11 },
  { x: 140, y: 980, size: 96, speedX: 0.22, speedY: -0.12, opacity: 0.12 },
  { x: 960, y: 1120, size: 130, speedX: -0.2, speedY: -0.25, opacity: 0.13 },
  { x: 240, y: 1520, size: 160, speedX: 0.12, speedY: -0.16, opacity: 0.15 },
  { x: 780, y: 1620, size: 115, speedX: -0.18, speedY: -0.2, opacity: 0.12 },
  { x: 540, y: 620, size: 170, speedX: 0.1, speedY: -0.14, opacity: 0.1 },
];

/**
 * Persistent dark navy grid + subtle drifting bokeh + scene-tinted radial glow.
 * Uses pure CSS gradients (no heavy Gaussian blur filters or SVG masks) for
 * fast, rock-solid headless Chromium video rendering.
 */
export const Background: React.FC<BackgroundProps> = ({ accent, theme = "midnight" }) => {
  const frame = useCurrentFrame();
  const palette = ACCENTS[accent];
  const t = THEME_BASE[theme] ?? THEME_BASE.midnight;
  const gridShiftY = (frame * 0.15) % 88;

  return (
    <AbsoluteFill style={{ backgroundColor: t.base, overflow: "hidden" }}>
      {t.wash !== "none" && <div style={{ position: "absolute", inset: 0, background: t.wash }} />}
      {/* Soft centered radial glow tinted to active scene's accent */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(circle at 50% 42%, ${palette.radialBg} 0%, rgba(8, 11, 20, 0) 64%)`,
        }}
      />

      {/* Lightweight architectural CSS grid */}
      {t.grid && <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `linear-gradient(to right, ${COLORS.gridLine} 1.5px, transparent 1.5px), linear-gradient(to bottom, ${COLORS.gridLine} 1.5px, transparent 1.5px)`,
          backgroundSize: "88px 88px",
          backgroundPosition: `0px ${gridShiftY}px`,
          WebkitMaskImage:
            "radial-gradient(circle at 50% 46%, rgba(255,255,255,1) 0%, rgba(255,255,255,0.6) 62%, rgba(255,255,255,0.08) 100%)",
          maskImage:
            "radial-gradient(circle at 50% 46%, rgba(255,255,255,1) 0%, rgba(255,255,255,0.6) 62%, rgba(255,255,255,0.08) 100%)",
        }}
      />}

      {/* Drifting soft glowing bokeh particles (pure radial gradients — zero filter blur cost) */}
      {BOKEH_PARTICLES.map((p, i) => {
        const px = p.x + Math.sin(frame * 0.015 + i * 1.7) * 28 + frame * p.speedX;
        const py = ((p.y + frame * p.speedY + 2200) % 2100) - 100;
        const color = i % 2 === 0 ? palette.solid : "#ffffff";
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: px,
              top: py,
              width: p.size,
              height: p.size,
              borderRadius: "50%",
              background: `radial-gradient(circle, ${color} 0%, ${color}44 26%, transparent 70%)`,
              opacity: p.opacity,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
