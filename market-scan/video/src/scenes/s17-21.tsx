import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C, T, alpha, sans, serif, threat } from "../theme";
import { prog, reveal } from "../anim";
import { Chip, KasavuRule, MUTED, SceneFrame, Veedu, Wordmark } from "../components/core";
import { PalmLayer } from "../components/Backdrop";
import { TreeDiagram, TreeNode } from "../components/charts";
import { facts as f, fmtInt } from "../data/market";
import type { SceneProps } from "./s01-04";

export const CTA_URL = "sidharthdev21-sudo.github.io/the-veedu";
export const TAGLINE = "Your home in Kerala.";
export const CREDIT = "Product case study by Sid";

// ---------------------------------------------------------------------------
// 17. Right to win + beachhead (stylised Ernakulam cluster map)
// ---------------------------------------------------------------------------
const LON0 = 76.1, LAT1 = 10.2, S = 1852; // px per degree (lat and lon roughly equal at 10°N)
export const MAP_W = 640, MAP_H = 500;
const P = (lat: number, lon: number) => [(lon - LON0) * S, (LAT1 - lat) * S] as const;

// dx/dy/anchor place each label so nothing leaves the map or overlaps
const PINS: { name: string; lat: number; lon: number; dx: number; dy: number; anchor: "start" | "middle" | "end"; airport?: boolean }[] = [
  { name: "Cherai beach", lat: 10.142, lon: 76.178, dx: 6, dy: 44, anchor: "middle" },
  { name: "North Paravur", lat: 10.151, lon: 76.215, dx: 40, dy: -20, anchor: "middle" },
  { name: "Kochi airport", lat: 10.152, lon: 76.392, dx: 0, dy: -22, anchor: "middle", airport: true },
  { name: "Varapuzha", lat: 10.069, lon: 76.277, dx: 20, dy: 9, anchor: "start" },
  { name: "Kadamakudy islands", lat: 10.057, lon: 76.25, dx: 0, dy: 42, anchor: "middle" },
  { name: "Kochi city", lat: 9.981, lon: 76.285, dx: 20, dy: 9, anchor: "start" },
  { name: "Fort Kochi", lat: 9.965, lon: 76.242, dx: -20, dy: 9, anchor: "end" },
];

export const BeachheadMap: React.FC = () => {
  const frame = useCurrentFrame();
  const coast = [P(10.2, 76.165), P(10.14, 76.172), P(10.05, 76.2), P(9.97, 76.228), P(9.93, 76.235)];
  const sea = `M 0 0 L ${coast.map((c) => `${c[0]} ${c[1]}`).join(" L ")} L 0 ${MAP_H} Z`;
  const river = `M ${P(10.185, 76.43).join(" ")} Q ${P(10.12, 76.33).join(" ")} ${P(10.1, 76.27).join(" ")} T ${P(10.14, 76.19).join(" ")}`;
  const lake = `M ${P(9.995, 76.3).join(" ")} Q ${P(9.96, 76.32).join(" ")} ${P(9.93, 76.335).join(" ")}`;
  return (
    <svg width={MAP_W} height={MAP_H} style={{ overflow: "hidden", borderRadius: 18, background: "#FFFFFF", border: `2px solid ${alpha(C.mist, 0.7)}` }}>
      <path d={sea} fill={alpha(C.teal, 0.12)} opacity={prog(frame, 6, 20)} />
      <path d={river} fill="none" stroke={alpha(C.teal, 0.45)} strokeWidth={6} strokeLinecap="round" opacity={prog(frame, 14, 20)} />
      <path d={lake} fill="none" stroke={alpha(C.teal, 0.45)} strokeWidth={10} strokeLinecap="round" opacity={prog(frame, 14, 20)} />
      <text x={18} y={40} fontFamily={sans} fontSize={T.small} fill={alpha(C.teal, 0.8)} fontWeight={700}>Arabian Sea</text>
      <ellipse cx={P(10.06, 76.29)[0]} cy={P(10.06, 76.29)[1]} rx={262} ry={206} fill="none" stroke={C.terracotta} strokeWidth={3}
        strokeDasharray="12 9" opacity={prog(frame, 90, 24)} />
      {PINS.map((p, i) => {
        const [x, y] = P(p.lat, p.lon);
        const s = prog(frame, 30 + i * 8, 16);
        return (
          <g key={p.name} opacity={s}>
            {p.airport ? (
              <rect x={x - 11} y={y - 11 - (1 - s) * 20} width={22} height={22} rx={4} fill={C.ink} />
            ) : (
              <circle cx={x} cy={y - (1 - s) * 20} r={11} fill={C.teal} stroke="#FFFFFF" strokeWidth={3} />
            )}
            <text x={x + p.dx} y={y + p.dy} textAnchor={p.anchor} fontFamily={sans} fontSize={T.small} fontWeight={700} fill={C.ink}>{p.name}</text>
          </g>
        );
      })}
    </svg>
  );
};

export const S17Beachhead: React.FC<SceneProps> = ({ dur }) => {
  const frame = useCurrentFrame();
  const beat2 = Math.round(dur * 0.5);
  return (
    <SceneFrame dur={dur} ring="So what" title="Right to win: the Ernakulam beachhead" why="Where do we start, and why can we win there?" contentBottom={890}>
      <div style={{ display: "flex", gap: 54 }}>
        <div style={{ position: "relative", width: MAP_W, height: 520, flexShrink: 0 }}>
          <BeachheadMap />
          <div style={{ fontFamily: sans, fontSize: T.small, color: MUTED, marginTop: 6 }}>Stylised map; positions approximate.</div>
        </div>
        <div style={{ flex: 1, fontFamily: sans, paddingTop: 6 }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, ...reveal(frame, 60, 18) }}>
            <Chip tone="teal">#1 district for foreign visitors</Chip>
            <Chip tone="teal">{(f.ekmDomestic.value / 1e6).toFixed(2)}M domestic visits</Chip>
            <Chip tone="gold">Airport, heritage town, beach, islands</Chip>
          </div>
          <div style={{ fontSize: T.small, color: MUTED, marginTop: 8, ...reveal(frame, 70, 18) }}>Kerala Tourism Statistics 2025</div>
          <div style={{ marginTop: 34, fontFamily: serif, fontSize: 40, lineHeight: 1.32, color: C.ink, ...reveal(frame, 110, 22) }}>
            For travellers who want an authentic, safe Kerala home stay, <Veedu weight={700} /> is the Kerala-only platform of verified,
            owner-hosted homes with local experiences built in.
          </div>
          <div style={{ marginTop: 26, paddingLeft: 22, borderLeft: `6px solid ${C.terracotta}`, fontFamily: sans, fontSize: T.body, lineHeight: 1.35, color: C.ink, ...reveal(frame, beat2, 22) }}>
            Unlike generic OTAs, <b>every home is checked in person and certified.</b>
          </div>
        </div>
      </div>
    </SceneFrame>
  );
};

// ---------------------------------------------------------------------------
// 18. KPI tree + Go / No-Go
// ---------------------------------------------------------------------------
export const S18Kpi: React.FC<SceneProps> = ({ dur }) => {
  const frame = useCurrentFrame();
  const nodes: TreeNode[] = [
    { id: "rev", label: "Revenue", x: 380, y: 0, w: 280, tone: "teal", at: 20 },
    { id: "bk", label: "Bookings", x: 0, y: 130, w: 300, parent: "rev", at: 50 },
    { id: "abv", label: "Avg booking value", x: 370, y: 130, w: 300, parent: "rev", at: 60 },
    { id: "tr", label: `Take rate (${f.takeRate.value}%)`, x: 740, y: 130, w: 300, parent: "rev", at: 70 },
    { id: "vis", label: "Visitors", x: 0, y: 260, w: 140, parent: "bk", at: 100 },
    { id: "cv", label: "Conversion", x: 160, y: 260, w: 180, parent: "bk", at: 110 },
  ];
  const health = ["Active hosts", "Occupancy", "CAC", "Rating ≥ 4.5", "Repeat rate"];
  const cardsAt = Math.round(dur * 0.45);
  return (
    <SceneFrame dur={dur} ring="So what" title="KPI tree and Go / No-Go" why="How will we know it is working, and when to stop?" contentBottom={890}>
      <div style={{ display: "flex", gap: 50 }}>
        <div style={{ position: "relative", width: 1040 }}>
          <TreeDiagram nodes={nodes} width={1040} height={330} />
          {/* operators */}
          {[[320, 147], [690, 147]].map(([x, y], i) => (
            <div key={i} style={{ position: "absolute", left: x, top: y, fontFamily: serif, fontSize: 44, color: C.gold, fontWeight: 700, ...reveal(frame, 80, 14) }}>×</div>
          ))}
          <div style={{ position: "absolute", left: 140, top: 268, fontFamily: serif, fontSize: 36, color: C.gold, fontWeight: 700, ...reveal(frame, 115, 14) }}>×</div>
          <div style={{ marginTop: 20, ...reveal(frame, 140, 18) }}>
            <div style={{ fontFamily: sans, fontSize: T.small, fontWeight: 800, color: C.teal, marginBottom: 10 }}>HEALTH METRICS</div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              {health.map((h, i) => <div key={h} style={reveal(frame, 146 + i * 5, 14, 8)}><Chip tone="gold">{h}</Chip></div>)}
            </div>
          </div>
        </div>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ borderRadius: 16, padding: "18px 24px", background: "#FFFFFF", borderLeft: `10px solid ${C.green}`, fontFamily: sans, ...reveal(frame, cardsAt, 20) }}>
            <div style={{ fontFamily: serif, fontSize: 44, fontWeight: 700, color: C.green }}>Go</div>
            <div style={{ fontSize: T.small, lineHeight: 1.32, color: C.ink }}>≥50 hosts and ≥200 bookings within 3 months of beta; commission revenue &gt; CAC by month 6.</div>
          </div>
          <div style={{ borderRadius: 16, padding: "18px 24px", background: "#FFFFFF", borderLeft: `10px solid ${threat}`, fontFamily: sans, ...reveal(frame, cardsAt + 30, 20) }}>
            <div style={{ fontFamily: serif, fontSize: 44, fontWeight: 700, color: C.terracotta }}>No-Go / pivot</div>
            <div style={{ fontSize: T.small, lineHeight: 1.32, color: C.ink }}>&lt;20 hosts or &lt;50 bookings in 3 months → pivot to a B2B booking engine for Kerala homestays.</div>
          </div>
        </div>
      </div>
    </SceneFrame>
  );
};

// ---------------------------------------------------------------------------
// 19. Key risks
// ---------------------------------------------------------------------------
const RISKS = [
  ["Low host supply", "Partner with Kerala Tourism and HATS; waive the first 5 commissions"],
  ["Weak demand", "Target interstate and Gulf NRI audiences"],
  ["OTA competition", "Own the authenticity niche"],
  ["Regulation", "List compliant homes only"],
  ["Quality", "Vet every home in person; add reviews early"],
];

export const S19Risks: React.FC<SceneProps> = ({ dur }) => {
  const frame = useCurrentFrame();
  return (
    <SceneFrame dur={dur} ring="So what" title="Key risks" why="What could break this, and what do we do about it?" contentBottom={890}>
      <div style={{ display: "flex", fontFamily: sans, fontSize: T.small, fontWeight: 800, color: C.teal, marginBottom: 10, ...reveal(frame, 10, 14) }}>
        <div style={{ width: 430 }}>RISK</div><div style={{ width: 90 }} /><div>MITIGATION</div>
      </div>
      {RISKS.map(([r, m], i) => {
        const at = 24 + i * 34;
        return (
          <div key={r} style={{ display: "flex", alignItems: "center", height: 84, marginBottom: 12, fontFamily: sans, ...reveal(frame, at, 18, 10) }}>
            <div style={{ width: 400, height: 70, boxSizing: "border-box", borderRadius: 12, background: alpha(C.terracotta, 0.12), border: `2px solid ${threat}`,
              display: "flex", alignItems: "center", padding: "0 22px", fontSize: T.body, fontWeight: 700, color: C.ink }}>{r}</div>
            <svg width={120} height={30} style={{ flexShrink: 0 }}>
              <line x1={14} y1={15} x2={14 + 80 * prog(frame, at + 8, 14)} y2={15} stroke={C.gold} strokeWidth={4} />
              <path d="M 92 5 L 106 15 L 92 25" fill="none" stroke={C.gold} strokeWidth={4} opacity={prog(frame, at + 18, 6)} />
            </svg>
            <div style={{ fontSize: T.body, color: C.ink, opacity: prog(frame, at + 14, 16) }}>{m}</div>
          </div>
        );
      })}
    </SceneFrame>
  );
};

// ---------------------------------------------------------------------------
// 20. Outro / CTA
// ---------------------------------------------------------------------------
export const S20Outro: React.FC<SceneProps> = ({ dur }) => {
  const frame = useCurrentFrame();
  return (
    <SceneFrame dur={dur} full>
      <PalmLayer opacity={prog(frame, 0, 30)} />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: -90 }}>
          <div style={reveal(frame, 0, 20)}><Wordmark scale={1.2} draw={prog(frame, 0, 40)} /></div>
          <div style={{ fontFamily: serif, fontSize: 60, color: C.ink, marginTop: 30, ...reveal(frame, 24, 20) }}>{TAGLINE}</div>
          <div style={{ marginTop: 26 }}><KasavuRule width={560} p={prog(frame, 40, 24)} /></div>
          <div style={{ fontFamily: sans, fontSize: 42, fontWeight: 700, color: C.teal, marginTop: 28, ...reveal(frame, 50, 20) }}>{CTA_URL}</div>
          <div style={{ fontFamily: sans, fontSize: T.body, color: MUTED, marginTop: 14, ...reveal(frame, 64, 20) }}>{CREDIT}</div>
        </div>
      </AbsoluteFill>
    </SceneFrame>
  );
};

// ---------------------------------------------------------------------------
// 21. Sources (also written to SOURCES.md)
// ---------------------------------------------------------------------------
export const SOURCES = [
  "Kerala Tourism Statistics 2025 (keralatourism.org)",
  "Kerala Tourism homestay classification guidelines",
  "Kerala Responsible Tourism Mission (keralatourism.org)",
  "Onmanorama, Feb 2026: 2025 records, district figures",
  "Onmanorama, Dec 2025: homestay totals (unofficial)",
  "Gulf News, 2026: receipts and GCC visitors",
  "AirROI Kerala rental data, 12 months to Oct 2026",
  "Airbnb host-only fee guides (Hostfully, PriceLabs), 2026",
  "Booking.com fee guides (SiteMinder); Kerala listing pages",
  "OYO Home Kochi homestays page (company claim)",
  "StayVista and SaffronStays Kerala listings, Dec 2026",
  "Secondary research: market overview compiled Dec 2026",
];

export const S21Sources: React.FC<SceneProps> = ({ dur }) => {
  const frame = useCurrentFrame();
  const half = Math.ceil(SOURCES.length / 2);
  return (
    <SceneFrame dur={dur} title="Sources" contentBottom={890}>
      <div style={{ display: "flex", gap: 60, fontFamily: sans, fontSize: T.small, lineHeight: 1.3, color: C.ink }}>
        {[SOURCES.slice(0, half), SOURCES.slice(half)].map((col, ci) => (
          <div key={ci} style={{ width: 834, display: "flex", flexDirection: "column", gap: 14 }}>
            {col.map((s, i) => (
              <div key={s} style={{ display: "flex", gap: 14, ...reveal(frame, 8 + (ci * half + i) * 3, 14, 6) }}>
                <span style={{ color: C.gold, fontWeight: 800, width: 34 }}>{ci * half + i + 1}</span>{s}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div style={{ marginTop: 40, fontFamily: sans, fontSize: T.small, color: MUTED, lineHeight: 1.35, ...reveal(frame, 40, 16) }}>
        Estimates (“est.”) and qualitative scores are the author's. Figures marked secondary research are unconfirmed.<br />
        Company names are used for comparison only. Total visits: {fmtInt(f.totalVisits.value)}.
      </div>
    </SceneFrame>
  );
};
