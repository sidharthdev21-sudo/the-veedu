// Small building blocks for the Backwater Route scenes. Tokens only.
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { color, type, radius, border, motion, zone, captionStyle } from "../design/tokens";
import { text, enter, EASE, SourceTag, EstimateChip } from "../design/components";
import type { Cue } from "../vo";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const useEnter = () => {
  const frame = useCurrentFrame();
  return (at: number) => enter(frame, at);
};
export const useProg = () => {
  const frame = useCurrentFrame();
  return (at: number, d: number = motion.enter.frames) => interpolate(frame, [at, at + d], [0, 1], { ...clamp, easing: EASE });
};

export const Card: React.FC<{ children: React.ReactNode; style?: React.CSSProperties; tone?: "plain" | "veedu" | "teal" | "estimate" }> = ({ children, style, tone = "plain" }) => {
  const bg = tone === "veedu" ? color.terra10 : tone === "teal" ? color.teal10 : color.surface;
  const bd = tone === "veedu" ? color.terracotta : tone === "teal" ? color.teal : tone === "estimate" ? color.goldDeep : color.mist;
  return (
    <div style={{ background: bg, border: `${border}px ${tone === "estimate" ? "dashed" : "solid"} ${bd}`, borderRadius: radius.card, padding: 24, boxSizing: "border-box", ...style }}>
      {children}
    </div>
  );
};

/** Bulleted fact list (≤ 4) in table size. */
export const Facts: React.FC<{ items: React.ReactNode[]; at: number[]; style?: React.CSSProperties }> = ({ items, at, style }) => {
  const e = useEnter();
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16, ...style }}>
      {items.map((it, i) => (
        <div key={i} style={{ display: "flex", gap: 14, ...text(type.table, { color: color.ink }), ...e(at[i] ?? at[at.length - 1]) }}>
          <span style={{ color: color.gold, fontWeight: 800 }}>●</span>
          <span>{it}</span>
        </div>
      ))}
    </div>
  );
};

/** ✓ yes · ◐ partial · ✗ no: shape and word, never colour alone. */
export const Mark: React.FC<{ m: "Y" | "P" | "N"; size?: number }> = ({ m, size = 40 }) => {
  if (m === "Y")
    return (
      <svg width={size} height={size} viewBox="0 0 40 40" aria-label="yes">
        <circle cx={20} cy={20} r={18} fill={color.greenDeep} />
        <path d="M11 20.5 L18 27 L29 13" fill="none" stroke={color.surface} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  if (m === "P")
    return (
      <svg width={size} height={size} viewBox="0 0 40 40" aria-label="partial">
        <circle cx={20} cy={20} r={17} fill={color.surface} stroke={color.goldDeep} strokeWidth={3} />
        <path d="M20 3 A17 17 0 0 0 20 37 Z" fill={color.goldDeep} />
      </svg>
    );
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-label="no">
      <path d="M12 12 L28 28 M28 12 L12 28" stroke={color.mistText} strokeWidth={4.5} strokeLinecap="round" />
    </svg>
  );
};

export const Src: React.FC<{ children: React.ReactNode; estimate?: boolean; style?: React.CSSProperties }> = ({ children, estimate, style }) => (
  <div style={{ display: "flex", gap: 10, alignItems: "center", ...style }}>
    {estimate ? <EstimateChip /> : null}
    <SourceTag>{children}</SourceTag>
  </div>
);

export const Palm: React.FC<{ x: number; y: number; s?: number; flip?: boolean; opacity?: number }> = ({ x, y, s = 1, flip, opacity = 0.5 }) => (
  <svg width={260 * s} height={420 * s} viewBox="0 0 260 420" style={{ position: "absolute", left: x, top: y, opacity, transform: flip ? "scaleX(-1)" : undefined }}>
    <path d="M150 420 C150 300 140 200 128 120" stroke={color.teal} strokeWidth={12} fill="none" strokeLinecap="round" />
    {[[-110, 40], [-60, -10], [0, -30], [60, -5], [110, 45], [-90, 90], [90, 95]].map(([dx, dy], i) => (
      <path key={i} d={`M128 120 Q ${128 + dx * 0.5} ${120 + dy - 40} ${128 + dx} ${120 + dy + 30}`} stroke={color.teal} strokeWidth={10} fill="none" strokeLinecap="round" />
    ))}
  </svg>
);

// ---------- captions (design brief 6.8) ----------
const NUM = /(₹?\d[\d,.]*\s?(?:%|M\b|million|crore|lakh)?)/g;
const styleCaption = (t: string): React.ReactNode[] =>
  t.split("The Veedu").flatMap((part, i) => {
    const bits = part.split(NUM).map((b, j) => (j % 2 ? <span key={`${i}-${j}`} style={{ color: color.gold }}>{b}</span> : b));
    return i === 0 ? bits : [<span key={`v${i}`} style={{ color: color.terracotta, fontWeight: 800 }}>The Veedu</span>, ...bits];
  });

export const RouteCaptions: React.FC<{ cues: Cue[] }> = ({ cues }) => {
  const frame = useCurrentFrame();
  const cue = cues.find((c) => frame >= c.startFrame && frame < c.endFrame);
  if (!cue) return null;
  const o = interpolate(frame, [cue.startFrame, cue.startFrame + 4, cue.endFrame - 4, cue.endFrame], [0, 1, 1, 0], clamp);
  return (
    <div style={{ position: "absolute", left: 0, width: "100%", bottom: 1080 - zone.caption.bottom - 6, display: "flex", justifyContent: "center", opacity: o }}>
      <div style={text({ ...type.caption, lineHeight: 1.15 }, {
        maxWidth: 1240, background: `color-mix(in srgb, ${color.ink} ${captionStyle.pillOpacity * 100}%, transparent)`, color: color.cream, borderRadius: radius.caption, textAlign: "center", textWrap: "balance",
        padding: `${captionStyle.padY}px ${captionStyle.padX}px`,
      } as React.CSSProperties)}>
        {styleCaption(cue.text)}
      </div>
    </div>
  );
};
