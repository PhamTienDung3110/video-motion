/**
 * Scenes for the short-form formats that do well on Facebook / Instagram Reels:
 * text hook, Top-N listicle, quote card, myth-vs-fact, quiz, big stat, checklist.
 * Content stays above y≈1400 so the karaoke captions never cover it.
 */
import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Icon } from "../components/Icons";
import { FONT_SANS } from "../theme/fonts";
import { ACCENTS, COLORS, LAYOUT, type AccentKey } from "../theme/tokens";
import type {
  BigStatSceneConfig,
  ChecklistSceneConfig,
  ListItemSceneConfig,
  QuizSceneConfig,
  QuoteSceneConfig,
  SplitCompareSceneConfig,
  TitleHookSceneConfig,
} from "../types/schema";

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Spring 0→1 that starts `delay` frames into the scene. */
export function useIn(delay: number, config = { damping: 15, stiffness: 150 }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: Math.max(0, frame - delay), fps, config });
}

export const Stage: React.FC<{ children: React.ReactNode; justify?: "center" | "flex-start" }> = ({ children, justify = "center" }) => (
  <AbsoluteFill
    style={{
      padding: `200px ${LAYOUT.paddingX}px 440px`,
      display: "flex",
      flexDirection: "column",
      justifyContent: justify,
      fontFamily: FONT_SANS,
      color: COLORS.textPrimary,
    }}
  >
    {children}
  </AbsoluteFill>
);

export const Pill: React.FC<{ text: string; accent: AccentKey; delay?: number; solid?: boolean }> = ({ text, accent, delay = 0, solid = true }) => {
  const p = useIn(delay, { damping: 12, stiffness: 180 });
  const palette = ACCENTS[accent];
  return (
    <div
      style={{
        alignSelf: "flex-start",
        padding: "14px 30px",
        borderRadius: 999,
        fontSize: 34,
        fontWeight: 900,
        letterSpacing: "0.06em",
        textTransform: "uppercase",
        backgroundColor: solid ? palette.solid : palette.bgTint,
        color: solid ? COLORS.textDark : palette.text,
        border: solid ? "none" : `3px solid ${palette.border}`,
        transform: `scale(${interpolate(p, [0, 1], [0.6, 1])})`,
        opacity: p,
      }}
    >
      {text}
    </div>
  );
};

/** Font size that keeps the longest line on one row of the 960px stage. */
export const fitSize = (lines: string[], max: number, min: number) => {
  const longest = Math.max(1, ...lines.map((l) => l.length));
  return Math.round(Math.max(min, Math.min(max, 920 / (longest * 0.58))));
};

/** Split a line into plain / highlighted runs; phrases match whole words, case-insensitive. */
function markSegments(line: string, phrases: string[]): Array<{ text: string; hit: boolean }> {
  const lower = line.toLowerCase();
  const isWordChar = (c: string | undefined) => !!c && /[\p{L}\p{N}]/u.test(c);
  const ranges: Array<[number, number]> = [];
  for (const raw of phrases) {
    const p = raw.toLowerCase().trim();
    if (!p) continue;
    for (let i = lower.indexOf(p); i >= 0; i = lower.indexOf(p, i + p.length)) {
      const end = i + p.length;
      if (isWordChar(lower[i - 1]) && isWordChar(p[0])) continue;
      if (isWordChar(lower[end]) && isWordChar(p[p.length - 1])) continue;
      ranges.push([i, end]);
    }
  }
  ranges.sort((a, b) => a[0] - b[0]);
  const out: Array<{ text: string; hit: boolean }> = [];
  let pos = 0;
  for (const [a, b] of ranges) {
    if (a < pos) continue; // overlapping phrase: first one wins
    if (a > pos) out.push({ text: line.slice(pos, a), hit: false });
    out.push({ text: line.slice(a, b), hit: true });
    pos = b;
  }
  if (pos < line.length) out.push({ text: line.slice(pos), hit: false });
  return out;
}

export const sceneFrames = (durationSec: number, fps: number) => Math.max(1, Math.round(durationSec * fps));

// ---------------------------------------------------------------------------

export const TitleHookScene: React.FC<{ scene: TitleHookSceneConfig }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const palette = ACCENTS[scene.accent];
  const size = fitSize(scene.lines, 128, 70);
  const iconIn = useIn(0, { damping: 9, stiffness: 140 });
  const bob = Math.sin(frame * 0.09) * 10;

  return (
    <Stage>
      {scene.icon && (
        <div style={{ alignSelf: "center", marginBottom: 40, transform: `translateY(${bob}px) scale(${iconIn}) rotate(${interpolate(iconIn, [0, 1], [-25, 0])}deg)` }}>
          <Icon name={scene.icon} size={200} />
        </div>
      )}
      {scene.kicker && (
        <div style={{ alignSelf: "center", marginBottom: 36 }}>
          <Pill text={scene.kicker} accent={scene.accent} delay={4} />
        </div>
      )}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 6 }}>
        {scene.lines.map((line, li) => {
          const p = spring({ frame: Math.max(0, frame - (10 + li * 9)), fps, config: { damping: 13, stiffness: 160 } });
          return (
            <div
              key={li}
              style={{
                fontSize: size,
                fontWeight: 900,
                lineHeight: 1.12,
                letterSpacing: "-0.03em",
                opacity: p,
                transform: `translateY(${interpolate(p, [0, 1], [60, 0])}px)`,
              }}
            >
              {markSegments(line, scene.highlight ?? []).map((seg, si) => {
                if (!seg.hit) return <span key={si}>{seg.text}</span>;
                const wipe = interpolate(frame, [22 + li * 9, 34 + li * 9], [0, 100], clamp);
                return (
                  <span
                    key={si}
                    style={{
                      color: wipe < 50 ? COLORS.textPrimary : COLORS.textDark,
                      padding: "0 14px",
                      borderRadius: 14,
                      WebkitBoxDecorationBreak: "clone",
                      boxDecorationBreak: "clone",
                      background: `linear-gradient(90deg, ${palette.solid} ${wipe}%, transparent ${wipe}%)`,
                    }}
                  >
                    {seg.text}
                  </span>
                );
              })}
            </div>
          );
        })}
      </div>
    </Stage>
  );
};

// ---------------------------------------------------------------------------

export const ListItemScene: React.FC<{ scene: ListItemSceneConfig }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const palette = ACCENTS[scene.accent];
  const numIn = useIn(0, { damping: 10, stiffness: 120 });
  const titleIn = useIn(12);
  const bodyIn = useIn(22);
  const total = scene.total ?? 0;

  return (
    <Stage>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
        <div style={{ fontSize: 34, fontWeight: 800, letterSpacing: "0.06em", textTransform: "uppercase", color: COLORS.textSecondary }}>
          {scene.listTitle ?? ""}
        </div>
        {total > 1 && (
          <div style={{ display: "flex", gap: 10 }}>
            {Array.from({ length: total }, (_, i) => (
              <div
                key={i}
                style={{
                  width: i + 1 === scene.number ? 46 : 18,
                  height: 18,
                  borderRadius: 9,
                  backgroundColor: i + 1 === scene.number ? palette.solid : "rgba(255,255,255,0.22)",
                }}
              />
            ))}
          </div>
        )}
      </div>

      <div style={{ display: "flex", alignItems: "flex-end", gap: 28 }}>
        <div
          style={{
            fontSize: 360,
            fontWeight: 900,
            lineHeight: 0.9,
            letterSpacing: "-0.06em",
            color: palette.solid,
            textShadow: `0 0 60px ${palette.glow}`,
            transform: `scale(${interpolate(numIn, [0, 1], [1.8, 1])}) rotate(${interpolate(numIn, [0, 1], [-12, 0])}deg)`,
            transformOrigin: "left bottom",
            opacity: numIn,
          }}
        >
          <span style={{ fontSize: 160, verticalAlign: "top", opacity: 0.7 }}>#</span>
          {scene.number}
        </div>
        {scene.icon && (
          <div style={{ marginBottom: 40, transform: `scale(${titleIn}) translateY(${Math.sin(frame * 0.1) * 6}px)` }}>
            <Icon name={scene.icon} size={150} />
          </div>
        )}
      </div>

      <div
        style={{
          marginTop: 30,
          fontSize: fitSize([scene.title], 84, 60),
          fontWeight: 900,
          lineHeight: 1.12,
          letterSpacing: "-0.02em",
          opacity: titleIn,
          transform: `translateX(${interpolate(titleIn, [0, 1], [-50, 0])}px)`,
        }}
      >
        {scene.title}
      </div>
      {scene.body && (
        <div
          style={{
            marginTop: 24,
            paddingLeft: 26,
            borderLeft: `8px solid ${palette.solid}`,
            fontSize: 42,
            fontWeight: 600,
            lineHeight: 1.4,
            color: COLORS.textSecondary,
            opacity: bodyIn,
            transform: `translateY(${interpolate(bodyIn, [0, 1], [24, 0])}px)`,
            whiteSpace: "pre-line",
          }}
        >
          {scene.body}
        </div>
      )}
    </Stage>
  );
};

// ---------------------------------------------------------------------------

export const QuoteScene: React.FC<{ scene: QuoteSceneConfig }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const palette = ACCENTS[scene.accent];
  const words = scene.text.split(/\s+/).filter(Boolean);
  const total = sceneFrames(scene.durationSec, fps);
  const revealEnd = Math.max(20, total * 0.62);
  const markIn = useIn(0, { damping: 11, stiffness: 120 });
  const authorIn = spring({ frame: Math.max(0, frame - revealEnd), fps, config: { damping: 15, stiffness: 150 } });
  const size = scene.text.length < 60 ? 84 : scene.text.length < 120 ? 66 : 54;

  return (
    <Stage>
      <div
        style={{
          fontSize: 360,
          fontWeight: 900,
          lineHeight: 0.6,
          height: 170,
          color: palette.solid,
          opacity: markIn,
          transform: `scale(${markIn})`,
          transformOrigin: "left top",
        }}
      >
        “
      </div>
      <div style={{ fontSize: size, fontWeight: 800, lineHeight: 1.3, letterSpacing: "-0.01em" }}>
        {words.map((w, i) => {
          const at = 8 + (i / words.length) * (revealEnd - 8);
          const o = interpolate(frame, [at, at + 6], [0.16, 1], clamp);
          return (
            <span key={i} style={{ opacity: o }}>
              {w}{" "}
            </span>
          );
        })}
      </div>
      {scene.author && (
        <div style={{ marginTop: 48, display: "flex", alignItems: "center", gap: 22, opacity: authorIn, transform: `translateY(${interpolate(authorIn, [0, 1], [20, 0])}px)` }}>
          <div style={{ width: 70, height: 6, borderRadius: 3, backgroundColor: palette.solid }} />
          <div>
            <div style={{ fontSize: 44, fontWeight: 900, color: palette.text }}>{scene.author}</div>
            {scene.role && <div style={{ fontSize: 32, fontWeight: 600, color: COLORS.textMuted }}>{scene.role}</div>}
          </div>
        </div>
      )}
    </Stage>
  );
};

// ---------------------------------------------------------------------------

export const Mark: React.FC<{ ok: boolean; size: number }> = ({ ok, size }) => (
  <svg width={size} height={size} viewBox="0 0 40 40">
    <circle cx="20" cy="20" r="19" fill={ok ? ACCENTS.green.solid : ACCENTS.red.solid} />
    {ok ? (
      <path d="M11 21l6 6 12-14" stroke="#0b1320" strokeWidth="4.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    ) : (
      <path d="M13 13l14 14M27 13L13 27" stroke="#0b1320" strokeWidth="4.5" strokeLinecap="round" />
    )}
  </svg>
);

export const SplitCompareScene: React.FC<{ scene: SplitCompareSceneConfig }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const total = sceneFrames(scene.durationSec, fps);
  const switchAt = Math.round(total * 0.38);
  const topIn = useIn(4);
  const strike = interpolate(frame, [switchAt - 10, switchAt + 4], [0, 100], { ...clamp, easing: Easing.out(Easing.cubic) });
  const bottomIn = spring({ frame: Math.max(0, frame - switchAt), fps, config: { damping: 11, stiffness: 150 } });
  const vsIn = useIn(10, { damping: 9, stiffness: 160 });

  const card = (ok: boolean, label: string, text: string, p: number, extra: React.CSSProperties) => {
    const palette = ACCENTS[ok ? "green" : "red"];
    return (
      <div
        style={{
          position: "relative",
          padding: "44px 44px 48px",
          borderRadius: 32,
          border: `4px solid ${palette.border}`,
          backgroundColor: palette.bgTint,
          boxShadow: `0 24px 60px rgba(0,0,0,0.45), 0 0 40px ${palette.radialBg}`,
          opacity: p,
          ...extra,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 20 }}>
          <Mark ok={ok} size={64} />
          <div style={{ fontSize: 38, fontWeight: 900, letterSpacing: "0.08em", textTransform: "uppercase", color: palette.text }}>{label}</div>
        </div>
        <div style={{ fontSize: text.length > 70 ? 46 : 54, fontWeight: 800, lineHeight: 1.28 }}>
          <span
            style={
              ok
                ? undefined
                : {
                    // strike-through drawn per line (clone) and wiped in left→right
                    WebkitBoxDecorationBreak: "clone",
                    boxDecorationBreak: "clone",
                    backgroundImage: `linear-gradient(${palette.solid}, ${palette.solid})`,
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "0 58%",
                    backgroundSize: `${strike}% 7px`,
                  }
            }
          >
            {text}
          </span>
        </div>
      </div>
    );
  };

  return (
    <Stage>
      {scene.title && (
        <div style={{ fontSize: fitSize([scene.title], 78, 56), fontWeight: 900, textAlign: "center", marginBottom: 40, letterSpacing: "-0.02em", opacity: topIn }}>
          {scene.title}
        </div>
      )}
      {card(false, scene.top.label, scene.top.text, topIn, {
        transform: `translateY(${interpolate(topIn, [0, 1], [40, 0])}px)`,
        filter: `saturate(${interpolate(bottomIn, [0, 1], [1, 0.45])})`,
      })}
      <div
        style={{
          alignSelf: "center",
          margin: "-18px 0",
          zIndex: 2,
          width: 110,
          height: 110,
          borderRadius: 55,
          backgroundColor: "#fff",
          color: COLORS.textDark,
          fontSize: 44,
          fontWeight: 900,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `scale(${vsIn})`,
          boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
        }}
      >
        VS
      </div>
      {card(true, scene.bottom.label, scene.bottom.text, bottomIn, {
        transform: `scale(${interpolate(bottomIn, [0, 1], [0.85, 1.02])})`,
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------------------

export const QuizScene: React.FC<{ scene: QuizSceneConfig }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const palette = ACCENTS[scene.accent];
  const total = sceneFrames(scene.durationSec, fps);
  // Never reveal so late that the answer is not on screen for at least ~1s.
  const revealAt = Math.min(total - fps, Math.round((scene.revealAtSec ?? scene.durationSec * 0.6) * fps));
  const revealed = frame >= revealAt;
  const rp = spring({ frame: Math.max(0, frame - revealAt), fps, config: { damping: 12, stiffness: 170 } });
  const qIn = useIn(4);
  const timerStart = 20;
  const left = interpolate(frame, [timerStart, revealAt], [1, 0], clamp);
  const secsLeft = Math.ceil(((revealAt - Math.max(frame, timerStart)) / fps));
  const R = 52;
  const C = 2 * Math.PI * R;

  return (
    <Stage>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 34 }}>
        <Pill text={scene.label ?? "Đố vui"} accent={scene.accent} />
        <div style={{ position: "relative", width: 130, height: 130, opacity: revealed ? 0.35 : 1 }}>
          <svg width={130} height={130} style={{ transform: "rotate(-90deg)" }}>
            <circle cx={65} cy={65} r={R} stroke="rgba(255,255,255,0.15)" strokeWidth={12} fill="none" />
            <circle
              cx={65}
              cy={65}
              r={R}
              stroke={left < 0.3 ? ACCENTS.red.solid : palette.solid}
              strokeWidth={12}
              fill="none"
              strokeDasharray={C}
              strokeDashoffset={C * (1 - left)}
              strokeLinecap="round"
            />
          </svg>
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 50, fontWeight: 900 }}>
            {revealed ? "✓" : Math.max(0, secsLeft)}
          </div>
        </div>
      </div>
      <div
        style={{
          fontSize: scene.question.length > 70 ? 56 : 66,
          fontWeight: 900,
          lineHeight: 1.2,
          letterSpacing: "-0.02em",
          marginBottom: 40,
          opacity: qIn,
          transform: `translateY(${interpolate(qIn, [0, 1], [30, 0])}px)`,
        }}
      >
        {scene.question}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
        {scene.options.map((opt, i) => {
          const p = spring({ frame: Math.max(0, frame - (14 + i * 7)), fps, config: { damping: 14, stiffness: 160 } });
          const correct = i === scene.answerIndex;
          const ok = ACCENTS.green;
          const bg = revealed && correct ? ok.solid : "rgba(255,255,255,0.07)";
          return (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 26,
                padding: "26px 32px",
                borderRadius: 24,
                border: `3px solid ${revealed && correct ? ok.solid : "rgba(255,255,255,0.18)"}`,
                backgroundColor: bg,
                color: revealed && correct ? COLORS.textDark : COLORS.textPrimary,
                opacity: p * (revealed && !correct ? interpolate(rp, [0, 1], [1, 0.38]) : 1),
                transform: `translateX(${interpolate(p, [0, 1], [-60, 0])}px) scale(${revealed && correct ? interpolate(rp, [0, 1], [1, 1.04]) : 1})`,
              }}
            >
              <div
                style={{
                  width: 66,
                  height: 66,
                  flexShrink: 0,
                  borderRadius: 33,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 36,
                  fontWeight: 900,
                  backgroundColor: revealed && correct ? COLORS.textDark : palette.solid,
                  color: revealed && correct ? ok.solid : COLORS.textDark,
                }}
              >
                {String.fromCharCode(65 + i)}
              </div>
              <div style={{ fontSize: 44, fontWeight: 800, lineHeight: 1.25 }}>{opt}</div>
            </div>
          );
        })}
      </div>
      {scene.explanation && revealed && (
        <div
          style={{
            marginTop: 30,
            fontSize: 36,
            fontWeight: 600,
            lineHeight: 1.4,
            color: COLORS.textSecondary,
            opacity: rp,
            transform: `translateY(${interpolate(rp, [0, 1], [16, 0])}px)`,
          }}
        >
          {scene.explanation}
        </div>
      )}
    </Stage>
  );
};

// ---------------------------------------------------------------------------

export const BigStatScene: React.FC<{ scene: BigStatSceneConfig }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const palette = ACCENTS[scene.accent];
  const progress = interpolate(frame, [8, 50], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const v = scene.value * progress;
  const decimals = scene.decimals ?? 0;
  const formatted = v.toLocaleString("vi-VN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  const labelIn = useIn(30);
  const ctxIn = useIn(42);
  const eyebrowIn = useIn(0);
  const text = `${scene.prefix ?? ""}${formatted}${scene.suffix ?? ""}`;
  const size = Math.min(300, Math.round(960 / (Math.max(3, text.length) * 0.6)));
  const pop = frame >= 50 ? 1 + Math.max(0, 0.06 - (frame - 50) * 0.006) : 1;

  return (
    <Stage>
      {scene.eyebrow && (
        <div style={{ textAlign: "center", fontSize: 36, fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase", color: palette.text, opacity: eyebrowIn, marginBottom: 20 }}>
          {scene.eyebrow}
        </div>
      )}
      <div
        style={{
          textAlign: "center",
          fontSize: size,
          fontWeight: 900,
          lineHeight: 1,
          letterSpacing: "-0.05em",
          color: palette.solid,
          textShadow: `0 0 80px ${palette.glow}`,
          fontVariantNumeric: "tabular-nums",
          transform: `scale(${pop})`,
        }}
      >
        {text}
      </div>
      <div
        style={{
          marginTop: 34,
          textAlign: "center",
          fontSize: fitSize([scene.label], 64, 46),
          fontWeight: 900,
          lineHeight: 1.2,
          opacity: labelIn,
          transform: `translateY(${interpolate(labelIn, [0, 1], [24, 0])}px)`,
        }}
      >
        {scene.label}
      </div>
      {scene.context && (
        <div
          style={{
            margin: "34px auto 0",
            maxWidth: 880,
            padding: "24px 34px",
            borderRadius: 24,
            backgroundColor: "rgba(255,255,255,0.07)",
            textAlign: "center",
            fontSize: 38,
            fontWeight: 600,
            lineHeight: 1.4,
            color: COLORS.textSecondary,
            opacity: ctxIn,
          }}
        >
          {scene.context}
        </div>
      )}
    </Stage>
  );
};

// ---------------------------------------------------------------------------

export const ChecklistScene: React.FC<{ scene: ChecklistSceneConfig }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const palette = ACCENTS[scene.accent];
  const total = sceneFrames(scene.durationSec, fps);
  const first = 24;
  const span = Math.max(10, (total * 0.85 - first) / Math.max(1, scene.items.length));
  const titleIn = useIn(0);

  return (
    <Stage>
      {scene.eyebrow && (
        <div style={{ fontSize: 34, fontWeight: 800, letterSpacing: "0.06em", textTransform: "uppercase", color: palette.text, opacity: titleIn, marginBottom: 12 }}>
          {scene.eyebrow}
        </div>
      )}
      <div style={{ fontSize: fitSize([scene.title], 80, 58), fontWeight: 900, lineHeight: 1.12, letterSpacing: "-0.02em", marginBottom: 44, opacity: titleIn }}>
        {scene.title}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        {scene.items.map((item, i) => {
          const appear = spring({ frame: Math.max(0, frame - (6 + i * 5)), fps, config: { damping: 15, stiffness: 160 } });
          const tickAt = first + i * span;
          const tick = interpolate(frame, [tickAt, tickAt + 8], [0, 1], clamp);
          const pop = spring({ frame: Math.max(0, frame - tickAt), fps, config: { damping: 8, stiffness: 220 } });
          return (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 28,
                padding: "24px 30px",
                borderRadius: 24,
                backgroundColor: tick > 0.5 ? palette.bgTint : "rgba(255,255,255,0.05)",
                border: `3px solid ${tick > 0.5 ? palette.border : "rgba(255,255,255,0.12)"}`,
                opacity: appear,
                transform: `translateY(${interpolate(appear, [0, 1], [30, 0])}px)`,
              }}
            >
              <div
                style={{
                  width: 64,
                  height: 64,
                  flexShrink: 0,
                  borderRadius: 16,
                  border: `4px solid ${palette.solid}`,
                  backgroundColor: tick > 0 ? palette.solid : "transparent",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transform: `scale(${tick > 0 ? interpolate(pop, [0, 1], [0.7, 1]) : 1})`,
                }}
              >
                <svg width={44} height={44} viewBox="0 0 40 40">
                  <path
                    d="M8 21l8 8 16-18"
                    stroke={COLORS.textDark}
                    strokeWidth={6}
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeDasharray={40}
                    strokeDashoffset={40 * (1 - tick)}
                  />
                </svg>
              </div>
              <div style={{ fontSize: 44, fontWeight: 800, lineHeight: 1.25, color: tick > 0.5 ? COLORS.textPrimary : COLORS.textSecondary }}>{item}</div>
            </div>
          );
        })}
      </div>
    </Stage>
  );
};
