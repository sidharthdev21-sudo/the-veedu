import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { C, alpha } from "../theme";

// Thin, slowly moving backwater wave line along the bottom edge (decorative, below the safe area).
const wavePath = (W: number, t: number, y: number, amp: number, wl: number, phase: number) => {
  let d = `M 0 ${y}`;
  for (let x = 0; x <= W; x += 16) {
    const yy = y + Math.sin((x / wl) * Math.PI * 2 + t + phase) * amp;
    d += ` L ${x} ${yy.toFixed(2)}`;
  }
  return d;
};

export const KeralaBackdrop: React.FC<{ palms?: number }> = ({ palms = 0 }) => {
  const frame = useCurrentFrame();
  const { width: W, height: H } = useVideoConfig();
  const t = frame / 45; // slow drift
  return (
    <AbsoluteFill style={{ background: C.cream }}>
      <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
        <path d={wavePath(W, t, H - 44, 7, 520, 0)} fill="none" stroke={alpha(C.teal, 0.55)} strokeWidth={2.5} />
        <path d={wavePath(W, t * 0.8, H - 30, 5, 380, 1.7)} fill="none" stroke={alpha(C.teal, 0.25)} strokeWidth={2} />
        {palms > 0 ? <Palms opacity={palms} W={W} H={H} /> : null}
      </svg>
    </AbsoluteFill>
  );
};

// Faint coconut-palm silhouettes (hook and outro only)
const Palm: React.FC<{ x: number; base: number; h: number; lean: number; flip?: boolean }> = ({ x, base, h, lean, flip }) => {
  const topX = x + lean;
  const topY = base - h;
  const s = flip ? -1 : 1;
  const frond = (ang: number, len: number) => {
    const a = (ang * Math.PI) / 180;
    const ex = topX + Math.cos(a) * len * s;
    const ey = topY + Math.sin(a) * len;
    const cx = topX + Math.cos(a) * len * 0.5 * s;
    const cy = topY + Math.sin(a) * len * 0.5 - 30;
    return `M ${topX} ${topY} Q ${cx} ${cy} ${ex} ${ey}`;
  };
  return (
    <g stroke={C.green} fill="none" strokeLinecap="round">
      <path d={`M ${x} ${base} Q ${x + lean * 0.2} ${base - h * 0.6} ${topX} ${topY}`} strokeWidth={9} />
      {[-160, -125, -90, -55, -20, 15, 165, 200].map((a) => (
        <path key={a} d={frond(a, 120)} strokeWidth={5} />
      ))}
    </g>
  );
};

export const PalmLayer: React.FC<{ opacity: number }> = ({ opacity }) => {
  const { width: W, height: H } = useVideoConfig();
  return (
    <AbsoluteFill>
      <svg width={W} height={H}><Palms opacity={opacity} W={W} H={H} /></svg>
    </AbsoluteFill>
  );
};

const Palms: React.FC<{ opacity: number; W: number; H: number }> = ({ opacity, W, H }) => (
  <g opacity={0.13 * opacity}>
    <Palm x={150} base={H - 40} h={430} lean={60} />
    <Palm x={290} base={H - 40} h={320} lean={-30} flip />
    <Palm x={W - 170} base={H - 40} h={460} lean={-70} flip />
    <Palm x={W - 330} base={H - 40} h={300} lean={40} />
  </g>
);
