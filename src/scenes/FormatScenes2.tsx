/**
 * More short-form formats: text-message story, tier list, this-or-that, timeline,
 * "N stages of…", forum text story, bar chart, carousel, flash sale.
 * Same rules as FormatScenes.tsx: content stays above the caption band.
 */
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Icon } from "../components/Icons";
import { FONT_MONO, FONT_SANS } from "../theme/fonts";
import { ACCENTS, COLORS, LAYOUT, type AccentKey } from "../theme/tokens";
import type {
  BarChartSceneConfig,
  CarouselSceneConfig,
  ChatSceneConfig,
  ProductSaleSceneConfig,
  StageSceneConfig,
  TextStorySceneConfig,
  ThisOrThatSceneConfig,
  TierListSceneConfig,
  TimelineSceneConfig,
} from "../types/schema";
import { Pill, Stage, clamp, fitSize, sceneFrames, useIn } from "./FormatScenes";

/** Evenly spread `n` reveal moments between `from` and `to` (frames). */
const spread = (n: number, from: number, to: number) =>
  Array.from({ length: n }, (_, i) => Math.round(from + (n <= 1 ? 0 : (i * (to - from)) / (n - 1))));

// ---------------------------------------------------------------------------

export const ChatScene: React.FC<{ scene: ChatSceneConfig }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const palette = ACCENTS[scene.accent];
  const total = sceneFrames(scene.durationSec, fps);
  const times = spread(scene.messages.length, 14, Math.max(20, total * 0.86));
  const panelIn = useIn(0);
  const nextIdx = times.findIndex((t) => t > frame);
  const typing = nextIdx >= 0 && scene.messages[nextIdx].from === "them" && frame >= times[nextIdx] - 16;
  const dot = (i: number) => 0.35 + 0.65 * Math.abs(Math.sin((frame + i * 6) * 0.22));

  return (
    <AbsoluteFill style={{ padding: `170px ${LAYOUT.paddingX}px 420px`, fontFamily: FONT_SANS, color: COLORS.textPrimary }}>
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          borderRadius: 44,
          overflow: "hidden",
          backgroundColor: "rgba(10,13,22,0.92)",
          border: "2px solid rgba(255,255,255,0.12)",
          boxShadow: "0 30px 80px rgba(0,0,0,0.55)",
          opacity: panelIn,
          transform: `translateY(${interpolate(panelIn, [0, 1], [60, 0])}px)`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22, padding: "26px 32px", backgroundColor: "rgba(255,255,255,0.06)", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
          <div style={{ width: 78, height: 78, borderRadius: 39, backgroundColor: palette.solid, color: COLORS.textDark, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 38, fontWeight: 900 }}>
            {scene.contactName.trim().charAt(0).toUpperCase()}
          </div>
          <div>
            <div style={{ fontSize: 40, fontWeight: 800 }}>{scene.contactName}</div>
            <div style={{ fontSize: 26, color: typing ? palette.text : COLORS.textMuted }}>{typing ? "đang soạn tin…" : scene.contactStatus ?? "Đang hoạt động"}</div>
          </div>
        </div>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: 18, padding: "24px 28px", overflow: "hidden" }}>
          {scene.messages.map((m, i) => {
            if (frame < times[i]) return null;
            const p = spring({ frame: frame - times[i], fps, config: { damping: 14, stiffness: 190 } });
            const me = m.from === "me";
            return (
              <div
                key={i}
                style={{
                  alignSelf: me ? "flex-end" : "flex-start",
                  maxWidth: "80%",
                  padding: "20px 28px",
                  borderRadius: 34,
                  borderBottomRightRadius: me ? 10 : 34,
                  borderBottomLeftRadius: me ? 34 : 10,
                  backgroundColor: me ? palette.solid : "#2a3042",
                  color: me ? COLORS.textDark : COLORS.textPrimary,
                  fontSize: 40,
                  fontWeight: 600,
                  lineHeight: 1.3,
                  flexShrink: 0,
                  opacity: p,
                  transform: `scale(${interpolate(p, [0, 1], [0.6, 1])})`,
                  transformOrigin: me ? "right bottom" : "left bottom",
                }}
              >
                {m.text}
              </div>
            );
          })}
          {typing && (
            <div style={{ alignSelf: "flex-start", display: "flex", gap: 10, padding: "24px 30px", borderRadius: 34, backgroundColor: "#2a3042", flexShrink: 0 }}>
              {[0, 1, 2].map((i) => (
                <div key={i} style={{ width: 18, height: 18, borderRadius: 9, backgroundColor: "#fff", opacity: dot(i) }} />
              ))}
            </div>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------

const TIER_COLORS = ["#ff7f7f", "#ffbf7f", "#ffdf7f", "#bfff7f", "#7fbfff", "#bf7fff"];

export const TierListScene: React.FC<{ scene: TierListSceneConfig }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const total = sceneFrames(scene.durationSec, fps);
  const tiers = scene.tiers?.length ? scene.tiers : ["S", "A", "B", "C", "D"];
  const longTiers = tiers.some((t) => t.length > 3); // category buckets instead of S/A/B
  const times = spread(scene.items.length, 18, Math.max(24, total * 0.86));
  const titleIn = useIn(0);
  const latest = times.reduce((acc, t, i) => (frame >= t ? i : acc), -1);

  return (
    <Stage>
      <div style={{ fontSize: fitSize([scene.title], 76, 54), fontWeight: 900, textAlign: "center", letterSpacing: "-0.02em", marginBottom: 20, opacity: titleIn }}>{scene.title}</div>
      <div style={{ height: 70, textAlign: "center", fontSize: 40, fontWeight: 800, color: COLORS.textSecondary, marginBottom: 14 }}>
        {latest >= 0 && frame - times[latest] < 26 ? `→ ${scene.items[latest].label}` : ""}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {tiers.map((tier, ti) => {
          const rowIn = spring({ frame: Math.max(0, frame - (4 + ti * 3)), fps, config: { damping: 16, stiffness: 170 } });
          return (
            <div key={tier} style={{ display: "flex", minHeight: 132, borderRadius: 18, overflow: "hidden", backgroundColor: "rgba(255,255,255,0.06)", opacity: rowIn, transform: `translateX(${interpolate(rowIn, [0, 1], [-60, 0])}px)` }}>
              <div style={{ width: longTiers ? 230 : 132, flexShrink: 0, backgroundColor: TIER_COLORS[ti % TIER_COLORS.length], color: COLORS.textDark, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", padding: longTiers ? "10px 12px" : 0, lineHeight: 1.1, fontSize: longTiers ? 32 : 64, fontWeight: 900 }}>{tier}</div>
              <div style={{ flex: 1, display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12, padding: "14px 16px" }}>
                {scene.items.map((it, i) => {
                  if (it.tier !== tier || frame < times[i]) return null;
                  const p = spring({ frame: frame - times[i], fps, config: { damping: 10, stiffness: 200 } });
                  return (
                    <div
                      key={i}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                        padding: "14px 20px",
                        borderRadius: 14,
                        backgroundColor: i === latest ? "#ffffff" : "rgba(255,255,255,0.14)",
                        color: i === latest ? COLORS.textDark : COLORS.textPrimary,
                        fontSize: 34,
                        fontWeight: 800,
                        transform: `translateY(${interpolate(p, [0, 1], [-80, 0])}px) scale(${interpolate(p, [0, 1], [1.4, 1])})`,
                        opacity: Math.min(1, p * 2),
                      }}
                    >
                      {it.icon && <Icon name={it.icon} size={40} />}
                      {it.label}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </Stage>
  );
};

// ---------------------------------------------------------------------------

export const ThisOrThatScene: React.FC<{ scene: ThisOrThatSceneConfig }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const total = sceneFrames(scene.durationSec, fps);
  const hasPoll = scene.left.pct != null && scene.right.pct != null;
  const revealAt = Math.min(total - fps, Math.round((scene.revealAtSec ?? scene.durationSec * 0.55) * fps));
  const rp = hasPoll ? interpolate(frame, [revealAt, revealAt + 30], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) }) : 0;
  const qIn = useIn(0);
  const orIn = useIn(16, { damping: 9, stiffness: 170 });
  const winner = hasPoll ? (scene.left.pct! >= scene.right.pct! ? "left" : "right") : null;

  const card = (side: "left" | "right", accent: AccentKey) => {
    const opt = scene[side];
    const palette = ACCENTS[accent];
    const p = spring({ frame: Math.max(0, frame - (side === "left" ? 6 : 12)), fps, config: { damping: 13, stiffness: 150 } });
    // before the reveal the two cards "breathe" in turn, inviting a choice
    const breathe = frame < revealAt ? 1 + 0.03 * Math.sin(frame * 0.16 + (side === "left" ? 0 : Math.PI)) : 1;
    const lost = winner && winner !== side ? interpolate(rp, [0, 1], [1, 0.55]) : 1;
    const pct = (opt.pct ?? 0) * rp;
    return (
      <div
        style={{
          position: "relative",
          flex: 1,
          height: 700,
          borderRadius: 36,
          overflow: "hidden",
          border: `4px solid ${palette.border}`,
          backgroundColor: palette.bgTint,
          boxShadow: winner === side && rp > 0.5 ? `0 0 60px ${palette.glow}` : "0 20px 50px rgba(0,0,0,0.45)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 30,
          padding: 24,
          opacity: p * lost,
          transform: `translateY(${interpolate(p, [0, 1], [80, 0])}px) scale(${breathe})`,
        }}
      >
        {hasPoll && <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: `${pct}%`, backgroundColor: palette.solid, opacity: 0.32 }} />}
        {opt.icon && <Icon name={opt.icon} size={190} />}
        <div style={{ position: "relative", fontSize: opt.label.length > 14 ? 46 : 58, fontWeight: 900, textAlign: "center", lineHeight: 1.15 }}>{opt.label}</div>
        {hasPoll && rp > 0 && (
          <div style={{ position: "relative", fontSize: 96, fontWeight: 900, color: palette.text, fontVariantNumeric: "tabular-nums" }}>{Math.round(pct)}%</div>
        )}
      </div>
    );
  };

  return (
    <Stage>
      <div style={{ fontSize: fitSize([scene.question], 74, 54), fontWeight: 900, textAlign: "center", lineHeight: 1.15, letterSpacing: "-0.02em", marginBottom: 44, opacity: qIn }}>{scene.question}</div>
      <div style={{ position: "relative", display: "flex", gap: 28 }}>
        {card("left", "blue")}
        {card("right", "red")}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            width: 130,
            height: 130,
            marginLeft: -65,
            marginTop: -65,
            borderRadius: 65,
            backgroundColor: "#fff",
            color: COLORS.textDark,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 44,
            fontWeight: 900,
            boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
            transform: `scale(${orIn})`,
          }}
        >
          HAY
        </div>
      </div>
      {scene.footnote && <div style={{ marginTop: 24, textAlign: "center", fontSize: 28, color: COLORS.textMuted, opacity: rp || qIn }}>{scene.footnote}</div>}
    </Stage>
  );
};

// ---------------------------------------------------------------------------

export const TimelineScene: React.FC<{ scene: TimelineSceneConfig }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const palette = ACCENTS[scene.accent];
  const total = sceneFrames(scene.durationSec, fps);
  const times = spread(scene.events.length, 12, Math.max(18, total * 0.8));
  const lineP = interpolate(frame, [8, Math.max(20, total * 0.85)], [0, 1], clamp);
  const titleIn = useIn(0);
  const latest = times.reduce((acc, t, i) => (frame >= t ? i : acc), -1);

  return (
    <Stage>
      {scene.title && <div style={{ fontSize: fitSize([scene.title], 74, 52), fontWeight: 900, letterSpacing: "-0.02em", marginBottom: 40, opacity: titleIn }}>{scene.title}</div>}
      <div style={{ position: "relative", paddingLeft: 90 }}>
        <div style={{ position: "absolute", left: 30, top: 10, bottom: 10, width: 6, borderRadius: 3, backgroundColor: "rgba(255,255,255,0.12)" }} />
        <div style={{ position: "absolute", left: 30, top: 10, width: 6, borderRadius: 3, height: `calc(${lineP * 100}% - 20px)`, backgroundColor: palette.solid, boxShadow: `0 0 20px ${palette.glow}` }} />
        <div style={{ display: "flex", flexDirection: "column", gap: 34 }}>
          {scene.events.map((ev, i) => {
            const p = spring({ frame: Math.max(0, frame - times[i]), fps, config: { damping: 14, stiffness: 160 } });
            const focus = i === latest ? 1 : 0.5;
            return (
              <div key={i} style={{ position: "relative", opacity: frame < times[i] ? 0 : p * focus, transform: `translateX(${interpolate(p, [0, 1], [50, 0])}px)` }}>
                <div style={{ position: "absolute", left: -78, top: 12, width: 42, height: 42, borderRadius: 21, backgroundColor: palette.solid, border: "6px solid #0b0f1a", boxShadow: `0 0 24px ${palette.glow}` }} />
                <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                  <div style={{ fontSize: 58, fontWeight: 900, color: palette.text, letterSpacing: "-0.02em" }}>{ev.year}</div>
                  {ev.icon && <Icon name={ev.icon} size={56} />}
                </div>
                <div style={{ fontSize: 44, fontWeight: 800, lineHeight: 1.2 }}>{ev.title}</div>
                {ev.text && <div style={{ fontSize: 32, fontWeight: 600, color: COLORS.textSecondary, marginTop: 6, lineHeight: 1.35 }}>{ev.text}</div>}
              </div>
            );
          })}
        </div>
      </div>
    </Stage>
  );
};

// ---------------------------------------------------------------------------

export const StageScene: React.FC<{ scene: StageSceneConfig }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const level = Math.max(0, Math.min(100, scene.level ?? (scene.index / Math.max(1, scene.total)) * 100));
  const color = level < 40 ? ACCENTS.green.solid : level < 75 ? ACCENTS.amber.solid : ACCENTS.red.solid;
  const titleIn = useIn(8);
  const capIn = useIn(18);
  const numIn = useIn(0, { damping: 10, stiffness: 140 });
  const fill = interpolate(frame, [10, 40], [Math.max(0, level - 100 / Math.max(1, scene.total)), level], { ...clamp, easing: Easing.out(Easing.cubic) });
  // the higher the level, the harder things shake
  const shake = (level / 100) ** 2 * 10;
  const jx = Math.sin(frame * 1.7) * shake;
  const jr = Math.sin(frame * 1.3) * shake * 0.6;
  const segments = 10;

  return (
    <Stage>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 30 }}>
        <div style={{ fontSize: 34, fontWeight: 800, letterSpacing: "0.06em", textTransform: "uppercase", color: COLORS.textSecondary }}>{scene.listTitle ?? ""}</div>
        <Pill text={`Giai đoạn ${scene.index}/${scene.total}`} accent={scene.accent} />
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 30, marginBottom: 30 }}>
        <div style={{ fontSize: 260, fontWeight: 900, lineHeight: 0.9, color, transform: `scale(${interpolate(numIn, [0, 1], [1.6, 1])})`, opacity: numIn, textShadow: `0 0 60px ${color}88` }}>{scene.index}</div>
        {scene.icon && (
          <div style={{ transform: `translateX(${jx}px) rotate(${jr}deg) scale(${numIn})` }}>
            <Icon name={scene.icon} size={200} />
          </div>
        )}
      </div>
      <div style={{ fontSize: fitSize([scene.title], 84, 58), fontWeight: 900, lineHeight: 1.12, letterSpacing: "-0.02em", opacity: titleIn, transform: `translateX(${jx * 0.5}px)` }}>{scene.title}</div>
      {scene.caption && <div style={{ marginTop: 18, fontSize: 40, fontWeight: 600, lineHeight: 1.4, color: COLORS.textSecondary, opacity: capIn }}>{scene.caption}</div>}
      <div style={{ marginTop: 50 }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, fontWeight: 800, color: COLORS.textMuted, marginBottom: 12 }}>
          <span>BÌNH TĨNH</span>
          <span>HỖN LOẠN</span>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {Array.from({ length: segments }, (_, i) => {
            const on = (i + 1) * (100 / segments) <= fill + 0.01;
            return <div key={i} style={{ flex: 1, height: 44, borderRadius: 8, backgroundColor: on ? color : "rgba(255,255,255,0.1)", boxShadow: on ? `0 0 16px ${color}66` : "none" }} />;
          })}
        </div>
      </div>
    </Stage>
  );
};

// ---------------------------------------------------------------------------

export const TextStoryScene: React.FC<{ scene: TextStorySceneConfig }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const palette = ACCENTS[scene.accent];
  const total = sceneFrames(scene.durationSec, fps);
  const cardIn = useIn(0);
  const words = scene.body.split(/(\s+)/);
  const wordCount = words.filter((w) => w.trim()).length;
  const progress = interpolate(frame, [12, Math.max(20, total * 0.92)], [0, 1], clamp);

  // Estimate wrapped height (no DOM measuring in render): ~0.5em per char at 40px on an 860px column.
  const fontSize = 40;
  const lineH = fontSize * 1.45;
  const lines = scene.body.split("\n").reduce((n, para) => n + Math.max(1, Math.ceil(para.length / (860 / (fontSize * 0.5)))), 0);
  const viewH = 760;
  const overflow = Math.max(0, lines * lineH - viewH);
  const shown = viewH / Math.max(viewH, lines * lineH);
  const scroll = overflow * interpolate(progress, [shown * 0.85, 1], [0, 1], clamp);
  let seen = 0;

  return (
    <Stage>
      <div
        style={{
          borderRadius: 32,
          backgroundColor: "#f6f7f9",
          color: "#1a1a1b",
          padding: "34px 40px 30px",
          boxShadow: "0 30px 80px rgba(0,0,0,0.5)",
          opacity: cardIn,
          transform: `translateY(${interpolate(cardIn, [0, 1], [60, 0])}px)`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 20 }}>
          <div style={{ width: 64, height: 64, borderRadius: 32, backgroundColor: palette.solid, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, fontWeight: 900 }}>
            {(scene.author ?? "?").trim().charAt(0).toUpperCase()}
          </div>
          <div>
            <div style={{ fontSize: 30, fontWeight: 800 }}>{scene.community ?? "Câu chuyện"}</div>
            <div style={{ fontSize: 24, color: "#6b7280" }}>{scene.author ?? "Ẩn danh"}</div>
          </div>
        </div>
        <div style={{ fontSize: fitSize([scene.title], 56, 44), fontWeight: 900, lineHeight: 1.2, marginBottom: 18 }}>{scene.title}</div>
        <div style={{ position: "relative", height: Math.min(viewH, lines * lineH), overflow: "hidden" }}>
          <div style={{ transform: `translateY(${-scroll}px)`, fontSize, lineHeight: 1.45, fontWeight: 500, whiteSpace: "pre-wrap" }}>
            {words.map((w, i) => {
              if (!w.trim()) return <span key={i}>{w}</span>;
              const at = seen++ / Math.max(1, wordCount);
              return (
                <span key={i} style={{ opacity: progress >= at ? 1 : 0.18 }}>
                  {w}
                </span>
              );
            })}
          </div>
          {overflow > 0 && <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 80, background: "linear-gradient(transparent, #f6f7f9)" }} />}
        </div>
      </div>
    </Stage>
  );
};

// ---------------------------------------------------------------------------

export const BarChartScene: React.FC<{ scene: BarChartSceneConfig }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const max = Math.max(1e-9, ...scene.bars.map((b) => b.value));
  const titleIn = useIn(0);
  const decimals = scene.decimals ?? 0;

  return (
    <Stage>
      <div style={{ fontSize: fitSize([scene.title], 72, 52), fontWeight: 900, letterSpacing: "-0.02em", lineHeight: 1.15, marginBottom: 46, opacity: titleIn }}>{scene.title}</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 30 }}>
        {scene.bars.map((b, i) => {
          const start = 12 + i * 12;
          const p = interpolate(frame, [start, start + 32], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
          const hi = scene.highlightIndex === i;
          const palette = ACCENTS[b.accent ?? (hi ? scene.accent : scene.accent)];
          const dim = scene.highlightIndex != null && !hi;
          const value = (b.value * p).toLocaleString("vi-VN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
          return (
            <div key={i} style={{ opacity: interpolate(frame, [start - 6, start + 4], [0, 1], clamp) }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 38, fontWeight: 800, marginBottom: 10, color: dim ? COLORS.textSecondary : COLORS.textPrimary }}>
                <span>{b.label}</span>
                <span style={{ color: palette.text, fontVariantNumeric: "tabular-nums" }}>
                  {value}
                  {scene.unit ?? ""}
                </span>
              </div>
              <div style={{ height: 58, borderRadius: 14, backgroundColor: "rgba(255,255,255,0.08)", overflow: "hidden" }}>
                <div
                  style={{
                    width: `${(b.value / max) * 100 * p}%`,
                    height: "100%",
                    borderRadius: 14,
                    backgroundColor: palette.solid,
                    opacity: dim ? 0.45 : 1,
                    boxShadow: hi ? `0 0 30px ${palette.glow}` : "none",
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
      {scene.footnote && <div style={{ marginTop: 34, fontSize: 28, color: COLORS.textMuted }}>{scene.footnote}</div>}
    </Stage>
  );
};

// ---------------------------------------------------------------------------

const Keycaps: React.FC<{ keys: string; accent: AccentKey }> = ({ keys, accent }) => (
  <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 14 }}>
    {keys.split("+").map((k, i, all) => (
      <React.Fragment key={i}>
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 56,
            fontWeight: 700,
            padding: "16px 30px",
            borderRadius: 16,
            backgroundColor: "#e9ecf3",
            color: COLORS.textDark,
            boxShadow: `0 8px 0 ${ACCENTS[accent].solid}`,
          }}
        >
          {k.trim()}
        </div>
        {i < all.length - 1 && <div style={{ fontSize: 44, fontWeight: 900, color: COLORS.textMuted }}>+</div>}
      </React.Fragment>
    ))}
  </div>
);

export const CarouselScene: React.FC<{ scene: CarouselSceneConfig }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const palette = ACCENTS[scene.accent];
  const total = sceneFrames(scene.durationSec, fps);
  const n = scene.slides.length;
  const per = total / Math.max(1, n);
  // position = slide index, eased over the last 12 frames of each slide
  let pos = 0;
  for (let i = 1; i < n; i++) pos += interpolate(frame, [i * per - 12, i * per], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const current = Math.round(pos);
  const cardW = 880;
  const gap = 40;
  const headIn = useIn(0);

  return (
    <AbsoluteFill style={{ padding: "200px 0 440px", display: "flex", flexDirection: "column", justifyContent: "center", fontFamily: FONT_SANS, color: COLORS.textPrimary }}>
      {scene.eyebrow && <div style={{ padding: `0 ${LAYOUT.paddingX}px`, fontSize: 36, fontWeight: 800, letterSpacing: "0.06em", textTransform: "uppercase", color: palette.text, marginBottom: 30, opacity: headIn }}>{scene.eyebrow}</div>}
      <div style={{ position: "relative", height: 760, overflow: "visible" }}>
        <div style={{ position: "absolute", top: 0, left: (1080 - cardW) / 2, display: "flex", gap, transform: `translateX(${-pos * (cardW + gap)}px)` }}>
          {scene.slides.map((sl, i) => {
            const focus = 1 - Math.min(1, Math.abs(i - pos));
            return (
              <div
                key={i}
                style={{
                  width: cardW,
                  height: 760,
                  flexShrink: 0,
                  borderRadius: 40,
                  padding: "56px 56px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 28,
                  backgroundColor: "rgba(16,20,34,0.94)",
                  border: `3px solid ${focus > 0.5 ? palette.border : "rgba(255,255,255,0.12)"}`,
                  boxShadow: `0 30px 70px rgba(0,0,0,0.5), 0 0 40px ${focus > 0.5 ? palette.radialBg : "transparent"}`,
                  opacity: 0.35 + 0.65 * focus,
                  transform: `scale(${0.92 + 0.08 * focus})`,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ fontSize: 110, fontWeight: 900, lineHeight: 1, color: "transparent", WebkitTextStroke: `3px ${palette.solid}` }}>{String(i + 1).padStart(2, "0")}</div>
                  {sl.icon && <Icon name={sl.icon} size={130} />}
                </div>
                <div style={{ fontSize: fitSize([sl.title], 78, 54), fontWeight: 900, lineHeight: 1.15, letterSpacing: "-0.02em" }}>{sl.title}</div>
                {sl.keys && <Keycaps keys={sl.keys} accent={scene.accent} />}
                {sl.text && <div style={{ fontSize: 46, fontWeight: 600, lineHeight: 1.4, color: COLORS.textSecondary }}>{sl.text}</div>}
              </div>
            );
          })}
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 14, marginTop: 34 }}>
        {scene.slides.map((_, i) => (
          <div key={i} style={{ width: i === current ? 44 : 16, height: 16, borderRadius: 8, backgroundColor: i === current ? palette.solid : "rgba(255,255,255,0.25)" }} />
        ))}
        {current < n - 1 && <div style={{ marginLeft: 20, fontSize: 30, fontWeight: 800, color: COLORS.textMuted, transform: `translateX(${Math.sin(frame * 0.2) * 8}px)` }}>Vuốt →</div>}
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------

const parseHms = (s?: string) => {
  if (!s) return 0;
  return s.split(":").map(Number).reduce((acc, v) => acc * 60 + (Number.isFinite(v) ? v : 0), 0);
};
const fmtHms = (sec: number) => [Math.floor(sec / 3600), Math.floor((sec % 3600) / 60), sec % 60].map((v) => String(v).padStart(2, "0"));

export const ProductSaleScene: React.FC<{ scene: ProductSaleSceneConfig }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const palette = ACCENTS[scene.accent];
  const red = ACCENTS.red;
  const visIn = useIn(4, { damping: 12, stiffness: 120 });
  const nameIn = useIn(14);
  const priceIn = useIn(26, { damping: 9, stiffness: 200 });
  const featIn = useIn(36);
  const bob = Math.sin(frame * 0.08) * 12;
  const flash = 0.75 + 0.25 * Math.abs(Math.sin(frame * 0.25));
  const left = Math.max(0, parseHms(scene.countdown) - Math.floor(frame / fps));

  return (
    <Stage>
      {scene.badge && (
        <div style={{ alignSelf: "center", marginBottom: 26, opacity: flash }}>
          <Pill text={scene.badge} accent="red" />
        </div>
      )}
      <div style={{ position: "relative", alignSelf: "center", width: 560, height: 560, marginBottom: 34, transform: `translateY(${bob}px) scale(${visIn})` }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: 60, overflow: "hidden", background: `radial-gradient(circle at 40% 35%, ${palette.solid}66, rgba(255,255,255,0.04) 70%)`, border: "2px solid rgba(255,255,255,0.14)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          {scene.image ? <Img src={scene.image} style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : <Icon name={scene.icon ?? "star"} size={320} />}
        </div>
        {scene.discount && (
          <div
            style={{
              position: "absolute",
              right: -40,
              top: -40,
              width: 200,
              height: 200,
              borderRadius: 100,
              backgroundColor: red.solid,
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 64,
              fontWeight: 900,
              boxShadow: `0 0 40px ${red.glow}`,
              transform: `rotate(${12 + Math.sin(frame * 0.1) * 6}deg) scale(${priceIn})`,
            }}
          >
            {scene.discount}
          </div>
        )}
      </div>
      <div style={{ textAlign: "center", fontSize: fitSize([scene.name], 66, 48), fontWeight: 900, lineHeight: 1.15, opacity: nameIn }}>{scene.name}</div>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "center", gap: 26, marginTop: 14 }}>
        {scene.oldPrice && <div style={{ fontSize: 44, fontWeight: 700, color: COLORS.textMuted, textDecoration: "line-through", opacity: nameIn }}>{scene.oldPrice}</div>}
        <div style={{ fontSize: 104, fontWeight: 900, color: ACCENTS.amber.solid, textShadow: `0 0 50px ${ACCENTS.amber.glow}`, transform: `scale(${priceIn})` }}>{scene.price}</div>
      </div>
      {scene.features?.length ? (
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 12, marginTop: 18, opacity: featIn }}>
          {scene.features.map((f, i) => (
            <div key={i} style={{ padding: "10px 22px", borderRadius: 999, backgroundColor: "rgba(255,255,255,0.1)", fontSize: 30, fontWeight: 700 }}>
              ✓ {f}
            </div>
          ))}
        </div>
      ) : null}
      {scene.countdown && (
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 14, marginTop: 30, opacity: featIn }}>
          <div style={{ fontSize: 32, fontWeight: 800, color: COLORS.textSecondary, marginRight: 8 }}>Kết thúc sau</div>
          {fmtHms(left).map((v, i) => (
            <React.Fragment key={i}>
              <div style={{ fontFamily: FONT_MONO, fontSize: 54, fontWeight: 700, padding: "6px 16px", borderRadius: 12, backgroundColor: red.solid, color: "#fff" }}>{v}</div>
              {i < 2 && <div style={{ fontSize: 48, fontWeight: 900 }}>:</div>}
            </React.Fragment>
          ))}
        </div>
      )}
      {scene.cta && (
        <div
          style={{
            alignSelf: "center",
            marginTop: 30,
            padding: "22px 60px",
            borderRadius: 999,
            backgroundColor: palette.solid,
            color: COLORS.textDark,
            fontSize: 44,
            fontWeight: 900,
            transform: `scale(${1 + Math.sin(frame * 0.18) * 0.04})`,
            opacity: featIn,
          }}
        >
          {scene.cta}
        </div>
      )}
    </Stage>
  );
};
