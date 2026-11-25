import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_MONO, FONT_SANS } from "../theme/fonts";
import { ACCENTS, COLORS, type AccentKey } from "../theme/tokens";
import type { HighlightRect } from "../types/schema";

interface MacWindowProps {
  url: string;
  accent?: AccentKey;
  height?: number;
  zoom?: {
    fromScale?: number;
    toScale: number;
    originX: number;
    originY: number;
    startFrame?: number;
  };
  highlightRect?: HighlightRect;
  children: React.ReactNode;
}

export const MacWindow: React.FC<MacWindowProps> = ({
  url,
  accent = "purple",
  height = 670,
  zoom,
  highlightRect,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const palette = ACCENTS[accent];

  const enter = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 16, stiffness: 130, mass: 0.9 },
  });
  const enterY = interpolate(enter, [0, 1], [36, 0]);
  const enterScale = interpolate(enter, [0, 1], [0.96, 1]);

  // Smooth zoom-pan into target region
  const zoomStart = zoom?.startFrame ?? 18;
  const zoomProgress = zoom
    ? interpolate(frame, [zoomStart, zoomStart + 26], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.bezier(0.22, 1, 0.36, 1),
      })
    : 0;

  const currentScale = zoom
    ? interpolate(zoomProgress, [0, 1], [zoom.fromScale ?? 1, zoom.toScale])
    : 1;

  // Highlight glow box pops in as zoom settles
  const highlightStart = zoom ? zoomStart + 16 : 18;
  const highlightOpacity = highlightRect
    ? interpolate(frame, [highlightStart, highlightStart + 10], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  const highlightScale = highlightRect
    ? spring({
        frame: Math.max(0, frame - highlightStart),
        fps,
        config: { damping: 14, stiffness: 180 },
      })
    : 1;

  return (
    <div
      style={{
        width: "100%",
        borderRadius: 24,
        backgroundColor: COLORS.bgWindow,
        border: `1.5px solid ${COLORS.windowBorder}`,
        boxShadow: "0 28px 70px rgba(0, 0, 0, 0.55)",
        overflow: "hidden",
        opacity: enter,
        transform: `translateY(${enterY}px) scale(${enterScale})`,
      }}
    >
      {/* macOS Top Bar */}
      <div
        style={{
          height: 68,
          backgroundColor: COLORS.bgWindowBar,
          borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
          display: "flex",
          alignItems: "center",
          padding: "0 22px",
          gap: 18,
        }}
      >
        {/* Traffic light buttons */}
        <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
          <span
            style={{
              width: 17,
              height: 17,
              borderRadius: "50%",
              backgroundColor: COLORS.trafficRed,
            }}
          />
          <span
            style={{
              width: 17,
              height: 17,
              borderRadius: "50%",
              backgroundColor: COLORS.trafficYellow,
            }}
          />
          <span
            style={{
              width: 17,
              height: 17,
              borderRadius: "50%",
              backgroundColor: COLORS.trafficGreen,
            }}
          />
        </div>

        {/* URL / Title Pill */}
        <div
          style={{
            flex: 1,
            height: 40,
            borderRadius: 999,
            backgroundColor: "rgba(255, 255, 255, 0.06)",
            display: "flex",
            alignItems: "center",
            padding: "0 18px",
            gap: 10,
            overflow: "hidden",
          }}
        >
          {/* Lock icon */}
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <rect
              x="3"
              y="7"
              width="10"
              height="7"
              rx="1.8"
              stroke="#8b95ad"
              strokeWidth="1.5"
            />
            <path
              d="M5.5 7V5a2.5 2.5 0 015 0v2"
              stroke="#8b95ad"
              strokeWidth="1.5"
            />
          </svg>
          <span
            style={{
              fontFamily: url.includes("/") ? FONT_MONO : FONT_SANS,
              fontSize: 23,
              fontWeight: 600,
              color: "#d4dce8",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {url}
          </span>
        </div>
      </div>

      {/* Viewport with pan/zoom and highlight frame */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height,
          overflow: "hidden",
          backgroundColor: "#0a0e16",
        }}
      >
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            transformOrigin: zoom
              ? `${zoom.originX}% ${zoom.originY}%`
              : "50% 50%",
            transform: `scale(${currentScale})`,
          }}
        >
          {children}

          {/* Glowing Highlight Box */}
          {highlightRect && (
            <div
              style={{
                position: "absolute",
                left: `${highlightRect.x}%`,
                top: `${highlightRect.y}%`,
                width: `${highlightRect.width}%`,
                height: `${highlightRect.height}%`,
                borderRadius: 16,
                border: `4px solid ${palette.border}`,
                backgroundColor: `${palette.solid}14`,
                boxShadow: `0 0 28px ${palette.glow}, inset 0 0 16px ${palette.glow}`,
                opacity: highlightOpacity,
                transform: `scale(${interpolate(highlightScale, [0, 1], [1.06, 1])})`,
                pointerEvents: "none",
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
};
