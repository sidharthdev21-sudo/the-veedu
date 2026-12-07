import React from "react";
import { useCurrentFrame } from "remotion";
import { C, T, alpha, sans, serif, threat } from "../theme";
import { prog, reveal } from "../anim";
import { MUTED, SceneFrame } from "../components/core";
import { MapPoint, StrategyCanvasChart, TwoByTwoMap } from "../components/charts";
import { facts as f, fmtInt } from "../data/market";
import type { SceneProps } from "./s01-04";

// ---------------------------------------------------------------------------
// 13. Positioning map
// ---------------------------------------------------------------------------
export const POSITIONS: MapPoint[] = [
  { label: "Booking.com", x: 1.5, y: 2, r: 30, kind: "solid", labelSide: "top" },
  { label: "MMT / Goibibo", x: 2.6, y: 3.2, r: 28, kind: "solid", labelSide: "right" },
  { label: "OYO Home", x: 2.8, y: 1.2, r: 20, kind: "solid", labelSide: "right" },
  { label: "Airbnb", x: 2, y: 6, r: 46, kind: "solid", labelSide: "right" },
  { label: "Kerala Tourism portal", x: 8.9, y: 5.9, r: 32, kind: "hollow", labelSide: "left" },
  { label: "Kerala HATS", x: 8.2, y: 7.0, r: 24, kind: "hollow", labelSide: "left" },
  { label: "Instagram / WhatsApp", x: 5.8, y: 7.4, r: 38, kind: "dashed", labelSide: "left" },
  { label: "The Veedu", x: 9.35, y: 9.0, r: 24, kind: "veedu", labelSide: "left" },
];

// Narrower maps (thumbnail, reel): two bubbles nudged so labels do not collide. Positions stay qualitative.
export const COMPACT_POSITIONS: MapPoint[] = POSITIONS.map((p) =>
  p.label === "Instagram / WhatsApp" ? { ...p, x: 5.3 } : p.label === "MMT / Goibibo" ? { ...p, x: 3.0 } : p,
);

const LegendRow: React.FC<{ kind: MapPoint["kind"]; text: string }> = ({ kind, text }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: sans, fontSize: T.small, color: kind === "veedu" ? C.terracotta : C.ink, fontWeight: kind === "veedu" ? 800 : 400 }}>
    <svg width={40} height={40}>
      <circle cx={20} cy={20} r={15} fill={kind === "solid" ? alpha(C.teal, 0.75) : kind === "veedu" ? C.terracotta : alpha(C.cream, 0.6)}
        stroke={kind === "veedu" ? C.terracotta : C.teal} strokeWidth={kind === "solid" || kind === "veedu" ? 2 : 4}
        strokeDasharray={kind === "dashed" ? "6 5" : undefined} />
    </svg>
    {text}
  </div>
);

export const S13Positioning: React.FC<SceneProps> = ({ dur }) => {
  const frame = useCurrentFrame();
  const glowAt = Math.round(dur * 0.45);
  return (
    <SceneFrame dur={dur} ring="Competitors" title="Positioning map" why="Where is the empty space customers would value?"
      soWhat="own the empty top-right: Kerala-specialised, authentic and bookable." soWhatAt={glowAt + 70}>
      <div style={{ display: "flex", gap: 50 }}>
        <TwoByTwoMap width={1180} height={500} points={POSITIONS} start={30} stagger={10} glowAt={glowAt}
          xAxis={["Generic", "Kerala-specialised"]} yAxis={["Transactional", "Authentic home"]}
          glowRect={[7.5, 7.9, 10, 10]} />
        <div style={{ display: "flex", flexDirection: "column", gap: 14, paddingTop: 20, ...reveal(frame, 60, 18) }}>
          <div style={{ fontFamily: sans, fontSize: T.small, fontWeight: 800, color: C.teal }}>HOW TO READ IT</div>
          <LegendRow kind="solid" text="Bookable platform" />
          <LegendRow kind="hollow" text="No booking" />
          <LegendRow kind="dashed" text="Low trust" />
          <LegendRow kind="veedu" text="The Veedu" />
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: sans, fontSize: T.small, color: C.ink, opacity: prog(frame, glowAt, 20) }}>
            <div style={{ width: 40, height: 28, borderRadius: 6, background: alpha(C.gold, 0.24), border: `2px dashed ${C.gold}` }} />
            <span><b>Whitespace:</b> Kerala-only, authentic, bookable</span>
          </div>
          <div style={{ fontFamily: sans, fontSize: T.small, color: MUTED, lineHeight: 1.3, marginTop: 8, width: 470 }}>
            Bubble size ≈ Kerala inventory. Positions are qualitative judgements.
          </div>
        </div>
      </div>
    </SceneFrame>
  );
};

// ---------------------------------------------------------------------------
// 14. Strategy canvas + ERRC
// ---------------------------------------------------------------------------
export const FACTORS = ["Inventory\nbreadth", "Brand\nawareness", "Booking &\npayment ease", "Host\naffordability", "Verified\nauthenticity",
  "Kerala\ncuration", "Local\nexperiences", "Host\nhand-holding", "Malayalam /\nlocal support"];
export const CANVAS = [
  { name: "Airbnb", values: [5, 5, 5, 2, 2, 1, 3, 1, 1], color: C.mist, width: 5 },
  { name: "Booking.com / MMT (OTA avg)", values: [5, 5, 5, 2, 1, 1, 1, 1, 1], color: alpha(C.ink, 0.55), dash: "12 9", width: 4 },
  { name: "Kerala Tourism / HATS", values: [2, 2, 1, 5, 5, 4, 2, 2, 4], color: C.green, width: 5 },
  { name: "The Veedu", values: [2, 1, 4, 4, 5, 5, 5, 5, 5], color: C.terracotta, width: 7 },
];

const ERRC: { k: string; items: string[]; color: string; bg: string }[] = [
  { k: "Eliminate", color: C.ink, bg: "#FFFFFF", items: ["Hotel and resort inventory", "Flights and package clutter"] },
  { k: "Reduce", color: C.gold, bg: "#FFFFFF", items: ["Host commission vs OTAs (validate 10–15%)", "Geographic breadth: one cluster first"] },
  { k: "Raise", color: C.green, bg: "#FFFFFF", items: ["Verification and trust", "Host support", "Local knowledge"] },
  { k: "Create", color: C.terracotta, bg: alpha(C.terracotta, 0.06), items: [
    "“Kerala Certified Homestay” badge tied to state classification",
    "Stay + experience bundles (cooking, canoe, Kathakali)",
    "Malayalam-first WhatsApp host onboarding",
    "A monsoon “Gulf family” collection",
  ] },
];

export const S14Canvas: React.FC<SceneProps> = ({ dur }) => {
  const frame = useCurrentFrame();
  const split = Math.round(dur * 0.5);
  const a = 1 - prog(frame, split - 14, 14);
  const b = prog(frame, split, 14);
  return (
    <SceneFrame dur={dur} ring="Competitors" title={frame < split ? "Strategy canvas" : "ERRC grid"}
      why={frame < split ? "Where do we compete differently, factor by factor?" : "What do we eliminate, reduce, raise and create?"}
      soWhat="compete on a different curve: trust, curation and experiences, not breadth." soWhatAt={Math.round(dur * 0.8)}>
      {a > 0 ? (
        <div style={{ position: "absolute", inset: 0, opacity: a }}>
          <div style={{ display: "flex", gap: 30, fontFamily: sans, fontSize: T.small, fontWeight: 700, marginLeft: 50, height: 40, alignItems: "center" }}>
            {CANVAS.map((s, i) => (
              <div key={s.name} style={{ display: "flex", alignItems: "center", gap: 10, color: i === 3 ? C.terracotta : C.ink, ...reveal(frame, 30 + i * 36, 14, 6) }}>
                <svg width={44} height={14}><line x1={0} y1={7} x2={44} y2={7} stroke={s.color} strokeWidth={s.width} strokeDasharray={s.dash} /></svg>
                {s.name}
              </div>
            ))}
          </div>
          <div style={{ marginTop: 10 }}>
            <StrategyCanvasChart width={1728} height={420} factors={FACTORS} series={CANVAS} start={30} perSeries={36} />
          </div>
        </div>
      ) : null}
      {b > 0 ? (
        <div style={{ position: "absolute", inset: 0, opacity: b, display: "grid", gridTemplateColumns: "0.82fr 1.18fr", gap: 18 }}>
          {ERRC.map((q, i) => (
            <div key={q.k} style={{
              borderRadius: 16, padding: "14px 24px", background: q.bg, border: `2px solid ${alpha(C.mist, 0.8)}`, borderTop: `8px solid ${q.color}`,
              fontFamily: sans, height: 240, boxSizing: "border-box", ...reveal(frame, split + 10 + i * 24, 18),
            }}>
              <div style={{ fontFamily: serif, fontSize: 38, fontWeight: 600, color: q.k === "Create" ? C.terracotta : C.ink }}>{q.k}</div>
              {q.items.map((it, j) => (
                <div key={it} style={{ fontSize: T.small, lineHeight: 1.28, color: C.ink, marginTop: 4, display: "flex", gap: 10, ...reveal(frame, split + 18 + i * 24 + j * 5, 14, 6) }}>
                  <span style={{ color: q.color === C.ink ? C.mist : q.color, fontWeight: 800 }}>•</span>{it}
                </div>
              ))}
            </div>
          ))}
        </div>
      ) : null}
      {a > 0 ? (
        <div style={{ position: "absolute", right: 0, top: 474, fontFamily: sans, fontSize: T.small, color: MUTED, opacity: a }}>
          Scores 1–5 are the author's qualitative assessment.
        </div>
      ) : null}
    </SceneFrame>
  );
};

// ---------------------------------------------------------------------------
// 15. SWOT
// ---------------------------------------------------------------------------
const SWOT = [
  { k: "Strengths", c: C.green, items: ["Kochi-based founder with Ernakulam networks", "Live web MVP (GitHub Pages + Supabase)", "PM and UX design skills", "Kerala-only focus; calm, caring brand", "Low cost base"] },
  { k: "Weaknesses", c: C.mist, items: ["No inventory, reviews or brand yet", "Small team", "Payments not live (enquiry-first MVP)", "Small marketing budget"] },
  { k: "Opportunities", c: C.teal, items: ["Record, growing demand", "Ernakulam is #1 for foreign visitors", `~${fmtInt(f.totalHomestays.value)} homestays vs ~${fmtInt(f.classifiedHomestays.value)} classified*: formalisation help`, "Monsoon Gulf demand", "Hosts with no online presence; little Malayalam travel content"] },
  { k: "Threats", c: threat, items: ["OTAs' deep pockets and fast copying", "Guests bypassing the platform to book direct", "Crackdowns on informal stays", "Floods and landslides", "Seasonal cash-flow dips"] },
];

export const S15Swot: React.FC<SceneProps> = ({ dur }) => {
  const frame = useCurrentFrame();
  return (
    <SceneFrame dur={dur} ring="Internal" title="SWOT" why="What do we bring, and what could stop us?" contentBottom={890}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, height: 600 }}>
        {SWOT.map((q, i) => (
          <div key={q.k} style={{
            position: "relative", borderRadius: 16, padding: "14px 26px", background: "#FFFFFF", border: `2px solid ${alpha(C.mist, 0.8)}`,
            borderLeft: `10px solid ${q.c}`, fontFamily: sans, ...reveal(frame, 20 + i * 30, 18),
          }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
              <span style={{ fontFamily: serif, fontSize: 52, fontWeight: 700, color: q.c === C.mist ? C.ink : q.c, lineHeight: 1 }}>{q.k[0]}</span>
              <span style={{ fontFamily: serif, fontSize: 34, fontWeight: 600, color: C.ink }}>{q.k.slice(1)}</span>
            </div>
            {q.items.map((it, j) => (
              <div key={it} style={{ fontSize: T.small, lineHeight: 1.25, marginTop: 6, display: "flex", gap: 10, ...reveal(frame, 28 + i * 30 + j * 5, 14, 6) }}>
                <span style={{ color: C.gold, fontWeight: 800 }}>•</span>{it}
              </div>
            ))}
            {q.k === "Opportunities" ? (
              <div style={{ position: "absolute", right: 22, top: 26, fontSize: T.small, color: MUTED }}>* secondary research</div>
            ) : null}
          </div>
        ))}
      </div>
    </SceneFrame>
  );
};

// ---------------------------------------------------------------------------
// 16. TOWS
// ---------------------------------------------------------------------------
const TOWS = [
  { k: "SO", t: "Strengths × Opportunities", s: "Use local presence and the official classified-host list to launch “Kerala Certified Homestays” in the Ernakulam cluster." },
  { k: "ST", t: "Strengths × Threats", s: "Build a trust layer (payment released at check-in, verified reviews) so guests and hosts gain from staying on-platform." },
  { k: "WO", t: "Weaknesses × Opportunities", s: "Run a WhatsApp concierge MVP to prove demand before building full payments." },
  { k: "WT", t: "Weaknesses × Threats", s: "List only compliant, owner-resident homes from day one, keep operations lean, and avoid hill clusters in the first monsoon." },
];

export const S16Tows: React.FC<SceneProps> = ({ dur }) => {
  const frame = useCurrentFrame();
  return (
    <SceneFrame dur={dur} ring="Internal" title="TOWS: from SWOT to strategy" why="Which moves turn our position into an advantage?" contentBottom={890}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, height: 600 }}>
        {TOWS.map((q, i) => (
          <div key={q.k} style={{
            borderRadius: 16, padding: "20px 28px", background: q.k === "SO" ? C.teal : "#FFFFFF",
            color: q.k === "SO" ? C.cream : C.ink, border: `2px solid ${q.k === "SO" ? C.teal : alpha(C.mist, 0.8)}`,
            fontFamily: sans, ...reveal(frame, 20 + i * 40, 20),
          }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
              <span style={{ fontFamily: serif, fontSize: 52, fontWeight: 700, color: q.k === "SO" ? C.gold : C.teal }}>{q.k}</span>
              <span style={{ fontSize: T.small, fontWeight: 700, opacity: 0.8 }}>{q.t}</span>
            </div>
            <div style={{ fontSize: T.body, lineHeight: 1.32, marginTop: 10 }}>{q.s}</div>
          </div>
        ))}
      </div>
    </SceneFrame>
  );
};
