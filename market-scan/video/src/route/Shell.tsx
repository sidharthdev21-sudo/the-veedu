// Backwater Route scene shell (design brief Step 6/7): eyebrow with stop number, H1 finding,
// why-this-framework line, mini route, content zone, So-what band, caption zone and wave line.
// Every colour, size and timing comes from design/tokens.ts.
import React, { createContext, useContext } from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { color, type, zone, motion, STOPS, stopOnRoute, grid, Stop } from "../design/tokens";
import { RouteMap, SoWhatBand, text, EASE } from "../design/components";
import { VoCue, spokenAt } from "../vo";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// ---------- scene context: duration and voiceover beats ----------
export type SceneCtx = { n: number; dur: number; lead: number; voEnd: number; cues: VoCue[]; blockStarts: number[] };
export const Ctx = createContext<SceneCtx>({ n: 0, dur: 300, lead: 12, voEnd: 280, cues: [], blockStarts: [0] });
export const useScene = () => useContext(Ctx);

// ---------- which route (Part 1: 7 stops, Part 2: 5 stops) ----------
export type RouteInfo = { stops: readonly Stop[]; last: number; soWhatLabel: string };
export const RouteCtx = createContext<RouteInfo>({ stops: STOPS, last: 21, soWhatLabel: "So what for The Veedu:" });
export const useRoute = () => {
  const r = useContext(RouteCtx);
  return { ...r, stopOf: (n: number) => stopOnRoute(r.stops, n), arrival: r.stops.length + 1 };
};

/** Frame at which a word is spoken (scene-relative); falls back to `fallback` (a frame). */
export const useBeat = () => {
  const s = useScene();
  return (needle: string, fallback: number, from = 0) => {
    const t = spokenAt(s.cues, needle, (from - s.lead) / 30);
    return t === null ? fallback : s.lead + Math.round(t * 30);
  };
};
/** Frame at which long-pause block i starts (scene-relative). */
export const useBlock = () => {
  const s = useScene();
  return (i: number, fallback: number) => (s.blockStarts[i] !== undefined ? s.lead + Math.round(s.blockStarts[i] * 30) : fallback);
};

// ---------- background, wave, fades ----------
export const Wave: React.FC<{ tone?: "light" | "dark" }> = ({ tone = "light" }) => {
  const frame = useCurrentFrame();
  const y = (zone.wave.top + zone.wave.bottom) / 2;
  const shift = (frame * 0.6) % 160;
  const d = Array.from({ length: 16 }, (_, i) => `q 40 ${i % 2 ? 12 : -12} 80 0`).join(" ");
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
      <path d={`M ${-160 + shift} ${y} ${d} ${d}`} fill="none" stroke={tone === "light" ? color.mist : color.teal} strokeWidth={3} opacity={0.6} />
    </svg>
  );
};


/** Water wipe (design brief 6.7): a teal band with wavy edges and a boat on its leading edge sweeps
 *  left to right across a chapter change, half at the end of the old scene, half at the start of the new one. */
const WaterBand: React.FC<{ p: number; label: string }> = ({ p, label }) => {
  const W = 1920, E = 90; // edge depth
  const left = -W - 2 * E + p * (2 * W + 4 * E); // p 0 → off-screen left, 0.5 → covering, 1 → off-screen right
  const right = left + W + 2 * E;
  const seg = 1080 / 6;
  // smooth scalloped edges: right edge top → bottom, left edge bottom → top
  const rightEdge = Array.from({ length: 6 }, (_, i) => `Q ${right - (i % 2 ? 0 : E)} ${(i + 0.5) * seg} ${right - E / 2} ${(i + 1) * seg}`).join(" ");
  const leftEdge = Array.from({ length: 6 }, (_, i) => `Q ${left + (i % 2 ? E : 0)} ${1080 - (i + 0.5) * seg} ${left + E / 2} ${1080 - (i + 1) * seg}`).join(" ");
  const cover = interpolate(Math.abs(p - 0.5), [0, 0.12], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <path d={`M ${left + E / 2} 0 L ${right - E / 2} 0 ${rightEdge} L ${left + E / 2} 1080 ${leftEdge} Z`} fill={color.teal} />
        <g transform={`translate(${right - E / 2 - 60}, 500) scale(1.6)`}><path d="M0 14 H72 L60 30 H12 Z" fill={color.cream} /><path d="M36 14 V-10 L56 10 H36" fill={color.gold} /></g>
      </svg>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: cover }}>
        <div style={text(type.h1, { color: color.cream })}>{label}</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Scene edges: soft fades inside a chapter, the water wipe across chapters. */
export const SceneFade: React.FC<{ children: React.ReactNode; bg: string }> = ({ children, bg }) => {
  const frame = useCurrentFrame();
  const { dur, n } = useScene();
  const route = useRoute();
  const chapterOf = route.stopOf;
  const chapterName = (m: number) => {
    const s = chapterOf(m);
    return s === 0 ? "Departure" : s === route.arrival ? "Arrival" : `Stop ${s} · ${route.stops[s - 1].name}`;
  };
  const LAST_SCENE = route.last;
  const wipeIn = n > 1 && chapterOf(n) !== chapterOf(n - 1);
  const wipeOut = n < LAST_SCENE && chapterOf(n + 1) !== chapterOf(n);
  const OUT = 15;
  const inO = wipeIn ? 1 : interpolate(frame, [0, motion.exit], [0, 1], clamp);
  const outO = wipeOut ? 1 : interpolate(frame, [dur - motion.exit, dur], [1, 0], clamp);
  const pIn = interpolate(frame, [0, motion.waterWipe], [0.5, 1], { ...clamp, easing: EASE });
  const pOut = interpolate(frame, [dur - OUT, dur], [0, 0.5], { ...clamp, easing: Easing.in(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: bg }}>
      <AbsoluteFill style={{ opacity: Math.min(inO, outO) }}>{children}</AbsoluteFill>
      {wipeIn && frame < motion.waterWipe ? <WaterBand p={pIn} label={chapterName(n)} /> : null}
      {wipeOut && frame >= dur - OUT ? <WaterBand p={pOut} label={chapterName(n + 1)} /> : null}
    </AbsoluteFill>
  );
};

// ---------- header ----------
const fitH1 = (s: string) => (s.length > 30 ? type.h2 : type.h1);

export const Header: React.FC<{ eyebrow: string; finding: string; why: string; at?: number; whyLabel?: string }> = ({ eyebrow, finding, why, at = 0, whyLabel = "Why this framework:" }) => {
  const frame = useCurrentFrame();
  const o = (d: number) => interpolate(frame, [at + d, at + d + motion.enter.frames], [0, 1], { ...clamp, easing: EASE });
  const h1 = fitH1(finding);
  return (
    <div style={{ position: "absolute", left: grid.margin, top: zone.header.top, width: 1144 }}>
      <div style={text(type.eyebrow, { color: color.teal, opacity: o(0), whiteSpace: "nowrap" })}>{eyebrow}</div>
      <div style={text(h1, { color: color.ink, marginTop: h1 === type.h1 ? 12 : 18, whiteSpace: "nowrap", opacity: o(4), transform: `translateY(${(1 - o(4)) * motion.enter.rise}px)` })}>{finding}</div>
      <div style={text(type.table, { color: color.mistText, marginTop: h1 === type.h1 ? 10 : 16, whiteSpace: "nowrap", opacity: o(10) })}>
        <span style={{ fontWeight: 700 }}>{whyLabel} </span>{why}
      </div>
    </div>
  );
};

export const MiniRoute: React.FC<{ n: number }> = ({ n }) => {
  const frame = useCurrentFrame();
  const route = useRoute();
  const cur = route.stopOf(n);
  const prev = route.stopOf(n - 1);
  const glide = interpolate(frame, [6, 6 + motion.boatGlide], [0, 1], clamp);
  return (
    <div style={{ position: "absolute", left: 1920 - grid.margin - zone.miniRoute.w, top: zone.header.top }}>
      <RouteMap variant="mini" stops={route.stops} current={cur} boatFrom={prev !== cur ? prev : cur} glide={glide} />
      <div style={text(type.table, { color: color.mistText, textAlign: "right", marginTop: 2, fontWeight: 600, whiteSpace: "nowrap" })}>
        {cur >= 1 && cur < route.arrival ? `Stop ${cur} of ${route.stops.length} · ${route.stops[cur - 1].name}` : cur === 0 ? "Departure" : "Arrival"}
      </div>
    </div>
  );
};

// ---------- framework scene ----------
export type FrameworkProps = {
  framework: string;
  finding: string;
  why: string;
  soWhat: React.ReactNode;
  soWhatAt: number;
  /** Dense scenes (11, 12, 14): content runs to 864 and dims to 35% when the So-what band arrives. */
  dense?: boolean;
  /** Label before `why` (Part 2 uses "Why this step:"). */
  whyLabel?: string;
  children: React.ReactNode;
};

export const FrameworkScene: React.FC<FrameworkProps> = ({ framework, finding, why, soWhat, soWhatAt: at0, dense, children, whyLabel }) => {
  const frame = useCurrentFrame();
  const { n, dur } = useScene();
  // the band must land while the scene is still on screen (≥ 2.5 s before the cut)
  const soWhatAt = Math.min(at0, dur - 75);
  const route = useRoute();
  const s = route.stopOf(n);
  const place = s >= 1 && s < route.arrival ? `Stop ${s} of ${route.stops.length} · ${route.stops[s - 1].name}` : s === 0 ? "Departure" : "Arrival";
  const eyebrow = `${place} · ${framework}`;
  const dim = dense ? interpolate(frame, [soWhatAt - motion.emphasis, soWhatAt], [1, motion.dimTo], clamp) : 1;
  const bottom = dense ? zone.contentDense.bottom : zone.content.bottom;
  return (
    <SceneFade bg={color.cream}>
      <Header eyebrow={eyebrow} finding={finding} why={why} whyLabel={whyLabel} />
      <MiniRoute n={n} />
      <div style={{ position: "absolute", left: grid.margin, top: zone.content.top, width: 1728, height: bottom - zone.content.top, opacity: dim }}>{children}</div>
      <SoWhatBand at={soWhatAt} label={route.soWhatLabel}>{soWhat}</SoWhatBand>
      <Wave />
    </SceneFade>
  );
};

/** Content-zone helper: absolute box in content coordinates (x from the left margin, y from 300). */
export const Box: React.FC<{ x: number; y: number; w: number; h?: number; style?: React.CSSProperties; children?: React.ReactNode }> = ({ x, y, w, h, style, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, ...style }}>{children}</div>
);
