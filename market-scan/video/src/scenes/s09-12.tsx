import React from "react";
import { useCurrentFrame } from "remotion";
import { C, T, alpha, sans, serif } from "../theme";
import { prog, reveal } from "../anim";
import { Chip, MUTED, SceneFrame } from "../components/core";
import { DataTable } from "../components/charts";
import { facts as f, fmtInt } from "../data/market";
import type { SceneProps } from "./s01-04";

// ---------------------------------------------------------------------------
// 9. Customers: segments, personas, JTBD
// ---------------------------------------------------------------------------
type Persona = { name: string; who: string; job: string; pain: string; host?: boolean };

export const PERSONAS: Persona[] = [
  { name: "Interstate Family", who: "Tamil Nadu, Karnataka, Maharashtra", job: "Help us find a safe, authentic Kerala stay that fits the family budget.", pain: "Unbranded stays feel risky." },
  { name: "Gulf NRI Family", who: "Monsoon visitors from the GCC", job: "A spacious home near family and the backwaters while the Gulf is at its hottest.", pain: "Few family-size, trusted options." },
  { name: "International Explorer", who: "UK, US, Germany", job: "Live Kerala like a local, safely, with a host who speaks English.", pain: "Hard to judge authenticity." },
  { name: "Young Experience-Seeker", who: "Bengaluru and Kochi techies", job: "An offbeat stay I'd want to post about, plus a workation.", pain: "Discovery is scattered across Instagram." },
  { name: "Homestay Host", who: "1–6 rooms, owner on site", job: `Fill my rooms steadily without losing ~${f.bookingFee.value}% or my peace of mind.`, pain: "No online presence; high commissions.", host: true },
];

export const S09Customers: React.FC<SceneProps> = ({ dur }) => {
  const frame = useCurrentFrame();
  const cols = [370, 380, 600, 378];
  const rh = 86, gap = 7;
  return (
    <SceneFrame dur={dur} ring="Customer" title="Customers and jobs-to-be-done" why="Who hires The Veedu, and for what job?"
      soWhat="serve two sides: trust for guests, simplicity and a fair take-rate for hosts." soWhatAt={Math.round(dur * 0.66)}>
      <div style={{ display: "flex", fontFamily: sans, fontSize: T.small, fontWeight: 800, color: C.teal, height: 34, ...reveal(frame, 10, 14) }}>
        {["Persona", "Who", "Job to be done", "Top pain"].map((h, i) => <div key={h} style={{ width: cols[i], paddingLeft: 20, boxSizing: "border-box" }}>{h}</div>)}
      </div>
      {PERSONAS.map((p, i) => {
        const fg = p.host ? C.cream : C.ink;
        return (
          <div key={p.name} style={{
            display: "flex", alignItems: "center", height: rh, marginTop: i === 4 ? gap + 5 : gap, borderRadius: 14, boxSizing: "border-box",
            background: p.host ? C.teal : "#FFFFFF", border: `2px solid ${p.host ? C.teal : alpha(C.mist, 0.7)}`, color: fg, fontFamily: sans,
            ...reveal(frame, 24 + i * 22, 18),
          }}>
            <div style={{ width: cols[0], padding: "0 20px", boxSizing: "border-box", fontFamily: serif, fontSize: T.body, fontWeight: 600, lineHeight: 1.05 }}>{p.name}</div>
            <div style={{ width: cols[1], padding: "0 20px", boxSizing: "border-box", fontSize: T.small, lineHeight: 1.2, opacity: 0.85 }}>{p.who}</div>
            <div style={{ width: cols[2], padding: "0 20px", boxSizing: "border-box", fontSize: T.small, lineHeight: 1.25, fontStyle: "italic" }}>“{p.job}”</div>
            <div style={{ width: cols[3], padding: "0 20px", boxSizing: "border-box", fontSize: T.small, lineHeight: 1.25, fontWeight: 700,
              color: p.host ? C.gold : C.terracotta }}>{p.pain}</div>
          </div>
        );
      })}
    </SceneFrame>
  );
};

// ---------------------------------------------------------------------------
// 10. Competitive landscape map
// ---------------------------------------------------------------------------
type Group = { title: string; names: string[]; emph?: boolean; note?: string };

export const S10Landscape: React.FC<SceneProps> = ({ dur }) => {
  const frame = useCurrentFrame();
  const groups: Group[] = [
    { title: "Global OTAs", names: ["Airbnb", "Booking.com", "Agoda", "Expedia"] },
    { title: "Indian OTAs", names: ["MakeMyTrip / Goibibo", "OYO Home"] },
    { title: "Managed premium villas", names: ["StayVista", "SaffronStays"] },
    { title: "Kerala-only platforms", names: [], note: "No dominant player, just fragmented directories", emph: true },
    { title: "Government and associations", names: ["Kerala Tourism directory", "Kerala HATS", "DTPCs"] },
    { title: "Social / direct", names: ["Instagram", "YouTube", "WhatsApp", "Google Maps"], emph: true },
    { title: "Experiences and packages", names: ["Thrillophilia", "TravelTriangle", "Viator"] },
    { title: "Offline", names: ["Travel agents", "DMCs", "Word of mouth"] },
    { title: "Indirect / B2B tools", names: ["Channel managers", "PMS (e.g. eZee)"] },
  ];
  const gap = 18;
  const tw = (1728 - gap * 2) / 3;
  const th = (500 - gap * 2) / 3;
  const emphAt = Math.round(dur * 0.55);
  const ep = prog(frame, emphAt, 20);
  return (
    <SceneFrame dur={dur} ring="Competitors" title="Competitive landscape" why="Where do travellers find Kerala stays today?"
      soWhat="the real competitor is fragmentation: Instagram + WhatsApp + generic OTAs." soWhatAt={emphAt + 30}>
      <div style={{ position: "relative", height: 500 }}>
        {groups.map((g, i) => (
          <div key={g.title} style={{
            position: "absolute", left: (i % 3) * (tw + gap), top: Math.floor(i / 3) * (th + gap), width: tw, height: th, boxSizing: "border-box",
            borderRadius: 16, padding: "10px 18px", fontFamily: sans,
            background: g.emph ? alpha(C.gold, 0.12 * ep) : "#FFFFFF",
            border: `${g.emph ? 3 : 2}px solid ${g.emph && ep > 0.5 ? C.gold : alpha(C.mist, 0.8)}`,
            ...reveal(frame, 20 + i * 12, 18),
          }}>
            <div style={{ fontSize: T.small, fontWeight: 800, color: C.teal, marginBottom: 6 }}>{g.title}</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {g.names.map((n) => <Chip key={n} style={{ padding: "0px 14px" }}>{n}</Chip>)}
              {g.note ? <div style={{ fontSize: T.small, fontWeight: 700, color: C.ink, lineHeight: 1.25 }}>{g.note}</div> : null}
            </div>
          </div>
        ))}
      </div>
    </SceneFrame>
  );
};

// ---------------------------------------------------------------------------
// 11. Competitor matrix (two pages so every cell stays one line at ≥28px)
// ---------------------------------------------------------------------------
const star = <span style={{ color: C.gold, fontWeight: 800 }}>*</span>;
const PLAYERS = ["Airbnb", "Booking.com", "MMT / Goibibo", "OYO Home", "Kerala Tourism", "Kerala HATS", "Insta / WhatsApp", "The Veedu"];

export const S11Matrix: React.FC<SceneProps> = ({ dur }) => {
  const frame = useCurrentFrame();
  const split = Math.round(dur * 0.5);
  const pageA = frame < split;
  const fadeA = 1 - prog(frame, split - 14, 14);
  const fadeB = prog(frame, split, 14);
  const bk = `~${(f.bookingHomestaysLow.value / 1000).toFixed(1)}–${(f.bookingHomestaysHigh.value / 1000).toFixed(1)}K`;
  const a: React.ReactNode[][] = [
    ["Global OTA", <>~{(f.airbnbListings.value / 1000).toFixed(1)}K listings{star}</>, "Global leisure", <>~{f.airbnbFee.value}%{star}</>, "No"],
    ["Global OTA", <>{bk} “homestays”{star}</>, "Global, families", <>~{f.bookingFee.value}%{star}</>, "No"],
    ["Indian OTA", "Hotel-heavy", "Domestic", <>~{f.mmtFee.value}%{star}</>, "No"],
    ["Chain / OTA", <>~{f.oyoKochi.value} in Kochi{star}</>, "Budget travellers", "Opaque rev-share", "No"],
    ["Govt directory", <>~{fmtInt(f.classifiedHomestays.value)} classified{star}</>, "Researchers", "Free", "Yes"],
    ["Host association", <>{f.hatsCommittees.value}+ committees{star}</>, "Domestic, NRI", "Membership", "Yes"],
    ["Social", "Thousands, informal", "Younger travellers", "0%", "Partly"],
    ["Kerala platform", "15–20 curated homes", "All 4 segments", "10–15% (to test)", "Yes"],
  ];
  const b: React.ReactNode[][] = [
    ["Reviews, payments, host guarantee", "Many whole flats, not owner-hosted"],
    ["Reviews, free cancellation", "Hotel-like UI; loose “homestay” label"],
    ["Indian payments, marketing", "Few true homestays; complex signup"],
    ["Standardised amenities", "Family homes often miss its criteria"],
    ["Official classification", "No booking, little marketing"],
    ["Peer recommendation", "No consumer tech"],
    ["DMs and reels", "No payment protection or checks"],
    ["State badge, in-person visit, held payments", "No inventory or brand yet"],
  ];
  const rowsA = PLAYERS.map((p, i) => ({ cells: [p, ...a[i]], highlight: i === 7, at: i === 7 ? 40 + 7 * 14 + 20 : undefined }));
  const rowsB = PLAYERS.map((p, i) => ({ cells: [p, ...b[i]], highlight: i === 7, at: split + 10 + i * 10 + (i === 7 ? 16 : 0) }));
  return (
    <SceneFrame dur={dur} ring="Competitors" title="Competitor matrix" why="How do the main options compare, side by side?">
      <div style={{ position: "relative", height: 510 }}>
        {pageA || fadeA > 0 ? (
          <div style={{ position: "absolute", inset: 0, opacity: fadeA }}>
            <DataTable start={40} stagger={14} rowHeight={52} rows={rowsA} cols={[
              { label: "Player", width: 280 }, { label: "Type", width: 260 }, { label: "Kerala inventory", width: 360 },
              { label: "Who they serve", width: 330 }, { label: "Host cost", width: 290 }, { label: "Kerala-only?", width: 208 },
            ]} />
          </div>
        ) : null}
        {fadeB > 0 ? (
          <div style={{ position: "absolute", inset: 0, opacity: fadeB }}>
            <DataTable start={split + 10} rowHeight={52} rows={rowsB} cols={[
              { label: "Player", width: 280 }, { label: "Trust mechanism", width: 760 }, { label: "Key gap", width: 688 },
            ]} />
          </div>
        ) : null}
        <div style={{ position: "absolute", left: 0, top: 476, fontFamily: sans, fontSize: T.small, color: MUTED, ...reveal(frame, 60, 16) }}>
          <span style={{ color: C.gold, fontWeight: 800 }}>*</span> secondary research; fees approx. · Page {pageA ? "1 of 2: reach and cost" : "2 of 2: trust and gaps"}
        </div>
      </div>
    </SceneFrame>
  );
};

// ---------------------------------------------------------------------------
// 12. Feature benchmark grid
// ---------------------------------------------------------------------------
type Mark = "Y" | "P" | "N";
const Icon: React.FC<{ m: Mark; light?: boolean }> = ({ m }) => {
  if (m === "Y")
    return (
      <svg width={34} height={34} viewBox="0 0 34 34">
        <circle cx={17} cy={17} r={16} fill={C.green} />
        <path d="M9 17.5 L15 23 L25 11" fill="none" stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  if (m === "P")
    return (
      <svg width={34} height={34} viewBox="0 0 34 34">
        <circle cx={17} cy={17} r={15} fill="#FFFFFF" stroke={C.gold} strokeWidth={3} />
        <path d="M17 2 A15 15 0 0 0 17 32 Z" fill={C.gold} />
      </svg>
    );
  return (
    <svg width={34} height={34} viewBox="0 0 34 34">
      <path d="M10 10 L24 24 M24 10 L10 24" stroke={C.mist} strokeWidth={4} strokeLinecap="round" />
    </svg>
  );
};

export const FEATURES = ["Instant booking + payment", "Verified owner-hosted only", "Kerala-specific curation", "Stay + experience bundles",
  "Malayalam support", "Low host commission", "Large guest reach", "Offline host onboarding", "Payment protection"];
export const FEATURE_COLS: { name: string; marks: Mark[] }[] = [
  { name: "Airbnb", marks: ["Y", "N", "N", "P", "N", "N", "Y", "N", "Y"] },
  { name: "Booking.com", marks: ["Y", "N", "N", "N", "N", "N", "Y", "N", "P"] },
  { name: "MMT / Goibibo", marks: ["Y", "N", "N", "P", "N", "N", "Y", "P", "Y"] },
  { name: "OYO Home", marks: ["Y", "N", "N", "N", "N", "N", "P", "Y", "P"] },
  { name: "Kerala Tourism", marks: ["N", "Y", "Y", "N", "P", "Y", "P", "P", "N"] },
  { name: "Insta / WhatsApp", marks: ["P", "N", "P", "P", "Y", "Y", "P", "N", "N"] },
  { name: "The Veedu (planned)", marks: ["P", "Y", "Y", "Y", "Y", "Y", "N", "Y", "Y"] },
];

export const S12Features: React.FC<SceneProps> = ({ dur }) => {
  const frame = useCurrentFrame();
  const labelW = 440;
  const cw = (1728 - labelW) / FEATURE_COLS.length;
  const rh = 43;
  return (
    <SceneFrame dur={dur} ring="Competitors" title="Feature benchmark" why="Who offers what, feature by feature?"
      soWhat={<>nobody combines verified owner-hosted homes, Kerala curation <b>and</b> booking.</>} soWhatAt={Math.round(dur * 0.66)}>
      <div style={{ position: "relative", fontFamily: sans }}>
        <div style={{ display: "flex", height: 78, alignItems: "flex-end", borderBottom: `3px solid ${C.gold}`, paddingBottom: 6 }}>
          <div style={{ width: labelW, fontSize: T.small, color: MUTED, lineHeight: 1.2, ...reveal(frame, 10, 14) }}>
            <span style={{ display: "inline-flex", verticalAlign: "middle" }}><Icon m="P" /></span> = partial<br />Hypothesis, assessed Dec 2026
          </div>
          {FEATURE_COLS.map((c, ci) => (
            <div key={c.name} style={{
              width: cw, textAlign: "center", fontSize: T.small, fontWeight: 800, lineHeight: 1.1,
              color: ci === FEATURE_COLS.length - 1 ? C.terracotta : C.teal, ...reveal(frame, 16 + ci * 12, 14),
            }}>{c.name}</div>
          ))}
        </div>
        {/* Veedu column highlight */}
        <div style={{ position: "absolute", left: labelW + cw * 6, top: 0, width: cw, height: 78 + rh * 9 + 8, borderRadius: 14,
          border: `3px solid ${C.terracotta}`, background: alpha(C.terracotta, 0.06), opacity: prog(frame, 16 + 6 * 12, 16) }} />
        {FEATURES.map((ft, ri) => (
          <div key={ft} style={{ display: "flex", alignItems: "center", height: rh, background: ri % 2 ? alpha(C.mist, 0.12) : "transparent" }}>
            <div style={{ width: labelW, fontSize: T.small, fontWeight: 700, color: C.ink, paddingLeft: 10, ...reveal(frame, 10 + ri * 3, 14, 6) }}>{ft}</div>
            {FEATURE_COLS.map((c, ci) => (
              <div key={c.name} style={{ width: cw, display: "flex", justifyContent: "center", opacity: prog(frame, 22 + ci * 12 + ri * 2, 12) }}>
                <Icon m={c.marks[ri]} />
              </div>
            ))}
          </div>
        ))}
      </div>
    </SceneFrame>
  );
};
