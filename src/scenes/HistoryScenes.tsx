/**
 * History formats: "Ngày này năm xưa", animated map, historical figure card,
 * "Bạn có biết?" archive document. Pairs best with config.theme = "vintage".
 */
import React from "react";
import { Easing, Img, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_MONO, FONT_SANS } from "../theme/fonts";
import { ACCENTS, COLORS } from "../theme/tokens";
import type {
  ArchiveFactSceneConfig,
  FigureProfileSceneConfig,
  MapStorySceneConfig,
  OnThisDaySceneConfig,
} from "../types/schema";
import { Stage, clamp, fitSize, sceneFrames, useIn } from "./FormatScenes";

const PAPER = "#efe3c8";
const PAPER_EDGE = "#cdb88f";
const INK = "#2b1d10";
const STAMP_RED = "#b3261e";
const GOLD = "#d9b15c";

const paperBg = `radial-gradient(ellipse at 50% 45%, ${PAPER} 0%, #e6d6b4 70%, ${PAPER_EDGE} 100%)`;

/** Rubber stamp that slams in (big → normal) with a slight overshoot. */
const Stamp: React.FC<{ text: string; at: number; rotate?: number; size?: number }> = ({ text, at, rotate = -12, size = 46 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: Math.max(0, frame - at), fps, config: { damping: 9, stiffness: 260 } });
  if (frame < at) return null;
  return (
    <div
      style={{
        display: "inline-block",
        padding: "10px 26px",
        border: `6px solid ${STAMP_RED}`,
        borderRadius: 14,
        color: STAMP_RED,
        fontFamily: FONT_SANS,
        fontSize: size,
        fontWeight: 900,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        // paper-coloured backing so the stamp stays readable where it sticks out over the dark background
        backgroundColor: "rgba(239,227,200,0.94)",
        opacity: Math.min(1, p * 1.4),
        transform: `rotate(${rotate}deg) scale(${interpolate(p, [0, 1], [2.4, 1])})`,
      }}
    >
      {text}
    </div>
  );
};

// ---------------------------------------------------------------------------

export const OnThisDayScene: React.FC<{ scene: OnThisDaySceneConfig }> = ({ scene }) => {
  const flip = useIn(2, { damping: 14, stiffness: 120 });
  const headIn = useIn(34);
  const detailIn = useIn(46);
  const palette = ACCENTS[scene.accent];

  return (
    <Stage>
      <div style={{ textAlign: "center", fontSize: 38, fontWeight: 800, letterSpacing: "0.12em", textTransform: "uppercase", color: GOLD, marginBottom: 30, opacity: flip }}>
        Ngày này năm xưa
      </div>
      <div style={{ position: "relative", alignSelf: "center", perspective: 1400 }}>
        <div
          style={{
            width: 520,
            borderRadius: 28,
            overflow: "hidden",
            background: paperBg,
            boxShadow: "0 30px 70px rgba(0,0,0,0.6)",
            transformOrigin: "top center",
            transform: `rotateX(${interpolate(flip, [0, 1], [-95, 0])}deg)`,
          }}
        >
          <div style={{ backgroundColor: STAMP_RED, color: "#fff", textAlign: "center", padding: "18px 0", fontSize: 46, fontWeight: 900, letterSpacing: "0.1em" }}>
            THÁNG {scene.month}
          </div>
          <div style={{ textAlign: "center", color: INK, fontSize: 280, fontWeight: 900, lineHeight: 1.05, padding: "6px 0 18px", letterSpacing: "-0.04em" }}>{scene.day}</div>
        </div>
        <div style={{ position: "absolute", right: -150, bottom: -40 }}>
          <Stamp text={String(scene.year)} at={22} rotate={-14} size={84} />
        </div>
      </div>
      <div
        style={{
          marginTop: 70,
          textAlign: "center",
          fontSize: fitSize([scene.headline], 64, 46),
          fontWeight: 900,
          lineHeight: 1.2,
          opacity: headIn,
          transform: `translateY(${interpolate(headIn, [0, 1], [30, 0])}px)`,
        }}
      >
        {scene.headline}
      </div>
      {scene.detail && (
        <div style={{ marginTop: 20, textAlign: "center", fontSize: 38, fontWeight: 600, lineHeight: 1.4, color: COLORS.textSecondary, opacity: detailIn }}>{scene.detail}</div>
      )}
      {scene.place && (
        <div style={{ marginTop: 20, textAlign: "center", fontSize: 32, fontWeight: 800, color: palette.text, opacity: detailIn }}>
          ⌖ {scene.place}
        </div>
      )}
    </Stage>
  );
};

// ---------------------------------------------------------------------------

const SIDE = { a: "#c0392b", b: "#1f5fa8" };

export const MapStoryScene: React.FC<{ scene: MapStorySceneConfig }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const total = sceneFrames(scene.durationSec, fps);
  const W = 960;
  const H = 1080;
  const px = (x: number) => (x / 100) * W;
  const py = (y: number) => (y / 100) * H;
  const mapIn = useIn(0);
  const water = scene.water ?? [];
  const markers = scene.markers ?? [];
  const arrows = scene.arrows ?? [];
  const waterP = interpolate(frame, [4, 34], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const markerAt = (i: number) => 26 + i * 10;
  const arrowStart = 26 + markers.length * 10;
  const arrowSpan = Math.max(20, (total * 0.88 - arrowStart) / Math.max(1, arrows.length));

  return (
    <Stage>
      {scene.title && (
        <div style={{ fontSize: fitSize([scene.title], 70, 50), fontWeight: 900, textAlign: "center", letterSpacing: "-0.02em", marginBottom: 26, opacity: mapIn }}>{scene.title}</div>
      )}
      <div
        style={{
          position: "relative",
          alignSelf: "center",
          width: W,
          height: H,
          borderRadius: 24,
          overflow: "hidden",
          background: paperBg,
          border: `6px solid ${PAPER_EDGE}`,
          boxShadow: "0 30px 70px rgba(0,0,0,0.6), inset 0 0 80px rgba(90,60,20,0.45)",
          opacity: mapIn,
          transform: `scale(${interpolate(mapIn, [0, 1], [0.94, 1])})`,
        }}
      >
        {scene.image && <Img src={scene.image} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", filter: "sepia(0.55) contrast(1.05)" }} />}
        <svg width={W} height={H} style={{ position: "absolute", inset: 0, width: W, height: H }}>
          {!scene.image &&
            Array.from({ length: 9 }, (_, i) => (
              <g key={i} stroke="rgba(80,55,25,0.12)" strokeWidth={2}>
                <line x1={(i + 1) * (W / 10)} y1={0} x2={(i + 1) * (W / 10)} y2={H} />
                <line x1={0} y1={(i + 1) * (H / 10)} x2={W} y2={(i + 1) * (H / 10)} />
              </g>
            ))}
          {water.map((line, i) => {
            const d = line.map(([x, y], j) => `${j ? "L" : "M"}${px(x)},${py(y)}`).join(" ");
            return (
              <path key={i} d={d} stroke="#5d8fb3" strokeWidth={34} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={0.85} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - waterP} />
            );
          })}
          {arrows.map((a, i) => {
            const start = arrowStart + i * arrowSpan;
            const p = interpolate(frame, [start, start + Math.min(30, arrowSpan * 0.8)], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
            const [x1, y1] = [px(a.from[0]), py(a.from[1])];
            const [x2, y2] = [px(a.to[0]), py(a.to[1])];
            const c = a.curve ?? 0.2;
            const cx = (x1 + x2) / 2 - (y2 - y1) * c;
            const cy = (y1 + y2) / 2 + (x2 - x1) * c;
            const color = SIDE[a.side ?? "a"];
            const ang = (Math.atan2(y2 - cy, x2 - cx) * 180) / Math.PI;
            return (
              <g key={i} opacity={frame < start ? 0 : 1}>
                <path d={`M${x1},${y1} Q${cx},${cy} ${x2},${y2}`} stroke={color} strokeWidth={14} strokeLinecap="round" fill="none" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - p} />
                {p > 0.97 && <polygon points="0,-22 40,0 0,22" fill={color} transform={`translate(${x2},${y2}) rotate(${ang})`} />}
              </g>
            );
          })}
          {/* compass */}
          <g transform={`translate(${W - 90},90)`} opacity={0.7}>
            <circle r={52} fill="none" stroke={INK} strokeWidth={3} />
            <polygon points="0,-48 12,0 0,48 -12,0" fill={INK} />
            <text y={-60} textAnchor="middle" fontSize={30} fontWeight={900} fill={INK} fontFamily={FONT_SANS}>
              B
            </text>
          </g>
        </svg>
        {markers.map((m, i) => {
          const p = spring({ frame: Math.max(0, frame - markerAt(i)), fps, config: { damping: 10, stiffness: 200 } });
          const battle = m.kind === "battle";
          return (
            <div key={i} style={{ position: "absolute", left: px(m.x), top: py(m.y), transform: `translate(-50%,-50%) scale(${frame < markerAt(i) ? 0 : p})`, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
              <div
                style={{
                  width: battle ? 64 : 34,
                  height: battle ? 64 : 34,
                  borderRadius: battle ? 0 : 17,
                  backgroundColor: battle ? "transparent" : m.kind === "camp" ? SIDE.b : INK,
                  border: battle ? "none" : `5px solid ${PAPER}`,
                  color: STAMP_RED,
                  fontSize: 64,
                  fontWeight: 900,
                  lineHeight: "64px",
                  textAlign: "center",
                }}
              >
                {battle ? "✕" : ""}
              </div>
              <div style={{ padding: "6px 14px", borderRadius: 10, backgroundColor: "rgba(239,227,200,0.92)", color: INK, fontSize: 30, fontWeight: 900, whiteSpace: "nowrap", boxShadow: "0 4px 12px rgba(0,0,0,0.25)" }}>
                {m.label}
              </div>
            </div>
          );
        })}
        {arrows.map((a, i) => {
          const start = arrowStart + i * arrowSpan + Math.min(30, arrowSpan * 0.8);
          if (!a.label || frame < start) return null;
          const o = interpolate(frame, [start, start + 8], [0, 1], clamp);
          const lx = (px(a.from[0]) + px(a.to[0])) / 2;
          const ly = (py(a.from[1]) + py(a.to[1])) / 2;
          return (
            <div key={`l${i}`} style={{ position: "absolute", left: lx, top: ly, transform: "translate(-50%,-50%)", padding: "6px 14px", borderRadius: 10, backgroundColor: SIDE[a.side ?? "a"], color: "#fff", fontSize: 28, fontWeight: 800, opacity: o, whiteSpace: "nowrap" }}>
              {a.label}
            </div>
          );
        })}
        {scene.legend && (
          <div style={{ position: "absolute", left: 24, bottom: 24, display: "flex", flexDirection: "column", gap: 8, padding: "14px 18px", borderRadius: 12, backgroundColor: "rgba(239,227,200,0.94)", color: INK, fontSize: 28, fontWeight: 800 }}>
            {(["a", "b"] as const).map((k) =>
              scene.legend?.[k] ? (
                <div key={k} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 40, height: 10, borderRadius: 5, backgroundColor: SIDE[k] }} />
                  {scene.legend[k]}
                </div>
              ) : null,
            )}
          </div>
        )}
      </div>
    </Stage>
  );
};

// ---------------------------------------------------------------------------

export const FigureProfileScene: React.FC<{ scene: FigureProfileSceneConfig }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const total = sceneFrames(scene.durationSec, fps);
  const frameIn = useIn(0, { damping: 13, stiffness: 110 });
  const nameIn = useIn(14);
  const facts = scene.facts ?? [];
  const factTimes = facts.map((_, i) => Math.round(30 + (i * (total * 0.8 - 30)) / Math.max(1, facts.length)));
  const initials = scene.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(-2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  return (
    <Stage>
      <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
        <div
          style={{
            width: 340,
            height: 430,
            flexShrink: 0,
            borderRadius: "50%",
            padding: 12,
            background: `linear-gradient(145deg, ${GOLD}, #8a6a2c, ${GOLD})`,
            boxShadow: "0 24px 60px rgba(0,0,0,0.6)",
            opacity: frameIn,
            transform: `scale(${interpolate(frameIn, [0, 1], [0.8, 1])})`,
          }}
        >
          <div style={{ width: "100%", height: "100%", borderRadius: "50%", overflow: "hidden", background: paperBg, border: `4px solid #5a4320`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            {scene.image ? (
              <Img src={scene.image} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "sepia(0.5)" }} />
            ) : (
              <div style={{ fontSize: 150, fontWeight: 900, color: "#6b4f24", letterSpacing: "-0.04em" }}>{initials}</div>
            )}
          </div>
        </div>
        <div style={{ opacity: nameIn, transform: `translateX(${interpolate(nameIn, [0, 1], [40, 0])}px)` }}>
          {scene.title && <div style={{ fontSize: 32, fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase", color: GOLD, marginBottom: 12 }}>{scene.title}</div>}
          <div style={{ fontSize: fitSize([scene.name], 80, 54) * 0.9, fontWeight: 900, lineHeight: 1.08, letterSpacing: "-0.02em" }}>{scene.name}</div>
          {scene.years && <div style={{ marginTop: 14, fontSize: 40, fontWeight: 700, color: COLORS.textSecondary }}>{scene.years}</div>}
        </div>
      </div>
      <div style={{ marginTop: 50, display: "flex", flexDirection: "column", gap: 22 }}>
        {facts.map((f, i) => {
          const p = spring({ frame: Math.max(0, frame - factTimes[i]), fps, config: { damping: 15, stiffness: 160 } });
          return (
            <div key={i} style={{ display: "flex", gap: 22, alignItems: "flex-start", opacity: frame < factTimes[i] ? 0 : p, transform: `translateY(${interpolate(p, [0, 1], [24, 0])}px)` }}>
              <div style={{ marginTop: 14, width: 22, height: 22, flexShrink: 0, transform: "rotate(45deg)", backgroundColor: GOLD }} />
              <div style={{ fontSize: 42, fontWeight: 700, lineHeight: 1.35 }}>{f}</div>
            </div>
          );
        })}
      </div>
    </Stage>
  );
};

// ---------------------------------------------------------------------------

export const ArchiveFactScene: React.FC<{ scene: ArchiveFactSceneConfig }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const total = sceneFrames(scene.durationSec, fps);
  const docIn = useIn(0, { damping: 14, stiffness: 120 });
  const typeEnd = Math.max(30, total * 0.75);
  const chars = Math.round(interpolate(frame, [12, typeEnd], [0, scene.text.length], clamp));
  const typing = chars < scene.text.length;
  const caretOn = Math.floor(frame / 8) % 2 === 0;
  const size = scene.text.length > 160 ? 38 : scene.text.length > 90 ? 44 : 52;

  return (
    <Stage>
      <div
        style={{
          position: "relative",
          padding: "64px 56px 56px",
          borderRadius: 10,
          background: paperBg,
          color: INK,
          boxShadow: "0 30px 80px rgba(0,0,0,0.65), inset 0 0 70px rgba(110,75,30,0.45)",
          opacity: docIn,
          transform: `rotate(${interpolate(docIn, [0, 1], [-6, -1.2])}deg) translateY(${interpolate(docIn, [0, 1], [80, 0])}px)`,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: `3px double ${INK}`, paddingBottom: 18, marginBottom: 30, fontFamily: FONT_MONO, fontSize: 30, fontWeight: 700, letterSpacing: "0.06em" }}>
          <span>HỒ SƠ LỊCH SỬ</span>
          {scene.year && <span>{scene.year}</span>}
        </div>
        <div style={{ fontFamily: FONT_MONO, fontSize: size, fontWeight: 600, lineHeight: 1.45, minHeight: size * 1.45 * 3, whiteSpace: "pre-wrap" }}>
          {scene.text.slice(0, chars)}
          {(typing || caretOn) && <span style={{ display: "inline-block", width: size * 0.55, height: size * 1.05, marginLeft: 4, verticalAlign: "text-bottom", backgroundColor: typing || caretOn ? INK : "transparent" }} />}
        </div>
        {scene.source && <div style={{ marginTop: 30, fontFamily: FONT_SANS, fontSize: 26, fontWeight: 600, color: "#6b5434", fontStyle: "italic" }}>Nguồn: {scene.source}</div>}
        <div style={{ position: "absolute", right: 34, top: -46 }}>
          <Stamp text={scene.label ?? "Bạn có biết?"} at={6} rotate={8} size={44} />
        </div>
      </div>
    </Stage>
  );
};
