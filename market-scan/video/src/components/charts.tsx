import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, T, alpha, sans, serif } from "../theme";
import { EASE, prog, reveal } from "../anim";
import { MUTED } from "./core";

// ===========================================================================
// DataTable: rows reveal one by one; highlighted row (The Veedu) in terracotta
// ===========================================================================
export type Col = { label: string; width: number; align?: "left" | "center" };
export type Row = { cells: React.ReactNode[]; highlight?: boolean; at?: number };

export const DataTable: React.FC<{
  cols: Col[]; rows: Row[]; start: number; stagger?: number; rowHeight?: number; fontSize?: number;
}> = ({ cols, rows, start, stagger = 14, rowHeight = 52, fontSize = T.small }) => {
  const frame = useCurrentFrame();
  const cell = (c: Col, content: React.ReactNode, i: number, header = false, hl = false) => (
    <div key={i} style={{
      width: c.width, flexShrink: 0, padding: "0 14px", boxSizing: "border-box", textAlign: c.align ?? "left",
      fontWeight: header ? 800 : i === 0 ? 700 : 500, color: header ? C.teal : hl ? C.cream : C.ink,
      whiteSpace: "nowrap", overflow: "hidden", textOverflow: "clip",
    }}>{content}</div>
  );
  return (
    <div style={{ fontFamily: sans, fontSize }}>
      <div style={{ display: "flex", alignItems: "center", height: rowHeight, borderBottom: `3px solid ${C.gold}`, ...reveal(frame, start - 10, 14, 10) }}>
        {cols.map((c, i) => cell(c, c.label, i, true))}
      </div>
      {rows.map((r, ri) => {
        const at = r.at ?? start + ri * stagger;
        return (
          <div key={ri} style={{
            display: "flex", alignItems: "center", height: rowHeight,
            background: r.highlight ? C.terracotta : ri % 2 ? alpha(C.mist, 0.12) : "transparent",
            borderRadius: r.highlight ? 10 : 0, ...reveal(frame, at, 16, 14),
          }}>
            {cols.map((c, i) => cell(c, r.cells[i], i, false, r.highlight))}
          </div>
        );
      })}
    </div>
  );
};

// ===========================================================================
// TwoByTwoMap: positioning map with bubbles and an optional glowing whitespace
// ===========================================================================
export type MapPoint = { label: string; x: number; y: number; r: number; kind: "solid" | "hollow" | "dashed" | "veedu"; labelSide?: "left" | "right" | "top" | "bottom" };

export const TwoByTwoMap: React.FC<{
  width: number; height: number; points: MapPoint[]; xAxis: [string, string]; yAxis: [string, string];
  start: number; stagger?: number; glowAt?: number; glowLabel?: string; glowRect?: [number, number, number, number]; // x0,y0,x1,y1 in 0–10
}> = ({ width, height, points, xAxis, yAxis, start, stagger = 8, glowAt, glowLabel, glowRect = [5, 5, 10, 10] }) => {
  const frame = useCurrentFrame();
  const padL = 10, padB = 56, padT = 10, padR = 10;
  const pw = width - padL - padR, ph = height - padT - padB;
  const X = (v: number) => padL + (v / 10) * pw;
  const Y = (v: number) => padT + ph - (v / 10) * ph;
  const axisP = prog(frame, start - 20, 24);
  const glow = glowAt !== undefined ? prog(frame, glowAt, 30) : 0;
  const pulse = 1 + 0.06 * Math.sin(frame / 12);
  return (
    <svg width={width} height={height} style={{ overflow: "visible", fontFamily: sans }}>
      {/* whitespace quadrant */}
      <rect x={X(glowRect[0])} y={Y(glowRect[3])} width={X(glowRect[2]) - X(glowRect[0])} height={Y(glowRect[1]) - Y(glowRect[3])} rx={18}
        fill={alpha(C.gold, 0.24 * glow)} stroke={alpha(C.gold, 0.95 * glow)} strokeWidth={3} strokeDasharray="10 8" />
      {glowLabel ? (
        <text x={X(glowRect[0]) - 16} y={(Y(glowRect[3]) + Y(glowRect[1])) / 2 + 10} textAnchor="end" fontSize={T.small} fontWeight={800} fill={C.ink} opacity={glow}>{glowLabel}</text>
      ) : null}
      {/* axes */}
      <g opacity={axisP} stroke={C.mist} strokeWidth={2}>
        <line x1={X(0)} y1={Y(5)} x2={X(10)} y2={Y(5)} />
        <line x1={X(5)} y1={Y(0)} x2={X(5)} y2={Y(10)} />
        <rect x={X(0)} y={Y(10)} width={pw} height={ph} fill="none" />
      </g>
      <g opacity={axisP} fontSize={T.small} fill={MUTED} fontWeight={600}>
        <text x={X(0)} y={height - 10}>← {xAxis[0]}</text>
        <text x={X(10)} y={height - 10} textAnchor="end">{xAxis[1]} →</text>
        <text x={X(0) + 16} y={Y(0) - 16}>↓ {yAxis[0]}</text>
        <text x={X(0) + 16} y={Y(10) + 38}>↑ {yAxis[1]}</text>
      </g>
      {points.map((p, i) => {
        const at = p.kind === "veedu" ? (glowAt ?? start) + 20 : start + i * stagger;
        const s = prog(frame, at, 20);
        const cx = X(p.x), cy = Y(p.y);
        const r = p.r * s * (p.kind === "veedu" ? pulse : 1);
        const stroke = p.kind === "veedu" ? C.terracotta : C.teal;
        const fill = p.kind === "solid" ? alpha(C.teal, 0.75) : p.kind === "veedu" ? C.terracotta : alpha(C.cream, 0.6);
        const side = p.labelSide ?? "right";
        const off = p.r + 12;
        const lx = side === "right" ? cx + off : side === "left" ? cx - off : cx;
        const ly = side === "top" ? cy - off - 4 : side === "bottom" ? cy + off + 26 : cy + 10;
        const anchor = side === "right" ? "start" : side === "left" ? "end" : "middle";
        return (
          <g key={p.label} opacity={s}>
            <circle cx={cx} cy={cy} r={Math.max(0, r)} fill={fill} stroke={stroke} strokeWidth={p.kind === "hollow" || p.kind === "dashed" ? 4 : 2}
              strokeDasharray={p.kind === "dashed" ? "8 7" : undefined} />
            <text x={lx} y={ly} textAnchor={anchor} fontSize={T.small} fontWeight={p.kind === "veedu" ? 800 : 700}
              fill={p.kind === "veedu" ? C.terracotta : C.ink}>{p.label}</text>
          </g>
        );
      })}
    </svg>
  );
};

// ===========================================================================
// StrategyCanvasChart: value curves, factors on X, 1–5 on Y
// ===========================================================================
export type Series = { name: string; values: number[]; color: string; dash?: string; width?: number };

export const StrategyCanvasChart: React.FC<{
  width: number; height: number; factors: string[]; series: Series[]; start: number; perSeries?: number;
}> = ({ width, height, factors, series, start, perSeries = 30 }) => {
  const frame = useCurrentFrame();
  const padL = 50, padR = 20, padT = 16, padB = 92;
  const pw = width - padL - padR, ph = height - padT - padB;
  const X = (i: number) => padL + (i / (factors.length - 1)) * pw;
  const Y = (v: number) => padT + ph - ((v - 1) / 4) * ph;
  const gridP = prog(frame, start - 20, 20);
  return (
    <svg width={width} height={height} style={{ overflow: "visible", fontFamily: sans }}>
      <g opacity={gridP}>
        {[1, 2, 3, 4, 5].map((v) => (
          <g key={v}>
            <line x1={padL} x2={padL + pw} y1={Y(v)} y2={Y(v)} stroke={alpha(C.mist, 0.5)} strokeWidth={1.5} />
            <text x={padL - 16} y={Y(v) + 9} textAnchor="end" fontSize={T.small} fill={MUTED}>{v}</text>
          </g>
        ))}
        {factors.map((f, i) => {
          const lines = f.split("\n");
          return (
            <text key={f} x={X(i)} y={padT + ph + 38} textAnchor="middle" fontSize={T.small} fontWeight={600} fill={C.ink}>
              {lines.map((ln, j) => <tspan key={j} x={X(i)} dy={j === 0 ? 0 : 32}>{ln}</tspan>)}
            </text>
          );
        })}
      </g>
      {series.map((s, si) => {
        const p = interpolate(frame, [start + si * perSeries, start + si * perSeries + 40], [0, 1], {
          extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE,
        });
        const pts = s.values.map((v, i) => `${X(i)},${Y(v)}`).join(" ");
        const total = pw * 1.6;
        return (
          <g key={s.name} opacity={p > 0 ? 1 : 0}>
            <polyline points={pts} fill="none" stroke={s.color} strokeWidth={s.width ?? 5} strokeLinejoin="round"
              strokeDasharray={s.dash ?? `${total}`} strokeDashoffset={s.dash ? 0 : total * (1 - p)} opacity={s.dash ? p : 1} />
            {s.values.map((v, i) => (
              <circle key={i} cx={X(i)} cy={Y(v)} r={(s.width ?? 5) + 3} fill={s.color} opacity={p >= (i + 0.5) / s.values.length ? 1 : 0} />
            ))}
          </g>
        );
      })}
    </svg>
  );
};

// ===========================================================================
// Funnel: stacked tiers, widest on top
// ===========================================================================
export type Tier = { name: string; value: React.ReactNode; color: string };

export const Funnel: React.FC<{ tiers: Tier[]; width: number; tierHeight: number; gap?: number; starts: number[] }> = ({
  tiers, width, tierHeight, gap = 14, starts,
}) => {
  const frame = useCurrentFrame();
  const shrink = 0.18;
  return (
    <div style={{ position: "relative", width, height: tiers.length * (tierHeight + gap) }}>
      {tiers.map((t, i) => {
        const topW = width * (1 - shrink * i);
        const botW = width * (1 - shrink * (i + 1));
        const x0 = (width - topW) / 2, x1 = (width - botW) / 2;
        const y = i * (tierHeight + gap);
        const p = prog(frame, starts[i], 22);
        return (
          <div key={t.name} style={{ position: "absolute", left: 0, top: y, width, height: tierHeight, opacity: p, scale: `${0.96 + 0.04 * p}` }}>
            <svg width={width} height={tierHeight} style={{ position: "absolute", inset: 0 }}>
              <polygon points={`${x0},0 ${x0 + topW},0 ${x1 + botW},${tierHeight} ${x1},${tierHeight}`} fill={t.color} />
            </svg>
            <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: C.cream }}>
              <div style={{ fontFamily: sans, fontWeight: 800, fontSize: T.small, letterSpacing: 2 }}>{t.name}</div>
              <div style={{ fontFamily: serif, fontWeight: 600, fontSize: 50, lineHeight: 1.1 }}>{t.value}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

// ===========================================================================
// TreeDiagram: nodes with explicit positions, elbow connectors drawn in
// ===========================================================================
export type TreeNode = { id: string; label: React.ReactNode; x: number; y: number; w: number; h?: number; parent?: string; at: number; tone?: "teal" | "plain" | "gold" | "veedu" };

export const TreeDiagram: React.FC<{ nodes: TreeNode[]; width: number; height: number }> = ({ nodes, width, height }) => {
  const frame = useCurrentFrame();
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
  const H0 = 64;
  return (
    <div style={{ position: "relative", width, height }}>
      <svg width={width} height={height} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        {nodes.filter((n) => n.parent).map((n) => {
          const p = byId[n.parent!];
          const ph = p.h ?? H0;
          const x1 = p.x + p.w / 2, y1 = p.y + ph;
          const x2 = n.x + n.w / 2, y2 = n.y;
          const my = (y1 + y2) / 2;
          const d = `M ${x1} ${y1} L ${x1} ${my} L ${x2} ${my} L ${x2} ${y2}`;
          const len = Math.abs(y2 - y1) + Math.abs(x2 - x1);
          const pr = prog(frame, n.at - 10, 16);
          return <path key={n.id} d={d} fill="none" stroke={C.mist} strokeWidth={3} strokeDasharray={len} strokeDashoffset={len * (1 - pr)} />;
        })}
      </svg>
      {nodes.map((n) => {
        const tone = n.tone ?? "plain";
        const bg = tone === "teal" ? C.teal : tone === "gold" ? alpha(C.gold, 0.18) : tone === "veedu" ? C.terracotta : "#FFFFFF";
        const fg = tone === "teal" || tone === "veedu" ? C.cream : C.ink;
        return (
          <div key={n.id} style={{
            position: "absolute", left: n.x, top: n.y, width: n.w, height: n.h ?? H0, boxSizing: "border-box",
            background: bg, color: fg, border: `2px solid ${tone === "gold" ? C.gold : tone === "plain" ? alpha(C.mist, 0.9) : bg}`,
            borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center",
            fontFamily: sans, fontWeight: 700, fontSize: T.small, lineHeight: 1.15, padding: "0 10px",
            ...reveal(frame, n.at, 16, 12),
          }}>{n.label}</div>
        );
      })}
    </div>
  );
};

// ===========================================================================
// TileGrid: equal tiles revealed in order; optional focus index highlights one
// ===========================================================================
export const TileGrid: React.FC<{
  cols: number; gap?: number; width: number; height: number; starts: number[]; focus?: number;
  tiles: React.ReactNode[]; tileStyle?: (i: number, focused: boolean) => React.CSSProperties;
}> = ({ cols, gap = 18, width, height, starts, tiles, focus, tileStyle }) => {
  const frame = useCurrentFrame();
  const rows = Math.ceil(tiles.length / cols);
  const tw = (width - gap * (cols - 1)) / cols;
  const th = (height - gap * (rows - 1)) / rows;
  return (
    <div style={{ position: "relative", width, height }}>
      {tiles.map((t, i) => {
        const focused = focus === i;
        return (
          <div key={i} style={{
            position: "absolute", left: (i % cols) * (tw + gap), top: Math.floor(i / cols) * (th + gap), width: tw, height: th,
            boxSizing: "border-box", borderRadius: 16, background: "#FFFFFF",
            border: `2px solid ${focused ? C.teal : alpha(C.mist, 0.8)}`,
            ...reveal(frame, starts[i] ?? 0, 18, 16), ...(tileStyle ? tileStyle(i, focused) : {}),
          }}>{t}</div>
        );
      })}
    </div>
  );
};
