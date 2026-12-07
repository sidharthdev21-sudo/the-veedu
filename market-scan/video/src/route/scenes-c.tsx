// Scenes 13–21: Stop 5 (part 2), Stop 6 (Ourselves), Stop 7 (The way forward), Arrival.
import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { color, type, grid, border, radius, motion } from "../design/tokens";
import { text, RoofMark, Veedu, SourceTag, EstimateChip, OTTag, Boat } from "../design/components";
import { malayalam } from "../theme";
import { facts as f, fmtInt, roundCr, sizing } from "../data/market";
import { SOURCES } from "../scenes/s17-21";
import { FrameworkScene, Header, SceneFade, Wave, useBeat, useBlock, useScene } from "./Shell";
import { Card, Palm, useEnter, useProg } from "./ui";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// ---------------------------------------------------------------------------
// 13. Positioning map
// ---------------------------------------------------------------------------
type Kind = "solid" | "hollow" | "dashed" | "veedu";
const POINTS: { label: string; x: number; y: number; r: number; kind: Kind; side: "l" | "r" | "t"; group: "big" | "official" | "social" | "veedu" }[] = [
  { label: "Booking.com", x: 1.4, y: 2.2, r: 30, kind: "solid", side: "r", group: "big" },
  { label: "MakeMyTrip", x: 3.4, y: 3.4, r: 26, kind: "solid", side: "r", group: "big" },
  { label: "OYO", x: 2.6, y: 0.9, r: 20, kind: "solid", side: "r", group: "big" },
  { label: "Airbnb", x: 1.6, y: 5.4, r: 42, kind: "solid", side: "r", group: "big" },
  { label: "Instagram + WhatsApp", x: 6.2, y: 7.8, r: 30, kind: "dashed", side: "l", group: "social" },
  { label: "Kerala Tourism list", x: 8.8, y: 5.9, r: 28, kind: "hollow", side: "l", group: "official" },
  { label: "The Veedu", x: 9.2, y: 9.0, r: 26, kind: "veedu", side: "l", group: "veedu" },
];
const MW = 1144, MH = 460;
const Bubble: React.FC<{ kind: Kind; r: number }> = ({ kind, r }) => (
  <circle r={r} fill={kind === "solid" ? color.teal : kind === "veedu" ? color.terracotta : color.cream}
    stroke={kind === "veedu" ? color.terracotta : color.teal} strokeWidth={kind === "solid" || kind === "veedu" ? 2 : 4}
    strokeDasharray={kind === "dashed" ? "8 6" : undefined} opacity={kind === "solid" ? 0.85 : 1} />
);
export const S13Positioning: React.FC = () => {
  const beat = useBeat();
  const e = useEnter();
  const p = useProg();
  const axes = beat("Left to right", 20);
  const yAxis = beat("Bottom to top", 80);
  const big = beat("big platforms", 140);
  const official = beat("official lists", 190);
  const social = big + 20;
  const corner = beat("top-right corner", 300);
  const lands = beat("That's where", 450);
  const at = (g: string) => (g === "big" ? big : g === "official" ? official : g === "social" ? social : lands);
  const X = (x: number) => 40 + (x / 10) * (MW - 80);
  const Y = (y: number) => MH - 40 - (y / 10) * (MH - 80);
  return (
    <FrameworkScene framework="Positioning map" finding="The top-right corner is empty" why="where is the space customers value that nobody owns?"
      soWhat="own the empty top-right corner." soWhatAt={lands + 20}>
      <svg width={MW} height={MH} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <rect x={X(5)} y={Y(10)} width={X(10) - X(5)} height={Y(5) - Y(10)} fill={color.terra10} opacity={p(corner, 24)} rx={12} />
        <line x1={X(0)} y1={Y(5)} x2={X(10)} y2={Y(5)} stroke={color.mist} strokeWidth={3} opacity={p(axes)} />
        <line x1={X(5)} y1={Y(0)} x2={X(5)} y2={Y(10)} stroke={color.mist} strokeWidth={3} opacity={p(yAxis)} />
        <text x={X(0)} y={Y(5) + 34} style={text(type.table)} fill={color.mistText} opacity={p(axes)}>← Generic</text>
        <text x={X(10)} y={Y(5) + 34} textAnchor="end" style={text(type.table)} fill={color.mistText} opacity={p(axes)}>Kerala-specialised →</text>
        <text x={X(5) + 12} y={Y(10) + 6} style={text(type.table)} fill={color.mistText} opacity={p(yAxis)}>↑ Authentic home</text>
        <text x={X(5) + 12} y={Y(0) + 6} style={text(type.table)} fill={color.mistText} opacity={p(yAxis)}>↓ Hotel-like</text>
        {POINTS.map((pt) => {
          const a = at(pt.group);
          const o = p(a, 14);
          const lx = pt.side === "l" ? -pt.r - 12 : pt.r + 12;
          return (
            <g key={pt.label} transform={`translate(${X(pt.x)}, ${Y(pt.y) - (1 - o) * 30})`} opacity={o}>
              <Bubble kind={pt.kind} r={pt.r} />
              <text x={lx} y={9} textAnchor={pt.side === "l" ? "end" : "start"} style={text(type.table, { fontWeight: pt.kind === "veedu" ? 800 : 700 })}
                fill={pt.kind === "veedu" ? color.terraDeep : color.ink}>{pt.label}</text>
            </g>
          );
        })}
      </svg>
      <div style={{ position: "absolute", left: 1192, top: 0, width: 536, display: "flex", flexDirection: "column", gap: 18 }}>
        {([["solid", "Big platforms: bookable, hotel-like"], ["hollow", "Official list: no booking"], ["dashed", "Social: no protection"], ["veedu", "The Veedu: Kerala, authentic, bookable"]] as const).map(([k, t], i) => (
          <div key={k} style={{ display: "flex", gap: 14, alignItems: "center", ...e([big, official, social, lands][i]) }}>
            <svg width={44} height={44} style={{ flexShrink: 0 }}><g transform="translate(22,22)"><Bubble kind={k} r={17} /></g></svg>
            <span style={text(type.table, { color: k === "veedu" ? color.terraDeep : color.ink, fontWeight: k === "veedu" ? 800 : 500 })}>{t}</span>
          </div>
        ))}
        <SourceTag style={{ marginTop: 10, ...e(axes) }}>Qualitative positions, author's judgement, Dec 2026</SourceTag>
      </div>
    </FrameworkScene>
  );
};

// ---------------------------------------------------------------------------
// 14. Strategy canvas + ERRC (dense, two beats)
// ---------------------------------------------------------------------------
const FACTORS = ["Inventory", "Brand", "Booking ease", "Verified homes", "Kerala curation", "Local experiences", "Host support"];
const LINES = [
  { name: "Big travel sites", values: [5, 5, 5, 1, 1, 2, 1], stroke: color.mistText, dash: undefined as string | undefined, w: 4 },
  { name: "Kerala Tourism list", values: [2, 2, 1, 5, 4, 2, 2], stroke: color.teal, dash: "14 10", w: 4 },
  { name: "The Veedu", values: [2, 1, 4, 5, 5, 5, 5], stroke: color.terracotta, dash: undefined, w: 6 },
];
const ERRC = [
  { k: "Eliminate", word: "Eliminate", items: ["Hotel clutter"], bg: color.surface, fg: color.ink },
  { k: "Reduce", word: "Reduce", items: ["Commission (test 10–15%)", "Geography: one cluster first"], bg: color.surface, fg: color.ink },
  { k: "Raise", word: "Raise", items: ["Trust: every home visited"], bg: color.green10, fg: color.greenDeep },
  { k: "Create", word: "Create", items: ["Kerala Certified Homestay badge", "Stay + experience bundles", "Monsoon collection for Gulf families"], bg: color.terra10, fg: color.terraDeep },
];
export const S14Canvas: React.FC = () => {
  const frame = useCurrentFrame();
  const beat = useBeat();
  const block = useBlock();
  const e = useEnter();
  const p = useProg();
  const others = beat("Blue Ocean", 40);
  const veedu = beat("scores high", 200);
  const errc = block(1, 450);
  const ats = ERRC.map((x, i) => beat(x.word, errc + 40 + i * 60, errc));
  const so = beat("monsoon collection", errc + 300, errc) + 50;
  const cw = 1380, ch = 400, x0 = 170;
  const X = (i: number) => x0 + (i * (cw - x0 - 40)) / (FACTORS.length - 1);
  const Y = (v: number) => 30 + ((5 - v) / 4) * (ch - 140);
  const out = interpolate(frame, [errc - motion.exit, errc], [1, 0], clamp);
  return (
    <FrameworkScene dense framework="Strategy canvas + ERRC" finding="Compete on a different curve" why="how do we stand out instead of copying?"
      soWhat="compete on trust, curation and experiences, not breadth." soWhatAt={so}>
      {out > 0 ? (
        <div style={{ position: "absolute", inset: 0, opacity: out }}>
          <svg width={1728} height={560}>
            {[1, 3, 5].map((v) => (
              <g key={v}>
                <line x1={x0} x2={cw} y1={Y(v)} y2={Y(v)} stroke={color.mist} strokeWidth={1.5} opacity={0.6} />
                <text x={x0 - 20} y={Y(v) + 9} textAnchor="end" style={text(type.table)} fill={color.mistText}>{v === 5 ? "High" : v === 1 ? "Low" : "Mid"}</text>
              </g>
            ))}
            {FACTORS.map((ft, i) => (
              <text key={ft} x={X(i)} y={ch - 44} textAnchor="middle" style={text(type.table, { fontWeight: 700 })} fill={color.ink}>
                {ft.split(" ").map((w, k) => <tspan key={k} x={X(i)} dy={k ? 32 : 0}>{w}</tspan>)}
              </text>
            ))}
            {LINES.map((l, li) => {
              const d = l.values.map((v, i) => `${i ? "L" : "M"} ${X(i)} ${Y(v)}`).join(" ");
              const prog = p(li === 2 ? veedu : others + li * 20, 30);
              const last = { x: X(FACTORS.length - 1), y: Y(l.values[l.values.length - 1]) };
              return (
                <g key={l.name} opacity={prog > 0 ? 1 : 0}>
                  {l.dash ? <path d={d} fill="none" stroke={l.stroke} strokeWidth={l.w} strokeDasharray={l.dash} opacity={prog} />
                    : <path d={d} fill="none" stroke={l.stroke} strokeWidth={l.w} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - prog} />}
                  {l.values.map((v, i) => <circle key={i} cx={X(i)} cy={Y(v)} r={li === 2 ? 9 : 7} fill={l.stroke} opacity={prog} />)}
                  <text x={last.x + 24} y={last.y + 9 + (li === 0 ? 0 : li === 1 ? 0 : 0)} style={text(type.table, { fontWeight: 800 })} fill={li === 2 ? color.terraDeep : l.stroke} opacity={prog}>{l.name}</text>
                </g>
              );
            })}
          </svg>
          <SourceTag style={{ position: "absolute", left: 0, top: 410 }}>Scores 1–5: author's qualitative judgement, Dec 2026 · lines differ by weight and dash, not colour alone</SourceTag>
        </div>
      ) : null}
      {frame >= errc - 2
        ? ERRC.map((x, i) => (
            <div key={x.k} style={{ position: "absolute", left: (i % 2) * 876, top: Math.floor(i / 2) * 252, width: 852, height: 236, boxSizing: "border-box", background: x.bg,
              border: `${border}px solid ${x.k === "Create" ? color.terracotta : color.mist}`, borderRadius: radius.card, padding: "18px 28px", ...e(ats[i]) }}>
              <div style={text(type.h3, { color: x.fg })}>{x.k}</div>
              {x.items.map((it) => <div key={it} style={text(type.table, { color: color.ink, marginTop: 8 })}>• {it}</div>)}
            </div>
          ))
        : null}
    </FrameworkScene>
  );
};

// ---------------------------------------------------------------------------
// 15. SWOT
// ---------------------------------------------------------------------------
const SWOT = [
  { k: "Strengths", word: "Strengths", mark: "S +", items: ["Based in Kochi", "Live web prototype", "Sharp Kerala-only focus"], bg: color.surface, fg: color.teal },
  { k: "Weaknesses", word: "Weaknesses", mark: "W −", items: ["No inventory", "No reviews", "No payments yet"], bg: color.surface, fg: color.ink },
  { k: "Opportunities", word: "Opportunities", mark: "O ▲", items: ["Record demand", `~${fmtInt(f.totalHomestays.value)} homestays vs ~${fmtInt(f.classifiedHomestays.value)} classified*`, "Monsoon travel"], bg: color.green10, fg: color.greenDeep },
  { k: "Threats", word: "Threats", mark: "T ▼", items: ["Deep-pocketed platforms", "Guests booking hosts directly", "Climate shocks"], bg: color.terra10, fg: color.terraDeep },
];
export const S15Swot: React.FC = () => {
  const beat = useBeat();
  const e = useEnter();
  const ats = SWOT.map((x, i) => beat(x.word, 40 + i * 120));
  return (
    <FrameworkScene framework="SWOT" finding="Local edge, but zero inventory" why="what do we bring, and what could stop us?"
      soWhat="lead with local trust; fix inventory first." soWhatAt={beat("climate", 520) + 40}>
      {SWOT.map((x, i) => (
        <div key={x.k} style={{ position: "absolute", left: (i % 2) * 876, top: Math.floor(i / 2) * 222, width: 852, height: 206, boxSizing: "border-box", background: x.bg,
          border: `${border}px solid ${color.mist}`, borderRadius: radius.card, padding: "16px 28px", ...e(ats[i]) }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={text(type.h3, { color: x.fg })}>{x.k}</span>
            <span style={text(type.h3, { color: x.fg })}>{x.mark}</span>
          </div>
          {x.items.map((it) => <div key={it} style={text(type.table, { color: color.ink, marginTop: 6 })}>• {it}</div>)}
        </div>
      ))}
      <SourceTag style={{ position: "absolute", left: 0, top: 446 }}>* secondary research: ~6,000 operating (Onmanorama, unofficial) vs ~1,800 classified</SourceTag>
    </FrameworkScene>
  );
};

// ---------------------------------------------------------------------------
// 16. TOWS
// ---------------------------------------------------------------------------
const TOWS = [
  { k: "SO", t: "Strengths × Opportunities", word: "official homestay list", s: "Launch Kerala Certified Homestays from the official list" },
  { k: "ST", t: "Strengths × Threats", word: "Hold payment", s: "Hold payment until check-in, so staying on the platform pays" },
  { k: "WO", t: "Weaknesses × Opportunities", word: "WhatsApp concierge", s: "Prove demand with a WhatsApp concierge before payments" },
  { k: "WT", t: "Weaknesses × Threats", word: "compliant", s: "List only compliant homes, from day one" },
];
export const S16Tows: React.FC = () => {
  const beat = useBeat();
  const e = useEnter();
  const ats = TOWS.map((x, i) => beat(x.word, 60 + i * 110));
  return (
    <FrameworkScene framework="TOWS" finding="Four moves for year one" why="which moves come out of the SWOT?"
      soWhat="four concrete moves, all testable in year one." soWhatAt={beat("day one", 460) + 30}>
      {TOWS.map((x, i) => (
        <div key={x.k} style={{ position: "absolute", left: (i % 2) * 876, top: Math.floor(i / 2) * 236, width: 852, height: 220, boxSizing: "border-box",
          background: i === 0 ? color.teal10 : color.surface, border: `${border}px solid ${i === 0 ? color.teal : color.mist}`, borderRadius: radius.card, padding: "18px 28px", ...e(ats[i]) }}>
          <div style={{ display: "flex", gap: 16, alignItems: "baseline" }}>
            <span style={text(type.h3, { color: color.teal })}>{x.k}</span>
            <span style={text(type.table, { color: color.mistText, fontWeight: 700 })}>{x.t}</span>
          </div>
          <div style={text(type.body, { color: color.ink, marginTop: 12 })}>{x.s}</div>
        </div>
      ))}
    </FrameworkScene>
  );
};

// ---------------------------------------------------------------------------
// 17. Beachhead: the Ernakulam cluster
// ---------------------------------------------------------------------------
const LON0 = 76.1, LAT1 = 10.2, S = 1700;
const MAPW = 600, MAPH = 430;
const P = (lat: number, lon: number) => [(lon - LON0) * S, (LAT1 - lat) * S] as const;
const PINS: { name: string; word: string; lat: number; lon: number; dx: number; dy: number; anchor: "start" | "middle" | "end"; airport?: boolean }[] = [
  { name: "Kochi", word: "Kochi,", lat: 9.981, lon: 76.285, dx: 20, dy: 9, anchor: "start" },
  { name: "Fort Kochi", word: "Fort Kochi", lat: 9.965, lon: 76.242, dx: -20, dy: 9, anchor: "end" },
  { name: "Cherai beach", word: "Cherai", lat: 10.142, lon: 76.178, dx: 4, dy: 42, anchor: "middle" },
  { name: "North Paravur", word: "North Paravur", lat: 10.151, lon: 76.215, dx: 40, dy: -20, anchor: "middle" },
  { name: "Varapuzha", word: "Varapuzha", lat: 10.069, lon: 76.277, dx: 20, dy: 9, anchor: "start" },
  { name: "Kadamakudy islands", word: "Kadamakudy", lat: 10.057, lon: 76.25, dx: 0, dy: 42, anchor: "middle" },
  { name: "Airport", word: "airport", lat: 10.152, lon: 76.392, dx: 0, dy: -22, anchor: "middle", airport: true },
];
export const S17Beachhead: React.FC = () => {
  const beat = useBeat();
  const block = useBlock();
  const e = useEnter();
  const p = useProg();
  const cluster = beat("Ernakulam cluster", 40);
  const ats = PINS.map((x, i) => beat(x.word, cluster + 20 + i * 25, cluster));
  const statement = block(1, 400);
  const coast = [P(10.2, 76.165), P(10.14, 76.172), P(10.05, 76.2), P(9.97, 76.228), P(9.9, 76.24)];
  const sea = `M 0 0 L ${coast.map((c) => `${c[0]} ${c[1]}`).join(" L ")} L 0 ${MAPH} Z`;
  const river = `M ${P(10.185, 76.43).join(" ")} Q ${P(10.12, 76.33).join(" ")} ${P(10.1, 76.27).join(" ")} T ${P(10.14, 76.19).join(" ")}`;
  return (
    <FrameworkScene framework="Right to win + beachhead" finding="Start in the Ernakulam cluster" why="where do we start, and why can we win there?"
      soWhat="one dense cluster, minutes from the airport." soWhatAt={statement + 120}>
      <svg width={MAPW} height={MAPH} style={{ position: "absolute", left: 0, top: 0, background: color.surface, borderRadius: radius.card, border: `${border}px solid ${color.mist}`, overflow: "hidden" }}>
        <path d={sea} fill={color.teal10} />
        <path d={river} fill="none" stroke={color.teal} strokeWidth={6} strokeLinecap="round" opacity={0.4} />
        <text x={12} y={200} style={text(type.table, { fontWeight: 700 })} fill={color.teal}>Arabian Sea</text>
        <ellipse cx={P(10.065, 76.28)[0]} cy={P(10.065, 76.28)[1]} rx={230} ry={190} fill="none" stroke={color.terracotta} strokeWidth={3} strokeDasharray="12 9" opacity={p(cluster, 24)} />
        {PINS.map((x, i) => {
          const [px, py] = P(x.lat, x.lon);
          const o = p(ats[i], 14);
          return (
            <g key={x.name} opacity={o}>
              {x.airport ? <rect x={px - 11} y={py - 11 - (1 - o) * 20} width={22} height={22} rx={4} fill={color.ink} />
                : <circle cx={px} cy={py - (1 - o) * 20} r={11} fill={color.teal} stroke={color.surface} strokeWidth={3} />}
              <text x={px + x.dx} y={py + x.dy} textAnchor={x.anchor} style={text(type.table, { fontWeight: 700 })} fill={color.ink}>{x.name}</text>
            </g>
          );
        })}
      </svg>
      <SourceTag style={{ position: "absolute", left: 0, top: 436 }}>Stylised; positions approximate</SourceTag>
      <div style={{ position: "absolute", left: 648, top: 0, width: 1080 }}>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap", ...e(cluster) }}>
          {[<>SAM ≈ ₹{roundCr(sizing.sam)} Cr <EstimateChip /></>, <>#1 for foreign visitors</>, <>{(f.ekmDomestic.value / 1e6).toFixed(2)}M domestic visits</>].map((c, i) => (
            <span key={i} style={text(type.table, { color: color.teal, fontWeight: 700, background: color.teal10, borderRadius: 999, padding: "6px 20px", display: "inline-flex", gap: 10, alignItems: "center" })}>{c}</span>
          ))}
        </div>
        <SourceTag style={{ marginTop: 8, ...e(cluster) }}>Kerala Tourism Statistics 2025 · SAM: author's estimate</SourceTag>
        <Card tone="veedu" style={{ marginTop: 28, ...e(statement) }}>
          <div style={text(type.body, { color: color.ink })}>
            For travellers who want an authentic, safe Kerala stay, <Veedu size={36} /> is the Kerala-only home of verified, owner-hosted stays.
          </div>
        </Card>
      </div>
    </FrameworkScene>
  );
};

// ---------------------------------------------------------------------------
// 18. KPI tree + Go / No-Go
// ---------------------------------------------------------------------------
const Node: React.FC<{ x: number; y: number; w: number; label: string; at: number; top?: boolean }> = ({ x, y, w, label, at, top }) => {
  const e = useEnter();
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: 64, boxSizing: "border-box", display: "grid", placeItems: "center", borderRadius: 12,
      background: top ? color.teal : color.surface, border: `${border}px solid ${top ? color.teal : color.mist}`, ...text(type.table, { color: top ? color.cream : color.ink, fontWeight: 800 }), ...e(at) }}>{label}</div>
  );
};
export const S18Kpi: React.FC = () => {
  const beat = useBeat();
  const block = useBlock();
  const e = useEnter();
  const p = useProg();
  const rev = beat("Revenue", 30);
  const bk = beat("Bookings are", 120);
  const along = beat("Alongside", 200);
  const go = beat("means go", 400, block(1, 300));
  const nogo = beat("pivot", 500, block(1, 300));
  const lines: [number, number, number, number, number][] = [
    [572, 64, 180, 120, rev + 10], [572, 64, 572, 120, rev + 10], [572, 64, 964, 120, rev + 10],
    [180, 184, 80, 240, bk], [180, 184, 290, 240, bk],
  ];
  return (
    <FrameworkScene framework="KPI tree + Go / No-Go" finding="Clear rules for go or pivot" why="how will we know it works, and when do we stop?"
      soWhat="decide at month 3, against numbers set today." soWhatAt={nogo + 60}>
      <svg width={1144} height={460} style={{ position: "absolute", left: 0, top: 0 }}>
        {lines.map(([a, b, c, d, at], i) => <line key={i} x1={a} y1={b} x2={c} y2={d} stroke={color.mist} strokeWidth={3} opacity={p(at)} />)}
      </svg>
      <Node x={372} y={0} w={400} label="Revenue" at={rev} top />
      <Node x={30} y={120} w={300} label="Bookings" at={rev + 10} />
      <Node x={422} y={120} w={300} label="× Booking value" at={rev + 20} />
      <Node x={814} y={120} w={300} label="× Take rate" at={rev + 30} />
      <Node x={0} y={240} w={170} label="Visitors" at={bk} />
      <Node x={190} y={240} w={210} label="× Conversion" at={bk + 8} />
      <Card style={{ position: "absolute", left: 0, top: 340, width: 1120, padding: "14px 24px", ...e(along) }}>
        <div style={text(type.table, { color: color.ink })}><b>Alongside:</b> active hosts · occupancy · acquisition cost · rating above 4.5</div>
      </Card>
      <div style={{ position: "absolute", left: 1168, top: 0, width: 560 }}>
        <div style={{ boxSizing: "border-box", border: `${border * 2}px solid ${color.greenDeep}`, background: color.green10, borderRadius: radius.card, padding: "18px 24px", ...e(go) }}>
          <div style={text(type.h3, { color: color.greenDeep })}>✓ GO</div>
          <div style={text(type.table, { color: color.ink, marginTop: 6 })}>50 hosts and 200 bookings within 3 months of beta</div>
        </div>
        <div style={{ boxSizing: "border-box", border: `${border * 2}px dashed ${color.terraDeep}`, background: color.terra10, borderRadius: radius.card, padding: "18px 24px", marginTop: 20, ...e(nogo) }}>
          <div style={text(type.h3, { color: color.terraDeep })}>✗ PIVOT</div>
          <div style={text(type.table, { color: color.ink, marginTop: 6 })}>Under 20 hosts or 50 bookings → a booking engine for homestays</div>
        </div>
        <SourceTag style={{ marginTop: 14, ...e(go) }}>Targets: Sid's decision rules</SourceTag>
      </div>
    </FrameworkScene>
  );
};

// ---------------------------------------------------------------------------
// 19. Key risks
// ---------------------------------------------------------------------------
const RISKS = [
  { r: "Too few hosts", word: "Too few hosts", m: "Partner with Kerala Tourism and host associations; waive early commissions" },
  { r: "Weak demand", word: "Weak demand", m: "Target interstate and Gulf travellers" },
  { r: "Giant competitors", word: "Giant competitors", m: "Own the authenticity niche" },
  { r: "Regulation", word: "Regulation", m: "List only compliant homes" },
  { r: "Quality", word: "Quality", m: "Visit every home in person" },
];
export const S19Risks: React.FC = () => {
  const beat = useBeat();
  const e = useEnter();
  const ats = RISKS.map((x, i) => beat(x.word, 60 + i * 90));
  return (
    <FrameworkScene framework="Key risks" finding="Every risk has an answer" why="what could break this, and what do we do about it?"
      soWhat="every risk has an owner and an answer." soWhatAt={beat("in person", 520) + 30}>
      {RISKS.map((x, i) => (
        <div key={x.r} style={{ position: "absolute", left: 0, top: i * 90, width: 1728, height: 78, display: "flex", alignItems: "center", gap: 24, ...e(ats[i]) }}>
          <div style={{ width: 420, height: 72, boxSizing: "border-box", display: "flex", alignItems: "center", gap: 14, padding: "0 20px", borderRadius: 12,
            background: color.terra10, border: `${border}px solid ${color.terraDeep}` }}>
            <OTTag kind="T" />
            <span style={text(type.table, { color: color.ink, fontWeight: 800 })}>{x.r}</span>
          </div>
          <span style={text(type.h3, { color: color.gold })}>→</span>
          <span style={text(type.table, { color: color.ink })}>{x.m}</span>
        </div>
      ))}
    </FrameworkScene>
  );
};

// ---------------------------------------------------------------------------
// 20. Outro (Arrival)
// ---------------------------------------------------------------------------
export const S20Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const beat = useBeat();
  const block = useBlock();
  const e = useEnter();
  const p = useProg();
  const { dur } = useScene();
  const boatX = interpolate(frame, [0, dur - 40], [-80, 900], { ...clamp });
  return (
    <SceneFade bg={color.deep}>
      <Palm x={-40} y={560} s={1.2} opacity={0.45 * p(0, 40)} />
      <Palm x={1640} y={600} s={1.05} flip opacity={0.45 * p(0, 40)} />
      <AbsoluteFill style={{ alignItems: "center" }}>
        <div style={text(type.h2, { color: color.cream, marginTop: 120, ...e(beat("Kerala doesn't", 12)) })}>Kerala doesn't need another travel site.</div>
        <div style={text(type.h1, { color: color.gold, marginTop: 16, ...e(block(1, 90)) })}>It needs a trusted way home.</div>
        <div style={{ display: "flex", alignItems: "center", gap: 24, marginTop: 56, ...e(block(2, 160)) }}>
          <RoofMark size={96} />
          <span style={text({ ...type.display, family: "serif", weight: 600, size: 112 }, { color: color.terracotta })}>The Veedu</span>
          <span style={{ fontFamily: malayalam, fontSize: 56, color: color.gold }}>വീട്</span>
        </div>
        <div style={text(type.h3, { color: color.cream, marginTop: 16, ...e(beat("Your home", 200)) })}>Your home in Kerala.</div>
        <div style={text(type.h3, { color: color.gold, marginTop: 32, ...e(beat("Your home", 200) + 20) })}>sidharthdev21-sudo.github.io/the-veedu</div>
        <div style={text(type.table, { color: color.mist, marginTop: 12, ...e(beat("Your home", 200) + 30) })}>Product case study by Sid</div>
      </AbsoluteFill>
      <div style={{ position: "absolute", left: boatX, top: 990 }}><Boat size={64} /></div>
      <Wave tone="dark" />
    </SceneFade>
  );
};

// ---------------------------------------------------------------------------
// 21. Sources (no voiceover)
// ---------------------------------------------------------------------------
export const S21Sources: React.FC = () => {
  const e = useEnter();
  const half = Math.ceil(SOURCES.length / 2);
  return (
    <SceneFade bg={color.cream}>
      <Header eyebrow="Arrival · Sources" finding="Where the numbers come from" why="every figure on screen, and how sure we are of it" />
      <div style={{ position: "absolute", left: grid.margin, top: 300, display: "flex", gap: 48 }}>
        {[SOURCES.slice(0, half), SOURCES.slice(half)].map((c, ci) => (
          <div key={ci} style={{ width: 840, display: "flex", flexDirection: "column", gap: 12 }}>
            {c.map((s, i) => (
              <div key={s} style={{ display: "flex", gap: 14, ...text(type.table, { color: color.ink }), ...e(6 + (ci * half + i) * 3) }}>
                <span style={{ color: color.goldDeep, fontWeight: 800, width: 34 }}>{ci * half + i + 1}</span>{s}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: grid.margin, top: 790, width: 1728, ...text(type.table, { color: color.mistText }), ...e(40) }}>
        “est.” and qualitative scores are the author's. “Secondary research” figures are unconfirmed. Company names are for comparison only. Total visits 2025: {fmtInt(f.totalVisits.value)}.
      </div>
      <Wave />
    </SceneFade>
  );
};
