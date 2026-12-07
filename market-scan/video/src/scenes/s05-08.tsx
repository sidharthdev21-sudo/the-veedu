import React from "react";
import { useCurrentFrame } from "remotion";
import { C, T, alpha, sans, serif, threat } from "../theme";
import { prog, reveal } from "../anim";
import { Chip, EstimateChip, MUTED, SceneFrame, SourceTag } from "../components/core";
import { Funnel } from "../components/charts";
import { facts as f, fmtInt, roundCr, sizing } from "../data/market";
import type { SceneProps } from "./s01-04";

// ---------------------------------------------------------------------------
// 5. Seasonality (indicative bands)
// ---------------------------------------------------------------------------
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
type Band = { label: string; segs: [number, number][]; color: string; fg?: string; at: number; outside?: "left" | "right" };

export const S05Season: React.FC<SceneProps> = ({ dur }) => {
  const frame = useCurrentFrame();
  const colW = 1728 / 12;
  const bands: Band[] = [
    { label: "Peak winter season", segs: [[0, 1], [10, 12]], color: C.teal, at: 30, outside: "left" },
    { label: "Domestic summer holidays", segs: [[3, 5]], color: alpha(C.teal, 0.6), at: 60, outside: "right" },
    { label: "Monsoon: Gulf families + Ayurveda", segs: [[5, 9]], color: C.green, at: 90 },
    { label: "Onam", segs: [[7, 9]], color: alpha(C.gold, 0.35), fg: C.ink, at: 120 },
  ];
  return (
    <SceneFrame dur={dur} ring="Market" title="Seasonality" why="When does demand peak, and where are the quiet months?"
      soWhat={<>a monsoon <b>“Gulf family”</b> collection can fill the off-season.</>} soWhatAt={Math.round(dur * 0.6)}>
      <div style={{ display: "flex", fontFamily: sans, fontSize: T.small, fontWeight: 700, color: MUTED, borderBottom: `3px solid ${C.gold}`, ...reveal(frame, 10, 16) }}>
        {MONTHS.map((m) => (
          <div key={m} style={{ width: colW, textAlign: "center", paddingBottom: 8 }}>{m}</div>
        ))}
      </div>
      <div style={{ position: "relative", height: 330, marginTop: 18 }}>
        {MONTHS.map((m, i) => (
          <div key={m} style={{ position: "absolute", left: i * colW, top: 0, height: 330, borderLeft: i ? `1px solid ${alpha(C.mist, 0.4)}` : "none" }} />
        ))}
        {bands.map((b, bi) =>
          b.segs.map(([s, e], si) => {
            const p = prog(frame, b.at + si * 6, 22);
            return (
              <div key={`${bi}-${si}`} style={{
                position: "absolute", left: s * colW + 6, top: bi * 82, height: 66, width: Math.max(0, ((e - s) * colW - 12) * p),
                background: b.color, borderRadius: 12, overflow: "hidden", display: "flex", alignItems: "center",
              }}>
                {!b.outside && si === b.segs.length - 1 ? (
                  <span style={{ fontFamily: sans, fontSize: T.small, fontWeight: 700, color: b.fg ?? C.cream, padding: "0 18px", whiteSpace: "nowrap", opacity: p }}>
                    {b.label}
                  </span>
                ) : null}
              </div>
            );
          }),
        )}
        {bands.filter((b) => b.outside).map((b) => {
          const bi = bands.indexOf(b);
          const seg = b.segs[b.segs.length - 1];
          const style: React.CSSProperties = b.outside === "left"
            ? { right: 1728 - seg[0] * colW + 14, textAlign: "right" }
            : { left: seg[1] * colW + 14 };
          return (
            <div key={b.label} style={{ position: "absolute", top: bi * 82 + 14, fontFamily: sans, fontSize: T.small, fontWeight: 700, color: C.ink,
              whiteSpace: "nowrap", ...style, ...reveal(frame, b.at + 14, 16, 8) }}>{b.label}</div>
          );
        })}
        {/* GCC callout next to the monsoon band */}
        <div style={{ position: "absolute", left: 9 * colW + 20, top: 2 * 82, fontFamily: sans, ...reveal(frame, 150, 18) }}>
          <div style={{ fontFamily: serif, fontSize: 44, fontWeight: 600, color: C.green, lineHeight: 1 }}>
            GCC ~{Math.round(f.gccVisitors.value / 1000)}K, +{f.gccGrowth.value}%
          </div>
          <SourceTag fact={f.gccVisitors} />
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 14, ...reveal(frame, 40, 16) }}>
        <Chip tone="gold">Indicative</Chip>
        <span style={{ fontFamily: sans, fontSize: T.small, color: MUTED }}>Bands are qualitative; exact peaks vary by year and region.</span>
      </div>
    </SceneFrame>
  );
};

// ---------------------------------------------------------------------------
// 6. TAM / SAM / SOM
// ---------------------------------------------------------------------------
const Formula: React.FC<{ at: number; title: string; children: React.ReactNode; tag: string; badge?: string }> = ({ at, title, children, tag, badge }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ fontFamily: sans, ...reveal(frame, at, 20) }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <span style={{ fontSize: T.small, fontWeight: 800, color: C.teal, letterSpacing: 1 }}>{title}</span>
        <EstimateChip />
        {badge ? <Chip tone="gold">{badge}</Chip> : null}
      </div>
      <div style={{ fontSize: T.small, lineHeight: 1.4, color: C.ink, marginTop: 4 }}>{children}</div>
      <div style={{ fontSize: T.small, color: MUTED }}>{tag}</div>
    </div>
  );
};

export const S06Sizing: React.FC<SceneProps> = ({ dur }) => {
  const s = sizing;
  const occ = f.airbnbOccupancy.value;
  const t = [40, Math.round(dur * 0.36), Math.round(dur * 0.5)];
  return (
    <SceneFrame dur={dur} ring="Market" title="TAM / SAM / SOM" why="How big is the prize, overall and where we start?"
      soWhat={<>the realistic year-1 prize is small (₹{s.somGbv.toFixed(1)} Cr bookings), so win a dense cluster first; don't fight OTAs statewide.</>}
      soWhatAt={Math.round(dur * 0.72)}>
      <div style={{ display: "flex", gap: 44 }}>
        <Funnel width={600} tierHeight={150} gap={16} starts={t} tiers={[
          { name: "TAM · KERALA HOMESTAYS", value: <>₹{roundCr(s.tamLow)}–{roundCr(s.tamHigh)} Cr</>, color: C.teal },
          { name: "SAM · ERNAKULAM", value: <>≈ ₹{roundCr(s.sam)} Cr</>, color: alpha(C.teal, 0.75) },
          { name: "SOM · YEAR 1", value: <>₹{s.somGbv.toFixed(1)} Cr</>, color: C.terracotta },
        ]} />
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
          <Formula at={t[0] + 10} title="TAM · bookings per year, two methods" badge="triangulated"
            tag="Inputs: Onmanorama 2025 · AirROI Oct 2026 · secondary research">
            Supply: {fmtInt(f.totalHomestays.value)} homestays × {f.roomsPerHomestay.value} rooms × 365 × {occ}% × ₹{fmtInt(f.avgNightly.value)} ≈ <b>₹{roundCr(s.tamSupply)} Cr</b>
            <br />
            Airbnb proxy: {fmtInt(f.airbnbListings.value)} listings × 365 × {occ}% × ₹{fmtInt(f.airbnbAdr.value)} ≈ <b>₹{roundCr(s.tamAirbnb)} Cr</b>
          </Formula>
          <Formula at={t[1] + 10} title="SAM · Ernakulam cluster share of state visits" tag="Visits: Kerala Tourism Statistics 2025">
            ({(f.ekmDomestic.value / 1e6).toFixed(2)}M + {(f.ekmForeign.value / 1e6).toFixed(2)}M) ÷ {(f.totalVisits.value / 1e6).toFixed(2)}M = {(s.samShare * 100).toFixed(1)}%
            {" "}× ₹{roundCr(s.tamMid)} Cr midpoint ≈ <b>₹{roundCr(s.sam)} Cr</b>
          </Formula>
          <Formula at={t[2] + 10} title="SOM · year-1 bottom-up" tag="Author's plan">
            {f.somHosts.value} hosts × {f.somBookingsPerMonth.value} bookings/month × ₹{fmtInt(f.avgNightly.value)} × 12 = <b>₹{s.somGbv.toFixed(1)} Cr</b> (≈{(s.somShareOfSam * 100).toFixed(1)}% of SAM)
            <br />
            × {f.takeRate.value}% take rate ≈ <b style={{ color: C.terracotta }}>₹{Math.round(s.somRevenueLakh)} L revenue</b>
          </Formula>
        </div>
      </div>
    </SceneFrame>
  );
};

// ---------------------------------------------------------------------------
// 7. PESTEL with ETOP scoring
// ---------------------------------------------------------------------------
type OT = "O" | "T" | "O/T";
type Finding = { id: string; text: string; ot: OT; impact: "H" | "M" | "L"; note?: string };
type Factor = { key: string; name: string; items: Finding[]; tag: string };

export const PESTEL: Factor[] = [
  { key: "P", name: "Political", tag: "Kerala Tourism; Responsible Tourism Mission", items: [
    { id: "P1", text: "Kerala Tourism classifies homestays (Silver / Gold / Diamond) and publishes approved lists, but has no booking engine.", ot: "O", impact: "H" },
    { id: "P2", text: "The state promotes community and responsible tourism through its Responsible Tourism Mission.", ot: "O", impact: "M" },
  ]},
  { key: "E", name: "Economic", tag: "Kerala Tourism via Gulf News · OTA fees approx., secondary research", items: [
    { id: "E1", text: `Tourism receipts reached ₹${fmtInt(f.receipts.value)} Cr in 2025 (+${f.receiptsGrowth.value}%).`, ot: "O", impact: "H" },
    { id: "E2", text: `OTAs take about ${f.bookingFee.value}% from hosts (approx.), and guests are price-sensitive.`, ot: "O/T", impact: "M" },
  ]},
  { key: "S", name: "Social", tag: "Kerala Tourism Statistics 2025 · NSO (Keralites' own trips)", items: [
    { id: "S1", text: "~97% of visits are domestic; Tamil Nadu, Karnataka and Maharashtra lead.", ot: "O", impact: "H" },
    { id: "S2", text: "Experiential, live-like-a-local travel; workations; Gulf NRI families.", ot: "O", impact: "M" },
    { id: "S3", text: "Most Keralites' own trips are hosted by relatives, so the local market is small.", ot: "T", impact: "M" },
  ]},
  { key: "T", name: "Technological", tag: "Qualitative assessment", items: [
    { id: "T1", text: "UPI is everywhere; discovery is mobile-first (Reels, YouTube, Maps).", ot: "O", impact: "H" },
    { id: "T2", text: "OTAs set a high UX bar; hosts on several channels risk double-bookings.", ot: "T", impact: "M" },
  ]},
  { key: "En", name: "Environmental", tag: "Qualitative assessment", items: [
    { id: "En1", text: "Climate shocks: the 2018 floods and the 2024 Wayanad landslides.", ot: "T", impact: "H", note: "hill clusters" },
    { id: "En2", text: "Demand for eco-friendly stays; limits on building in eco-sensitive zones.", ot: "O/T", impact: "M" },
  ]},
  { key: "L", name: "Legal", tag: "Kerala Tourism homestay guidelines · headline level only", items: [
    { id: "L1", text: `Owner on site, ≤${f.homestayMaxRooms.value} rooms, no leased homes, ₹${fmtInt(f.homestayFee.value)} fee, ${f.homestayValidity.value}-yr validity: a trust filter that caps supply.`, ot: "O/T", impact: "H" },
    { id: "L2", text: "Platform duties: GST on room tariffs, e-commerce tax rules, Form C for foreign guests, DPDP Act 2023.", ot: "T", impact: "M" },
  ]},
];

const W8 = { H: 3, M: 2, L: 1 } as const;
export const etop = (() => {
  const all = PESTEL.flatMap((p) => p.items);
  const sum = (ot: OT) => all.filter((i) => i.ot === ot).reduce((a, i) => a + W8[i.impact], 0);
  return { O: sum("O"), M: sum("O/T"), T: sum("T") };
})();

const OTTag: React.FC<{ ot: OT }> = ({ ot }) => {
  const bg = ot === "O" ? C.green : ot === "T" ? threat : C.mist;
  return (
    <span style={{ fontFamily: sans, fontSize: T.small, fontWeight: 800, color: "#FFFFFF", background: bg, borderRadius: 8, padding: "2px 12px", whiteSpace: "nowrap" }}>
      {ot === "O" ? "Opportunity" : ot === "T" ? "Threat" : "O / T"}
    </span>
  );
};

const ImpactDots: React.FC<{ impact: "H" | "M" | "L" }> = ({ impact }) => (
  <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontFamily: sans, fontSize: T.small, fontWeight: 700, color: C.ink, whiteSpace: "nowrap" }}>
    {[0, 1, 2].map((i) => (
      <span key={i} style={{ width: 14, height: 14, borderRadius: 7, background: i < W8[impact] ? C.ink : alpha(C.mist, 0.5) }} />
    ))}
    {impact === "H" ? "High" : impact === "M" ? "Med" : "Low"}
  </span>
);

export const S07Pestel: React.FC<SceneProps> = ({ dur }) => {
  const frame = useCurrentFrame();
  const first = 30;
  const per = Math.floor((dur * 0.8 - first) / PESTEL.length);
  const etopAt = first + per * PESTEL.length;
  const active = frame < etopAt ? Math.min(PESTEL.length - 1, Math.max(0, Math.floor((frame - first) / per))) : -1;
  const total = etop.O + etop.M + etop.T;
  return (
    <SceneFrame dur={dur} ring="Macro" title="PESTEL, scored ETOP-style" why="Which outside forces help or hurt, and how much?"
      soWhat="the environment is opportunity-heavy. Legal compliance and climate are the threats to design around." soWhatAt={etopAt + 60}>
      <div style={{ display: "flex", gap: 36, height: "100%" }}>
        {/* factor list */}
        <div style={{ width: 390, display: "flex", flexDirection: "column", gap: 10 }}>
          {PESTEL.map((p, i) => {
            const on = i === active;
            const seen = active === -1 || i <= active;
            return (
              <div key={p.key} style={{
                height: 74, boxSizing: "border-box", borderRadius: 14, display: "flex", alignItems: "center", gap: 14, padding: "0 18px",
                background: on ? C.teal : "#FFFFFF", border: `2px solid ${on ? C.teal : alpha(C.mist, 0.8)}`,
                ...reveal(frame, 6 + i * 4, 14, 10), filter: seen ? undefined : "opacity(0.45)",
              }}>
                <span style={{ fontFamily: serif, fontSize: 40, fontWeight: 700, width: 54, color: on ? C.cream : C.teal }}>{p.key}</span>
                <span style={{ fontFamily: sans, fontSize: T.small, fontWeight: 700, color: on ? C.cream : C.ink }}>{p.name}</span>
                <span style={{ marginLeft: "auto", display: "flex", gap: 5 }}>
                  {p.items.map((it) => (
                    <span key={it.id} style={{ width: 14, height: 14, borderRadius: 7, background: it.ot === "O" ? C.green : it.ot === "T" ? threat : C.mist, opacity: seen ? 1 : 0 }} />
                  ))}
                </span>
              </div>
            );
          })}
        </div>
        {/* focus panel */}
        <div style={{ flex: 1, position: "relative" }}>
          {PESTEL.map((p, i) => {
            const start = first + i * per;
            const vis = active === i ? prog(frame, start, 14) : 0;
            if (vis <= 0) return null;
            return (
              <div key={p.key} style={{ position: "absolute", inset: 0, opacity: vis }}>
                <div style={{ fontFamily: serif, fontSize: T.h2, fontWeight: 600, color: C.teal, marginBottom: 14 }}>{p.name}</div>
                {p.items.map((it, j) => (
                  <div key={it.id} style={{ display: "flex", gap: 18, marginBottom: 18, ...reveal(frame, start + 6 + j * 8, 16, 12) }}>
                    <span style={{ fontFamily: sans, fontSize: T.small, fontWeight: 800, color: C.gold, width: 50, paddingTop: 4 }}>{it.id}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontFamily: sans, fontSize: T.body, lineHeight: 1.3, color: C.ink }}>{it.text}</div>
                      <div style={{ display: "flex", gap: 16, marginTop: 6, alignItems: "center" }}>
                        <OTTag ot={it.ot} /> <ImpactDots impact={it.impact} />
                        {it.note ? <span style={{ fontFamily: sans, fontSize: T.small, color: MUTED }}>({it.note})</span> : null}
                      </div>
                    </div>
                  </div>
                ))}
                <SourceTag text={p.tag} style={{ position: "absolute", bottom: 0 }} />
              </div>
            );
          })}
          {active === -1 ? (
            <div style={{ position: "absolute", inset: 0, ...reveal(frame, etopAt, 18) }}>
              <div style={{ fontFamily: serif, fontSize: T.h2, fontWeight: 600, color: C.teal }}>Net ETOP score</div>
              <div style={{ fontFamily: sans, fontSize: T.small, color: MUTED, marginTop: 4 }}>Impact-weighted: High = 3, Med = 2, Low = 1</div>
              <div style={{ display: "flex", height: 84, marginTop: 30, borderRadius: 14, overflow: "hidden", width: 1290 * prog(frame, etopAt + 10, 40) }}>
                {[
                  { k: "Opportunities", v: etop.O, c: C.green },
                  { k: "Mixed", v: etop.M, c: C.mist },
                  { k: "Threats", v: etop.T, c: threat },
                ].map((b) => (
                  <div key={b.k} style={{ width: `${(b.v / total) * 100}%`, background: b.c, display: "flex", alignItems: "center", justifyContent: "center",
                    fontFamily: sans, fontSize: T.small, fontWeight: 800, color: "#FFFFFF", whiteSpace: "nowrap", overflow: "hidden" }}>
                    {b.k} {b.v}
                  </div>
                ))}
              </div>
              <div style={{ fontFamily: sans, fontSize: T.body, color: C.ink, marginTop: 28, ...reveal(frame, etopAt + 40, 18) }}>
                Opportunities outweigh threats <b>{etop.O} to {etop.T}</b>, with {etop.M} points that cut both ways.
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </SceneFrame>
  );
};

// ---------------------------------------------------------------------------
// 8. Porter's Five Forces
// ---------------------------------------------------------------------------
type Force = { name: string; level: string; score: number; why: string; x: number; y: number; at: number };

const ForceCard: React.FC<{ f: Force; center?: boolean; w: number }> = ({ f: fo, center, w }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{
      position: "absolute", left: fo.x, top: fo.y, width: w, height: 160, boxSizing: "border-box", borderRadius: 16,
      background: center ? C.teal : "#FFFFFF", border: `2px solid ${center ? C.teal : alpha(C.mist, 0.8)}`, padding: "12px 20px",
      fontFamily: sans, color: center ? C.cream : C.ink, ...reveal(frame, fo.at, 18),
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: T.small, fontWeight: 800 }}>{fo.name}</span>
        <span style={{ fontSize: T.small, fontWeight: 800, color: center ? C.gold : C.teal }}>{fo.level}</span>
      </div>
      <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} style={{ flex: 1, height: 12, borderRadius: 6,
            background: i <= fo.score * prog(frame, fo.at + 10, 30) + 0.001 ? (center ? C.gold : C.teal) : alpha(C.mist, center ? 0.5 : 0.35) }} />
        ))}
      </div>
      <div style={{ fontSize: T.small, lineHeight: 1.25, marginTop: 10 }}>{fo.why}</div>
    </div>
  );
};

export const S08Porter: React.FC<SceneProps> = ({ dur }) => {
  const frame = useCurrentFrame();
  const cw = 520, gx = 84; // card width, horizontal gap
  const xs = [0, cw + gx, 2 * (cw + gx)];
  const forces: Force[] = [
    { name: "New entrants", level: "Medium-High", score: 4, why: "A site is easy to build; trust and supply are hard.", x: xs[1], y: 0, at: 30 },
    { name: "Hosts (suppliers)", level: "Medium", score: 3, why: "Hosts list on several sites; top homes book direct.", x: xs[0], y: 175, at: 70 },
    { name: "Travellers (buyers)", level: "High", score: 5, why: "No switching cost; prices compared in seconds.", x: xs[2], y: 175, at: 110 },
    { name: "Substitutes", level: "High", score: 5, why: "Hotels, houseboats, relatives, WhatsApp, packages.", x: xs[1], y: 350, at: 150 },
  ];
  const rivalry: Force = { name: "Rivalry", level: "High", score: 5, why: "Airbnb, Booking.com, MMT, Agoda, OYO; none Kerala-only.", x: xs[1], y: 175, at: 190 };
  const mid = xs[1] + cw / 2;
  const lines = [[mid, 160, mid, 175], [cw, 255, xs[1], 255], [xs[1] + cw, 255, xs[2], 255], [mid, 335, mid, 350]];
  return (
    <SceneFrame dur={dur} ring="Industry" title="Porter's Five Forces" why="How hard is it to make money in this industry?"
      soWhat="the moat has to be trust and local supply density, not tech." soWhatAt={Math.round(dur * 0.7)}>
      <svg width={1728} height={510} style={{ position: "absolute", inset: 0 }}>
        {lines.map((l, i) => (
          <line key={i} x1={l[0]} y1={l[1]} x2={l[2]} y2={l[3]} stroke={C.gold} strokeWidth={4} opacity={prog(frame, 200, 20)} />
        ))}
      </svg>
      {forces.map((fo) => <ForceCard key={fo.name} f={fo} w={cw} />)}
      <ForceCard f={rivalry} center w={cw} />
      <div style={{ position: "absolute", left: 0, top: 380, width: cw, fontFamily: sans, fontSize: T.small, color: MUTED, ...reveal(frame, 40, 16) }}>
        Meters show force intensity, 1 (low) to 5 (high). Author's assessment.
      </div>
      <div style={{
        position: "absolute", left: xs[2], top: 350, width: cw, height: 160, boxSizing: "border-box", borderRadius: 16, padding: "14px 24px",
        border: `3px solid ${C.gold}`, background: alpha(C.gold, 0.12), fontFamily: sans, ...reveal(frame, Math.round(dur * 0.5), 20),
      }}>
        <div style={{ fontSize: T.small, fontWeight: 800, color: C.teal, letterSpacing: 1 }}>VERDICT · ATTRACTIVENESS</div>
        <div style={{ fontFamily: serif, fontSize: 44, fontWeight: 600, color: C.ink, lineHeight: 1.1, marginTop: 2 }}>Moderate</div>
        <div style={{ fontSize: T.small, color: C.ink, marginTop: 4 }}>Win a niche; don't go head-on.</div>
      </div>
    </SceneFrame>
  );
};
