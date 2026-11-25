import React from "react";
import { AbsoluteFill, Img, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BadgeList } from "../components/BadgeList";
import { CountUpStat } from "../components/CountUpStat";
import { MacWindow } from "../components/MacWindow";
import { SceneHeader } from "../components/SceneHeader";
import { FONT_MONO, FONT_SANS } from "../theme/fonts";
import { ACCENTS, COLORS, LAYOUT } from "../theme/tokens";
import type { ShowcaseZoomSceneConfig, WindowContent } from "../types/schema";

const WindowMockupRenderer: React.FC<{
  content: WindowContent;
  accent: ShowcaseZoomSceneConfig["accent"];
}> = ({ content, accent }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const palette = ACCENTS[accent];

  const rowHighlightOpacity = interpolate(frame, [16, 26], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rowHighlightScale = spring({
    frame: Math.max(0, frame - 16),
    fps,
    config: { damping: 14, stiffness: 180 },
  });

  if (content.kind === "image") {
    return (
      <Img
        src={content.src}
        style={{
          width: "100%",
          height: "100%",
          objectFit: content.objectFit ?? "cover",
        }}
      />
    );
  }

  if (content.kind === "github-repo") {
    return (
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "#0d1117",
          color: "#e6edf3",
          fontFamily: FONT_SANS,
          padding: "28px 32px",
          display: "flex",
          flexDirection: "column",
          gap: 22,
        }}
      >
        {/* Top GitHub repo nav */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid #21262d",
            paddingBottom: 18,
          }}
        >
          <div style={{ fontSize: 22, fontWeight: 700, color: "#7aa2f7" }}>
            {content.owner} / <span style={{ color: "#ffffff" }}>{content.repo}</span>
            <span
              style={{
                marginLeft: 12,
                fontSize: 15,
                padding: "3px 10px",
                borderRadius: 999,
                border: "1px solid #30363d",
                color: "#8b949e",
              }}
            >
              Public
            </span>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            {[
              { k: "Notifications", v: "", isStar: false },
              { k: "Fork", v: content.forksLabel, isStar: false },
              { k: "★ Star", v: content.starsLabel, isStar: true },
            ].map((btn) => (
              <div
                key={btn.k}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "8px 14px",
                  borderRadius: 10,
                  backgroundColor: btn.isStar ? "#1c182e" : "#21262d",
                  border: btn.isStar
                    ? `3px solid ${palette.border}`
                    : "1px solid #30363d",
                  boxShadow: btn.isStar
                    ? `0 0 24px ${palette.glow}, inset 0 0 12px ${palette.radialBg}`
                    : "none",
                  fontSize: 18,
                  fontWeight: 600,
                }}
              >
                <span>{btn.k}</span>
                {btn.v && (
                  <span
                    style={{
                      padding: "2px 8px",
                      borderRadius: 999,
                      backgroundColor: "#30363d",
                      fontSize: 16,
                      fontWeight: 700,
                    }}
                  >
                    {btn.v}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Main 2-col GitHub layout */}
        <div style={{ display: "flex", gap: 26, flex: 1 }}>
          {/* Left file table */}
          <div style={{ flex: 1.5, display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span
                style={{
                  padding: "6px 14px",
                  borderRadius: 8,
                  backgroundColor: "#21262d",
                  border: "1px solid #30363d",
                  fontSize: 17,
                  fontFamily: FONT_MONO,
                }}
              >
                main ▾
              </span>
              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <span style={{ fontSize: 17, color: "#8b949e" }}>{content.commitsLabel}</span>
                <span
                  style={{
                    padding: "7px 16px",
                    borderRadius: 8,
                    backgroundColor: "#238636",
                    color: "#ffffff",
                    fontSize: 17,
                    fontWeight: 700,
                  }}
                >
                  &lt;&gt; Code ▾
                </span>
              </div>
            </div>
            <div
              style={{
                border: "1px solid #30363d",
                borderRadius: 10,
                overflow: "hidden",
              }}
            >
              {[
                ["📁 docs", "Add pipeline architecture & report samples", "2 days ago"],
                ["📁 src", "Improve beat alignment and VLM verifier", "3 days ago"],
                ["📁 eval", "Benchmark scripts for holdout & compressed sets", "4 days ago"],
                ["📄 README.md", "Document Claude Code / Codex one-line install", "2 days ago"],
                ["📄 LICENSE", "Apache License 2.0", "10 days ago"],
              ].map(([name, msg, time], idx) => (
                <div
                  key={name}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "13px 16px",
                    borderTop: idx === 0 ? "none" : "1px solid #21262d",
                    fontSize: 16,
                  }}
                >
                  <span style={{ fontFamily: FONT_MONO, color: "#e6edf3", width: 150 }}>{name}</span>
                  <span style={{ color: "#8b949e", flex: 1, overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis" }}>
                    {msg}
                  </span>
                  <span style={{ color: "#6e7681", marginLeft: 12 }}>{time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right About column */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ fontSize: 21, fontWeight: 800 }}>About</div>
            <div style={{ fontSize: 19, lineHeight: 1.5, color: "#c9d1d9" }}>
              {content.description}
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 4 }}>
              {["video-analysis", "ai-video", "remotion", "claude-code"].map((tag) => (
                <span
                  key={tag}
                  style={{
                    padding: "4px 12px",
                    borderRadius: 999,
                    backgroundColor: "rgba(56, 139, 253, 0.15)",
                    color: "#58a6ff",
                    fontSize: 15,
                    fontWeight: 600,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
            <div style={{ fontSize: 16, color: "#8b949e", marginTop: 6 }}>
              ⚖️ Apache-2.0 license · {content.language ?? "Python 94%"}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (content.kind === "pipeline-flow") {
    return (
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "#0e131f",
          padding: "30px 32px",
          display: "flex",
          flexDirection: "column",
          gap: 22,
          fontFamily: FONT_SANS,
        }}
      >
        <div style={{ fontSize: 26, fontWeight: 800, color: "#ffffff" }}>
          {content.title}
        </div>
        {content.steps.map((st) => (
          <div
            key={st.num}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 20,
              padding: "20px 22px",
              borderRadius: 16,
              backgroundColor: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.10)",
            }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                backgroundColor: palette.solid,
                color: "#080b14",
                fontWeight: 900,
                fontSize: 24,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              {st.num}
            </div>
            <div style={{ width: 170, flexShrink: 0 }}>
              <div style={{ fontSize: 24, fontWeight: 800, color: "#ffffff" }}>
                {st.label}
              </div>
              <div style={{ fontSize: 17, color: "#94a3b8" }}>{st.sub}</div>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, flex: 1 }}>
              {st.tags.map((t) => {
                const tp = ACCENTS[t.accent];
                return (
                  <span
                    key={t.text}
                    style={{
                      padding: "8px 14px",
                      borderRadius: 10,
                      border: `1.5px solid ${tp.border}`,
                      backgroundColor: tp.bgTint,
                      color: "#f8fafc",
                      fontSize: 18,
                      fontWeight: 700,
                    }}
                  >
                    {t.text}
                  </span>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (content.kind === "markdown-table") {
    return (
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "#0d1117",
          padding: "28px 30px",
          fontFamily: FONT_SANS,
          color: "#e6edf3",
        }}
      >
        <div
          style={{
            fontSize: 28,
            fontWeight: 800,
            paddingBottom: 14,
            borderBottom: "1px solid #21262d",
            marginBottom: 18,
          }}
        >
          {content.heading}
        </div>
        <div
          style={{
            border: "1px solid #30363d",
            borderRadius: 10,
            overflow: "visible",
          }}
        >
          {/* Table Header */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "155px 1fr 1.35fr",
              backgroundColor: "#161b22",
              borderBottom: "1px solid #30363d",
              fontWeight: 800,
              fontSize: 19,
            }}
          >
            {content.columns.map((c) => (
              <div
                key={c}
                style={{
                  padding: "14px 16px",
                  borderRight: "1px solid #21262d",
                }}
              >
                {c}
              </div>
            ))}
          </div>

          {/* Table Rows */}
          {content.rows.map((row, rIdx) => {
            const isHighlighted = rIdx === content.highlightRowIndex;
            return (
              <div
                key={rIdx}
                style={{
                  position: "relative",
                  display: "grid",
                  gridTemplateColumns: "155px 1fr 1.35fr",
                  borderTop: "1px solid #21262d",
                  backgroundColor: isHighlighted
                    ? palette.bgTint
                    : rIdx % 2 === 0
                      ? "#0d1117"
                      : "#10151e",
                  fontSize: 18,
                  lineHeight: 1.42,
                  zIndex: isHighlighted ? 2 : 1,
                }}
              >
                {row.map((cell, cIdx) => (
                  <div
                    key={cIdx}
                    style={{
                      padding: "16px 16px",
                      borderRight: "1px solid #21262d",
                      fontWeight: cIdx === 0 ? 700 : 500,
                      color: isHighlighted ? "#ffffff" : "#c9d1d9",
                    }}
                  >
                    {cell}
                  </div>
                ))}
                {isHighlighted && (
                  <div
                    style={{
                      position: "absolute",
                      inset: -2,
                      borderRadius: 12,
                      border: `4px solid ${palette.border}`,
                      boxShadow: `0 0 26px ${palette.glow}, inset 0 0 14px ${palette.glow}`,
                      opacity: rowHighlightOpacity,
                      transform: `scale(${interpolate(rowHighlightScale, [0, 1], [1.03, 1])})`,
                      pointerEvents: "none",
                    }}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (content.kind === "audio-report") {
    return (
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "#0c111b",
          padding: "28px 32px",
          fontFamily: FONT_SANS,
          color: "#e6edf3",
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}
      >
        <div style={{ fontSize: 28, fontWeight: 800 }}>{content.heading}</div>

        {/* Simulated Waveform Timeline */}
        <div
          style={{
            height: 110,
            borderRadius: 12,
            backgroundColor: "#141d2e",
            border: "1px solid rgba(122, 162, 247, 0.3)",
            padding: "14px 18px",
            display: "flex",
            alignItems: "center",
            gap: 5,
          }}
        >
          {Array.from({ length: 58 }).map((_, i) => {
            const h = 24 + ((Math.sin(i * 0.7) * 0.5 + 0.5) * 52 + (i % 4) * 5);
            return (
              <div
                key={i}
                style={{
                  flex: 1,
                  height: `${Math.min(95, h)}%`,
                  borderRadius: 3,
                  backgroundColor: i % 5 === 0 ? "#78cf8e" : "#7aa2f7",
                  opacity: 0.85,
                }}
              />
            );
          })}
        </div>

        {/* Metrics list */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {content.metrics.map((line, i) => (
            <div
              key={i}
              style={{
                fontSize: 19,
                lineHeight: 1.45,
                color: "#dbe4f3",
                fontFamily: FONT_SANS,
              }}
            >
              • {line}
            </div>
          ))}
        </div>

        {/* Verdict sub-box */}
        <div
          style={{
            marginTop: 4,
            padding: "16px 20px",
            borderRadius: 12,
            backgroundColor: "rgba(122, 162, 247, 0.1)",
            border: "1px solid rgba(122, 162, 247, 0.35)",
            display: "flex",
            flexDirection: "column",
            gap: 8,
          }}
        >
          {content.verdictLines.map((line, i) => (
            <div
              key={i}
              style={{
                fontSize: 18,
                color: "#c8d6f0",
                fontFamily: FONT_MONO,
              }}
            >
              {line}
            </div>
          ))}
        </div>
      </div>
    );
  }

  // accuracy-table
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        backgroundColor: "#0d1117",
        padding: "32px 32px",
        fontFamily: FONT_SANS,
        color: "#e6edf3",
        display: "flex",
        flexDirection: "column",
        gap: 20,
      }}
    >
      <div
        style={{
          fontSize: 30,
          fontWeight: 800,
          paddingBottom: 14,
          borderBottom: "1px solid #21262d",
        }}
      >
        {content.heading}
      </div>
      <div
        style={{
          border: "1px solid #30363d",
          borderRadius: 12,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: `1.5fr repeat(${content.columns.length - 1}, 1fr)`,
            backgroundColor: "#161b22",
            borderBottom: "1px solid #30363d",
            fontWeight: 800,
            fontSize: 19,
          }}
        >
          {content.columns.map((c, idx) => (
            <div
              key={c}
              style={{
                padding: "16px 14px",
                borderRight: "1px solid #21262d",
                color:
                  content.highlightColIndex === idx
                    ? palette.text
                    : "#e6edf3",
              }}
            >
              {c}
            </div>
          ))}
        </div>
        {content.rows.map((row, rIdx) => (
          <div
            key={rIdx}
            style={{
              display: "grid",
              gridTemplateColumns: `1.5fr repeat(${content.columns.length - 1}, 1fr)`,
              borderTop: "1px solid #21262d",
              fontSize: 20,
            }}
          >
            {row.map((cell, cIdx) => (
              <div
                key={cIdx}
                style={{
                  padding: "18px 14px",
                  borderRight: "1px solid #21262d",
                  fontWeight: cIdx > 0 ? 800 : 600,
                  backgroundColor:
                    content.highlightColIndex === cIdx
                      ? palette.bgTint
                      : "transparent",
                  color:
                    content.highlightColIndex === cIdx
                      ? "#ffffff"
                      : "#c9d1d9",
                }}
              >
                {cell}
              </div>
            ))}
          </div>
        ))}
      </div>
      {content.footnote && (
        <div style={{ fontSize: 18, color: "#8b949e", lineHeight: 1.5 }}>
          {content.footnote}
        </div>
      )}
    </div>
  );
};

export const ShowcaseZoomScene: React.FC<{ scene: ShowcaseZoomSceneConfig }> = ({
  scene,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const comparePop = spring({
    frame: Math.max(0, frame - 26),
    fps,
    config: { damping: 14, stiffness: 170 },
  });

  return (
    <AbsoluteFill
      style={{
        padding: `${LAYOUT.contentTop}px ${LAYOUT.paddingX}px 0`,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <SceneHeader
        stepNumber={scene.stepNumber}
        eyebrow={scene.eyebrow}
        title={scene.title}
        accent={scene.accent}
      />

      <MacWindow
        url={scene.windowUrl}
        accent={scene.accent}
        zoom={scene.zoom}
        highlightRect={scene.highlightRect}
      >
        <WindowMockupRenderer content={scene.content} accent={scene.accent} />
      </MacWindow>

      {/* Optional Footer: Badges | CountUp Stat | Compare Pill */}
      {scene.footer?.kind === "badges" && (
        <BadgeList items={scene.footer.items} defaultAccent={scene.accent} />
      )}

      {scene.footer?.kind === "countup" && (
        <CountUpStat
          from={scene.footer.from}
          to={scene.footer.to}
          decimals={scene.footer.decimals}
          suffix={scene.footer.suffix}
          label={scene.footer.label}
          icon={scene.footer.icon}
          accent={scene.footer.statAccent ?? scene.accent}
        />
      )}

      {scene.footer?.kind === "compare" && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            marginTop: 38,
            opacity: comparePop,
            transform: `translateY(${interpolate(comparePop, [0, 1], [18, 0])}px)`,
          }}
        >
          <div
            style={{
              padding: "16px 30px",
              borderRadius: 999,
              border: "2.5px solid #f27474",
              backgroundColor: "rgba(242, 116, 116, 0.12)",
              fontFamily: FONT_SANS,
              fontSize: 38,
              fontWeight: 900,
              color: "#f27474",
            }}
          >
            {scene.footer.leftValue}
          </div>
          <div
            style={{
              padding: "16px 32px",
              borderRadius: 999,
              border: `2.5px solid ${ACCENTS[scene.footer.accent ?? "green"].border}`,
              backgroundColor: ACCENTS[scene.footer.accent ?? "green"].bgTint,
              fontFamily: FONT_SANS,
              fontSize: 38,
              fontWeight: 900,
              color: ACCENTS[scene.footer.accent ?? "green"].text,
            }}
          >
            → {scene.footer.rightValue}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
