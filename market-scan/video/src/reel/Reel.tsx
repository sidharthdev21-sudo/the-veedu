// Phase 5: 9:16 reel cut (1080×1920). Reuses the data, components and motion of the main video
// with vertical layouts. Composition id: VeeduMarketScanReel.
import React from "react";
import { AbsoluteFill, CalculateMetadataFunction, Series, getStaticFiles, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { Input, ALL_FORMATS, UrlSource } from "mediabunny";
import { C, T, alpha, sans, serif } from "../theme";
import { prog, reveal } from "../anim";
import { EstimateChip, HouseMark, KasavuRule, MUTED, SourceTag, StatCounter, Veedu, Wordmark } from "../components/core";
import { Funnel, TwoByTwoMap } from "../components/charts";
import { KeralaBackdrop, PalmLayer } from "../components/Backdrop";
import { Captions } from "../components/Captions";
import { allCues } from "../captions";
import { REEL_SCRIPT } from "../script";
import { SceneTiming, VO_LEAD_IN, buildTimeline, totalFrames } from "../timeline";
import { facts as f, fmtInt, roundCr, sizing, topForeign } from "../data/market";
import { COMPACT_POSITIONS, CANVAS, FACTORS } from "../scenes/s13-16";
import { BeachheadMap, CTA_URL, CREDIT, MAP_W, TAGLINE } from "../scenes/s17-21";

export const RW = 1080, RH = 1920, RSAFE = 96;
const CW = RW - RSAFE * 2; // 888
const TOP = 360; // content top
type P = { dur: number };

// ---------------------------------------------------------------------------
// Frame for reel scenes
// ---------------------------------------------------------------------------
const ReelFrame: React.FC<{ dur: number; title?: string; soWhat?: React.ReactNode; soWhatAt?: number; children: React.ReactNode; bare?: boolean }> = ({
  dur, title, soWhat, soWhatAt, children, bare,
}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 14, dur - 8, dur], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const sw = prog(frame, soWhatAt ?? Math.round(dur * 0.6), 20);
  return (
    <AbsoluteFill style={{ opacity }}>
      {!bare ? (
        <div style={{ position: "absolute", left: RSAFE, top: 130, width: CW }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, ...reveal(frame, 0, 16) }}>
            <HouseMark size={46} />
            <span style={{ fontFamily: sans, fontSize: T.small, fontWeight: 800, letterSpacing: 2, color: C.teal }}>KERALA HOMESTAY MARKET SCAN</span>
          </div>
          {title ? <div style={{ fontFamily: serif, fontSize: 72, fontWeight: 600, color: C.ink, marginTop: 18, lineHeight: 1.05, ...reveal(frame, 4, 18) }}>{title}</div> : null}
        </div>
      ) : null}
      <div style={{ position: "absolute", left: RSAFE, top: bare ? 0 : TOP, width: CW, height: bare ? RH : 1120 }}>{children}</div>
      {soWhat ? (
        <div style={{
          position: "absolute", left: RSAFE, top: 1500, width: CW, boxSizing: "border-box", borderLeft: `10px solid ${C.terracotta}`,
          background: "#FFFFFF", borderRadius: "0 14px 14px 0", padding: "18px 26px", fontFamily: sans, fontSize: T.body, lineHeight: 1.3, color: C.ink,
          opacity: sw, translate: `${(1 - sw) * -30}px 0px`,
        }}>
          <span style={{ fontWeight: 800, color: C.terracotta }}>So what: </span>{soWhat}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// R1 Hook
// ---------------------------------------------------------------------------
const R1: React.FC<P> = ({ dur }) => {
  const frame = useCurrentFrame();
  return (
    <ReelFrame dur={dur} bare>
      <PalmLayer opacity={prog(frame, 0, 30)} />
      <div style={{ position: "absolute", top: 560, width: CW, textAlign: "center" }}>
        <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 210, color: C.teal, lineHeight: 1 }}>
          <StatCounter to={f.totalVisits.value / 1e6} start={4} dur={46} format={(n) => `${n.toFixed(1)}M`} />
        </div>
        <div style={{ fontFamily: serif, fontSize: 60, color: C.ink, marginTop: 20, ...reveal(frame, 30, 18) }}>
          visits to Kerala in 2025.<br /><span style={{ color: C.gold, fontWeight: 700 }}>A record.</span>
        </div>
        <SourceTag fact={f.totalVisits} style={{ justifyContent: "center", marginTop: 16, ...reveal(frame, 40, 18) }} />
        <div style={{ fontFamily: sans, fontSize: 44, lineHeight: 1.35, color: C.ink, marginTop: 70, ...reveal(frame, 96, 22) }}>
          Yet finding a verified homestay still means <b style={{ color: C.teal }}>scrolling Instagram</b> and <b style={{ color: C.teal }}>trusting WhatsApp forwards.</b>
        </div>
      </div>
    </ReelFrame>
  );
};

// ---------------------------------------------------------------------------
// R2 Market pulse
// ---------------------------------------------------------------------------
const Card: React.FC<{ at: number; label: string; sub: string; tag: string; accent?: string; children: React.ReactNode }> = ({ at, label, sub, tag, accent = C.teal, children }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{
      width: 434, height: 300, boxSizing: "border-box", background: "#FFFFFF", borderRadius: 18, padding: "22px 24px", borderTop: `6px solid ${accent}`,
      display: "flex", flexDirection: "column", justifyContent: "space-between", fontFamily: sans, ...reveal(frame, at, 18),
    }}>
      <div style={{ fontSize: T.small, fontWeight: 700, color: MUTED }}>{label}</div>
      <div style={{ fontFamily: serif, fontWeight: 600, fontSize: 76, color: accent, lineHeight: 1, whiteSpace: "nowrap" }}>{children}</div>
      <div style={{ fontSize: T.small, fontWeight: 700, lineHeight: 1.2 }}>{sub}</div>
      <div style={{ fontSize: T.small, color: MUTED }}>{tag}</div>
    </div>
  );
};

const R2: React.FC<P> = ({ dur }) => (
  <ReelFrame dur={dur} title="Market pulse" soWhat="demand is big and growing; Ernakulam is the gateway district.">
    <TopMarkets />
    <div style={{ display: "flex", flexWrap: "wrap", gap: 20 }}>
      <Card at={14} label="Domestic visits, 2025" sub={`+${f.domesticGrowth.value}% vs 2024`} tag="Kerala Tourism 2025">
        <StatCounter to={f.domesticVisits.value / 1e6} start={18} format={(n) => `${n.toFixed(2)}M`} />
      </Card>
      <Card at={24} label="Foreign visits, 2025" sub={`+${f.foreignGrowth.value}% · ~${f.foreignVs2019.value}% below 2019`} tag="Kerala Tourism 2025">
        <StatCounter to={f.foreignVisits.value / 1e6} start={28} format={(n) => `${n.toFixed(2)}M`} />
      </Card>
      <Card at={34} label="Tourism receipts" sub={`+${f.receiptsGrowth.value}% vs 2024`} tag="via Gulf News">
        <StatCounter to={f.receipts.value} start={38} format={(n) => `₹${fmtInt(n)}`} /><span style={{ fontSize: 36, marginLeft: 6 }}>Cr</span>
      </Card>
      <Card at={44} label="Ernakulam domestic (#2)" sub={`#1 for foreign: ${fmtInt(f.ekmForeign.value)}`} tag="Kerala Tourism 2025" accent={C.green}>
        <StatCounter to={f.ekmDomestic.value / 1e6} start={48} format={(n) => `${n.toFixed(2)}M`} />
      </Card>
    </div>
  </ReelFrame>
);

const TopMarkets: React.FC = () => {
  const frame = useCurrentFrame();
  const max = topForeign[0].value;
  return (
    <div style={{ position: "absolute", top: 660, width: CW, fontFamily: sans }}>
      <div style={{ fontSize: T.small, fontWeight: 800, color: C.teal, marginBottom: 10, ...reveal(frame, 80, 16) }}>TOP FOREIGN MARKETS · share of foreign visits</div>
      {topForeign.map((m, i) => {
        const p = prog(frame, 90 + i * 6, 26);
        return (
          <div key={m.label} style={{ display: "flex", alignItems: "center", height: 50, gap: 16, opacity: p }}>
            <span style={{ width: 150, fontSize: T.small, fontWeight: 700 }}>{m.label}</span>
            <div style={{ height: 26, width: (m.value / max) * 560 * p, background: i < 2 ? C.teal : alpha(C.teal, 0.55), borderRadius: 4 }} />
            <span style={{ fontSize: T.small, fontWeight: 700 }}>{m.value.toFixed(1)}%</span>
          </div>
        );
      })}
      <div style={{ fontSize: T.small, color: MUTED, marginTop: 6 }}>Kerala Tourism Statistics 2025</div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// R3 Sizing
// ---------------------------------------------------------------------------
const R3: React.FC<P> = ({ dur }) => {
  const frame = useCurrentFrame();
  const s = sizing;
  const t = [20, 80, 140];
  const lines = [
    { at: t[0] + 10, k: "TAM", txt: <>Two methods, {f.airbnbOccupancy.value}% occupancy: supply ≈ ₹{roundCr(s.tamSupply)} Cr · Airbnb proxy ≈ ₹{roundCr(s.tamAirbnb)} Cr</> },
    { at: t[1] + 10, k: "SAM", txt: <>Ernakulam = {(s.samShare * 100).toFixed(1)}% of state visits × ₹{roundCr(s.tamMid)} Cr midpoint</> },
    { at: t[2] + 10, k: "SOM", txt: <>{f.somHosts.value} hosts × {f.somBookingsPerMonth.value}/month × ₹{fmtInt(f.avgNightly.value)} × 12 → ≈ ₹{Math.round(s.somRevenueLakh)} L revenue at {f.takeRate.value}%</> },
  ];
  return (
    <ReelFrame dur={dur} title="TAM / SAM / SOM" soWhat="year one is small, so win one dense cluster first." soWhatAt={Math.round(dur * 0.7)}>
      <Funnel width={CW} tierHeight={160} gap={14} starts={t} tiers={[
        { name: "TAM · KERALA HOMESTAYS", value: <>₹{roundCr(s.tamLow)}–{roundCr(s.tamHigh)} Cr</>, color: C.teal },
        { name: "SAM · ERNAKULAM", value: <>≈ ₹{roundCr(s.sam)} Cr</>, color: alpha(C.teal, 0.75) },
        { name: "SOM · YEAR 1 BOOKINGS", value: <>₹{s.somGbv.toFixed(1)} Cr</>, color: C.terracotta },
      ]} />
      <div style={{ marginTop: 20, display: "flex", flexDirection: "column", gap: 14 }}>
        {lines.map((l) => (
          <div key={l.k} style={{ display: "flex", gap: 14, fontFamily: sans, fontSize: T.small, lineHeight: 1.3, ...reveal(frame, l.at, 16, 10) }}>
            <span style={{ fontWeight: 800, color: C.teal, width: 70, flexShrink: 0 }}>{l.k}</span>
            <span style={{ flex: 1 }}>{l.txt}</span>
            <EstimateChip />
          </div>
        ))}
        <div style={{ fontFamily: sans, fontSize: T.small, color: MUTED, ...reveal(frame, 170, 16) }}>Inputs: Kerala Tourism 2025 · Onmanorama 2025 · AirROI Oct 2026 · secondary research</div>
      </div>
    </ReelFrame>
  );
};

// ---------------------------------------------------------------------------
// R4 Positioning map
// ---------------------------------------------------------------------------
const R4: React.FC<P> = ({ dur }) => {
  const frame = useCurrentFrame();
  const glowAt = Math.round(dur * 0.4);
  return (
    <ReelFrame dur={dur} title="Positioning map" soWhat="own the empty corner: Kerala-only, authentic and bookable." soWhatAt={glowAt + 60}>
      <TwoByTwoMap width={CW} height={860} points={COMPACT_POSITIONS} start={20} stagger={8} glowAt={glowAt} glowRect={[7.5, 7.9, 10, 10]}
        xAxis={["Generic", "Kerala-specialised"]} yAxis={["Transactional", "Authentic home"]} />
      <div style={{ fontFamily: sans, fontSize: T.small, color: MUTED, marginTop: 14, lineHeight: 1.3, ...reveal(frame, 40, 16) }}>
        Hollow = no booking · dashed = low trust · gold zone = whitespace. Positions are qualitative.
      </div>
    </ReelFrame>
  );
};

// ---------------------------------------------------------------------------
// R5 Strategy canvas, rotated: factors as rows, scores 1–5 across
// ---------------------------------------------------------------------------
const R5: React.FC<P> = ({ dur }) => {
  const frame = useCurrentFrame();
  const labelW = 390, plotW = CW - labelW - 30, rowH = 86, top = 70;
  const X = (v: number) => labelW + 30 + ((v - 1) / 4) * plotW;
  const Y = (i: number) => top + i * rowH + rowH / 2;
  return (
    <ReelFrame dur={dur} title="Strategy canvas" soWhat="compete on trust, curation and experiences, not breadth." soWhatAt={Math.round(dur * 0.72)}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 22px", fontFamily: sans, fontSize: T.small, fontWeight: 700 }}>
        {CANVAS.map((s, i) => (
          <div key={s.name} style={{ display: "flex", alignItems: "center", gap: 8, color: i === 3 ? C.terracotta : C.ink, ...reveal(frame, 16 + i * 20, 14, 6) }}>
            <svg width={36} height={12}><line x1={0} y1={6} x2={36} y2={6} stroke={s.color} strokeWidth={s.width} strokeDasharray={s.dash} /></svg>
            {s.name.replace(" (OTA avg)", "")}
          </div>
        ))}
      </div>
      <svg width={CW} height={top + FACTORS.length * rowH + 40} style={{ marginTop: 10, overflow: "visible" }}>
        {[1, 2, 3, 4, 5].map((v) => (
          <g key={v}>
            <line x1={X(v)} x2={X(v)} y1={top - 10} y2={top + FACTORS.length * rowH} stroke={alpha(C.mist, 0.5)} strokeWidth={1.5} />
            <text x={X(v)} y={top - 22} textAnchor="middle" fontFamily={sans} fontSize={T.small} fill={MUTED}>{v}</text>
          </g>
        ))}
        {FACTORS.map((fct, i) => (
          <text key={fct} x={0} y={Y(i) + 10} fontFamily={sans} fontSize={T.small} fontWeight={600} fill={C.ink}>{fct.replace("\n", " ")}</text>
        ))}
        {CANVAS.map((s, si) => {
          const p = prog(frame, 16 + si * 20, 36);
          const pts = s.values.map((v, i) => `${X(v)},${Y(i)}`).join(" ");
          const len = 3000;
          return (
            <g key={s.name}>
              <polyline points={pts} fill="none" stroke={s.color} strokeWidth={s.width} strokeLinejoin="round"
                strokeDasharray={s.dash ?? len} strokeDashoffset={s.dash ? 0 : len * (1 - p)} opacity={s.dash ? p : 1} />
              {s.values.map((v, i) => <circle key={i} cx={X(v)} cy={Y(i)} r={s.width + 3} fill={s.color} opacity={p >= (i + 0.5) / s.values.length ? 1 : 0} />)}
            </g>
          );
        })}
      </svg>
      <div style={{ fontFamily: sans, fontSize: T.small, color: MUTED, marginTop: -6 }}>Scores are the author's qualitative assessment.</div>
    </ReelFrame>
  );
};

// ---------------------------------------------------------------------------
// R6 Beachhead
// ---------------------------------------------------------------------------
const R6: React.FC<P> = ({ dur }) => {
  const frame = useCurrentFrame();
  const sc = CW / MAP_W;
  return (
    <ReelFrame dur={dur} title="Beachhead: Ernakulam">
      <div style={{ width: CW, height: 500 * sc, position: "relative" }}>
        <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", scale: `${sc}` }}><BeachheadMap /></div>
      </div>
      <div style={{ fontFamily: sans, fontSize: T.small, color: MUTED, marginTop: 8 }}>Stylised map; positions approximate.</div>
      <div style={{ fontFamily: serif, fontSize: 44, lineHeight: 1.3, color: C.ink, marginTop: 34, ...reveal(frame, 80, 22) }}>
        <Veedu /> is the Kerala-only platform of verified, owner-hosted homes. <span style={{ color: C.teal }}>Every home is checked in person.</span>
      </div>
    </ReelFrame>
  );
};

// ---------------------------------------------------------------------------
// R7 CTA
// ---------------------------------------------------------------------------
const R7: React.FC<P> = ({ dur }) => {
  const frame = useCurrentFrame();
  return (
    <ReelFrame dur={dur} bare>
      <PalmLayer opacity={prog(frame, 0, 30)} />
      <div style={{ position: "absolute", top: 640, width: CW, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
        <div style={reveal(frame, 0, 20)}><Wordmark scale={1.05} draw={prog(frame, 0, 40)} /></div>
        <div style={{ fontFamily: serif, fontSize: 64, color: C.ink, marginTop: 36, ...reveal(frame, 20, 20) }}>{TAGLINE}</div>
        <div style={{ marginTop: 30 }}><KasavuRule width={520} p={prog(frame, 34, 24)} /></div>
        <div style={{ fontFamily: sans, fontSize: 38, fontWeight: 700, color: C.teal, marginTop: 30, ...reveal(frame, 44, 20) }}>{CTA_URL}</div>
        <div style={{ fontFamily: sans, fontSize: T.body, color: MUTED, marginTop: 14, ...reveal(frame, 56, 20) }}>{CREDIT}</div>
      </div>
    </ReelFrame>
  );
};

const REEL_SCENES: React.FC<P>[] = [R1, R2, R3, R4, R5, R6, R7];

// ---------------------------------------------------------------------------
// Composition
// ---------------------------------------------------------------------------
export type ReelProps = { showCaptions: boolean; timeline?: SceneTiming[]; voFiles?: Record<number, string> };
export const reelVoPath = (n: number) => `voiceover/reel-${String(n).padStart(2, "0")}.mp3`;

export const calculateReelMetadata: CalculateMetadataFunction<ReelProps> = async ({ props }) => {
  const files = new Set(getStaticFiles().map((x) => x.name));
  const audio: Record<number, number> = {};
  const voFiles: Record<number, string> = {};
  for (let n = 1; n <= REEL_SCENES.length; n++) {
    const p = reelVoPath(n);
    if (files.has(p)) {
      const input = new Input({ formats: ALL_FORMATS, source: new UrlSource(staticFile(p)) });
      audio[n] = await input.computeDuration();
      voFiles[n] = p;
    }
  }
  const timeline = buildTimeline(audio, REEL_SCRIPT);
  return { durationInFrames: totalFrames(timeline), props: { ...props, timeline, voFiles } };
};

export const reelDefaultFrames = () => totalFrames(buildTimeline({}, REEL_SCRIPT));

export const VeeduMarketScanReel: React.FC<ReelProps> = ({ showCaptions, timeline: tl, voFiles = {} }) => {
  const timeline = tl ?? buildTimeline({}, REEL_SCRIPT);
  const cues = allCues(timeline, REEL_SCRIPT);
  return (
    <AbsoluteFill>
      <KeralaBackdrop />
      <Series>
        {timeline.map((t, i) => {
          const Scene = REEL_SCENES[i];
          return (
            <Series.Sequence key={t.key} name={`R${t.n} ${t.key}`} durationInFrames={t.durationInFrames}>
              <Scene dur={t.durationInFrames} />
              {voFiles[t.n] ? <Audio src={staticFile(voFiles[t.n])} from={VO_LEAD_IN} /> : null}
            </Series.Sequence>
          );
        })}
      </Series>
      {showCaptions ? <Captions cues={cues} bottom={250} width={CW} /> : null}
    </AbsoluteFill>
  );
};
