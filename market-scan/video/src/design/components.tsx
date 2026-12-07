// Design-system components (design brief 6.4). Every colour, size and timing comes from tokens.ts.
import React from "react";
import { interpolate, useCurrentFrame, Easing } from "remotion";
import { color, type, TypeStyle, radius, border, motion, STOPS, zone } from "./tokens";
import { serif, sans, malayalam } from "../theme";

const fam = { serif, sans, malayalam } as const;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const EASE = Easing.bezier(...motion.ease);

/** CSS for a type style token. */
export const text = (s: TypeStyle, extra: React.CSSProperties = {}): React.CSSProperties => ({
  fontFamily: fam[s.family],
  fontWeight: s.weight,
  fontSize: s.size,
  lineHeight: s.lineHeight,
  letterSpacing: s.tracking,
  textTransform: s.upper ? "uppercase" : undefined,
  fontVariantNumeric: s.tabular ? "tabular-nums" : undefined,
  ...extra,
});

/** Enter: fade + 24px rise over 18 frames. Returns style. */
export const enter = (frame: number, at: number) => {
  const p = interpolate(frame, [at, at + motion.enter.frames], [0, 1], { ...clamp, easing: EASE });
  return { opacity: p, transform: `translateY(${(1 - p) * motion.enter.rise}px)` };
};

/** ₹ amounts and counts in Indian grouping. */
export const inr = (n: number) => n.toLocaleString("en-IN");

// ---------- small marks ----------
export const SourceTag: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div style={text(type.meta, { color: color.mistText, ...style })}>{children}</div>
);

export const EstimateChip: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <span style={text(type.meta, { fontWeight: 600, color: color.goldDeep, border: `${border}px dashed ${color.goldDeep}`, borderRadius: radius.pill, padding: "2px 14px", display: "inline-block", ...style })}>est.</span>
);

export const OTTag: React.FC<{ kind: "O" | "T" | "OT" }> = ({ kind }) => {
  const o = kind === "O";
  const t = kind === "T";
  const fg = o ? color.greenDeep : t ? color.terraDeep : color.ink;
  const bg = o ? color.green10 : t ? color.terra10 : color.teal10;
  return (
    <span style={text(type.table, { fontWeight: 800, color: fg, background: bg, borderRadius: radius.chip, padding: "0 12px", display: "inline-block" })}>
      {o ? "O ▲" : t ? "T ▼" : "O ▲ / T ▼"}
    </span>
  );
};

/** ●●● High · ●●○ Med · ●○○ Low, with the word for screen readers and SRT. */
export const ImpactDots: React.FC<{ level: 1 | 2 | 3 }> = ({ level }) => (
  <span style={text(type.table, { fontWeight: 700, color: color.ink, display: "inline-flex", gap: 8, alignItems: "center" })} aria-label={`Impact ${["low", "medium", "high"][level - 1]}`}>
    <span style={{ letterSpacing: 2 }}>{"●".repeat(level)}{"○".repeat(3 - level)}</span>
    {["Low", "Med", "High"][level - 1]}
  </span>
);

export const VerdictBadge: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div style={text(type.h3, { background: color.teal, color: color.cream, borderRadius: radius.chip, padding: "12px 24px", display: "inline-block", ...style })}>{children}</div>
);

// ---------- brand ----------
export const RoofMark: React.FC<{ size?: number; stroke?: string }> = ({ size = 64, stroke = color.terracotta }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke={stroke} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 30 L32 8 L60 30" />
    <path d="M10 26 V56 H54 V26" />
    <path d="M26 56 V40 H38 V56" />
  </svg>
);

/** "The Veedu" in terracotta (text ≥ 40px) or terraDeep (smaller). */
export const Veedu: React.FC<{ size?: number; weight?: number }> = ({ size = type.body.size, weight = 800 }) => (
  <span style={{ color: size >= 40 ? color.terracotta : color.terraDeep, fontWeight: weight, whiteSpace: "nowrap" }}>The Veedu</span>
);

export const Boat: React.FC<{ size?: number; fill?: string }> = ({ size = 40, fill = color.terracotta }) => (
  <svg width={size} height={size * 0.6} viewBox="0 0 40 24">
    <path d="M2 14 H38 L32 22 H8 Z" fill={fill} />
    <path d="M20 14 V2 L30 12 H20" fill={fill} opacity={0.75} />
  </svg>
);

// ---------- So-what band ----------
export const SoWhatBand: React.FC<{ children: React.ReactNode; at: number; top?: number; label?: string }> = ({ children, at, top = zone.soWhat.top, label = "So what for The Veedu:" }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: 96, right: 96, top, height: zone.soWhat.bottom - zone.soWhat.top, display: "flex", alignItems: "center",
      background: color.terra10, borderLeft: `8px solid ${color.terraDeep}`, borderRadius: `0 ${radius.chip}px ${radius.chip}px 0`, padding: "0 32px", ...enter(frame, at) }}>
      <div style={text(type.body, { color: color.ink, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" })}>
        <span style={{ color: color.terraDeep, fontWeight: 700 }}>{label} </span>{children}
      </div>
    </div>
  );
};

// ---------- cards ----------
export const StatCard: React.FC<{ value: number; format: (n: number) => string; label: string; source: string; at: number; estimate?: boolean; width: number; size?: number }> = ({ value, format, label, source, at, estimate, width, size = 72 }) => {
  const frame = useCurrentFrame();
  const v = interpolate(frame, [at, at + motion.countUp], [0, value], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <div style={{ width, background: color.surface, border: `${border}px ${estimate ? "dashed" : "solid"} ${estimate ? color.goldDeep : color.mist}`, borderRadius: radius.card, padding: 24, ...enter(frame, at) }}>
      <div style={text({ ...type.display, size }, { color: color.teal, whiteSpace: "nowrap" })}>{format(v)}</div>
      <div style={text(type.body, { color: color.ink, marginTop: 8 })}>{label}</div>
      <div style={{ display: "flex", gap: 12, alignItems: "center", marginTop: 12 }}>{estimate ? <EstimateChip /> : null}<SourceTag>{source}</SourceTag></div>
    </div>
  );
};

export const PersonaCard: React.FC<{ initials: string; name: string; jtbd: string; pain: string; width: number; at: number }> = ({ initials, name, jtbd, pain, width, at }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ width, background: color.surface, border: `${border}px solid ${color.mist}`, borderRadius: radius.card, overflow: "hidden", ...enter(frame, at) }}>
      <div style={{ padding: 24 }}>
        <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
          <div style={{ width: 64, height: 64, borderRadius: "50%", background: color.teal10, display: "grid", placeItems: "center", ...text(type.h3, { color: color.teal }) }}>{initials}</div>
          <div style={text(type.h3, { color: color.ink })}>{name}</div>
        </div>
        <div style={text(type.table, { color: color.ink, marginTop: 16 })}>{jtbd}</div>
      </div>
      <div style={{ background: color.terra10, padding: "12px 24px", ...text(type.table, { color: color.ink }) }}>{pain}</div>
    </div>
  );
};

// ---------- Backwater Route ----------
/** Stop positions along a gentle S-curve, in a box of w × h. */
const stopPoints = (w: number, h: number, pad: number, count: number) =>
  Array.from({ length: count }, (_, i) => ({ x: pad + (i * (w - pad * 2)) / (count - 1), y: h / 2 + Math.sin(i * 1.15) * h * 0.22 }));
const curve = (pts: { x: number; y: number }[]) =>
  pts.reduce((d, p, i) => {
    if (i === 0) return `M ${p.x} ${p.y}`;
    const q = pts[i - 1];
    const dx = (p.x - q.x) / 2;
    return `${d} C ${q.x + dx} ${q.y} ${p.x - dx} ${p.y} ${p.x} ${p.y}`;
  }, "");

/**
 * current: route stop 0–8 (0 = Departure, 8 = Arrival). boatFrom + glide (0–1) animate the boat between stops.
 * variant "mini" = 480 × 80 header map; "full" = scene 3, with labels and the reveal driven by `lit` (stops lit so far).
 */
export const RouteMap: React.FC<{ variant: "mini" | "full"; stops?: readonly { name: string }[]; current: number; boatFrom?: number; glide?: number; lit?: number; width?: number; height?: number }> = ({
  variant, stops = STOPS, current, boatFrom, glide = 1, lit = 7, width, height,
}) => {
  const frame = useCurrentFrame();
  const mini = variant === "mini";
  const w = width ?? (mini ? zone.miniRoute.w : 1728);
  const h = height ?? (mini ? zone.miniRoute.h : 420);
  const pad = mini ? 24 : 120;
  const pts = stopPoints(w, h, pad, stops.length);
  const last = stops.length + 1;
  const r = mini ? 9 : 26;
  const at = (s: number) => (s <= 0 ? { x: pad * 0.25, y: pts[0].y } : s >= last ? { x: w - pad * 0.25, y: pts[pts.length - 1].y } : pts[s - 1]);
  const from = at(boatFrom ?? current);
  const to = at(current);
  const g = interpolate(glide, [0, 1], [0, 1], { ...clamp, easing: EASE });
  const boat = { x: from.x + (to.x - from.x) * g, y: from.y + (to.y - from.y) * g };
  const pulse = 1 + 0.12 * Math.sin((frame / 30) * Math.PI); // slow, soft
  return (
    <svg width={w} height={h} style={{ overflow: "visible" }}>
      <path d={curve([at(0), ...pts, at(last)])} fill="none" stroke={color.teal} strokeWidth={mini ? 3 : 6} strokeLinecap="round" opacity={0.85} />
      {pts.map((p, i) => {
        const n = i + 1;
        const done = n < current;
        const cur = n === current;
        const on = n <= lit;
        return (
          <g key={n} opacity={on ? 1 : 0.35}>
            {cur ? <circle cx={p.x} cy={p.y} r={r * 1.6 * pulse} fill={color.terracotta} opacity={0.18} /> : null}
            <circle cx={p.x} cy={p.y} r={r} fill={cur ? color.terracotta : done ? color.teal : color.cream} stroke={cur ? color.terracotta : done ? color.teal : color.mist} strokeWidth={mini ? 2.5 : 4} />
            {!mini ? (
              <>
                <text x={p.x} y={p.y + 9} textAnchor="middle" style={text(type.table, { fontWeight: 800 })} fill={cur || done ? color.cream : color.mistText}>{n}</text>
                <text x={p.x} y={i % 2 ? p.y - r - 22 : p.y + r + 46} textAnchor="middle" style={text(type.table, { fontWeight: 700 })} fill={cur ? color.terraDeep : color.ink}>{stops[i].name}</text>
              </>
            ) : null}
          </g>
        );
      })}
      <g transform={`translate(${boat.x - (mini ? 14 : 28)}, ${boat.y - (mini ? 30 : 64)})`}><Boat size={mini ? 28 : 56} /></g>
    </svg>
  );
};
