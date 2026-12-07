import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C, T, alpha, sans, serif } from "../theme";
import { prog, reveal } from "../anim";
import { Chip, KasavuRule, MUTED, SceneFrame, SourceTag, StatCounter, Veedu, Wordmark, RINGS } from "../components/core";
import { PalmLayer } from "../components/Backdrop";
import { domesticShare, facts as f, fmtInt, topForeign } from "../data/market";

export type SceneProps = { dur: number };

// ---------------------------------------------------------------------------
// 1. Hook
// ---------------------------------------------------------------------------
export const S01Hook: React.FC<SceneProps> = ({ dur }) => {
  const frame = useCurrentFrame();
  return (
    <SceneFrame dur={dur} full>
      <PalmLayer opacity={prog(frame, 0, 40)} />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <div style={{ textAlign: "center", marginTop: -110 }}>
          <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 168, color: C.teal, lineHeight: 1, ...reveal(frame, 0, 16) }}>
            <StatCounter to={f.totalVisits.value / 1e6} start={4} dur={46} format={(n) => `${n.toFixed(1)} million`} />
          </div>
          <div style={{ fontFamily: serif, fontSize: 56, color: C.ink, marginTop: 18, ...reveal(frame, 30, 18) }}>
            visits to Kerala in 2025. <span style={{ color: C.gold, fontWeight: 700 }}>A record.</span>
          </div>
          <SourceTag fact={f.totalVisits} style={{ justifyContent: "center", marginTop: 14, ...reveal(frame, 40, 18) }} />
          <div style={{ width: 1180, margin: "44px auto 0", fontFamily: sans, fontSize: 40, lineHeight: 1.35, color: C.ink, ...reveal(frame, 96, 22) }}>
            Yet finding a genuine, verified homestay still means
            <b style={{ color: C.teal }}> scrolling Instagram</b> and
            <b style={{ color: C.teal }}> trusting WhatsApp forwards.</b>
          </div>
        </div>
      </AbsoluteFill>
    </SceneFrame>
  );
};

// ---------------------------------------------------------------------------
// 2. Meet The Veedu
// ---------------------------------------------------------------------------
export const S02Meet: React.FC<SceneProps> = ({ dur }) => {
  const frame = useCurrentFrame();
  const chips = ["Verified hosts", "Kerala-only curation", "Stay + experiences"];
  return (
    <SceneFrame dur={dur} full>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: -90 }}>
          <div style={{ ...reveal(frame, 0, 20) }}>
            <Wordmark scale={1.25} draw={prog(frame, 0, 45)} />
          </div>
          <div style={{ marginTop: 34 }}>
            <KasavuRule width={720} p={prog(frame, 30, 30)} />
          </div>
          <div style={{ width: 1300, textAlign: "center", marginTop: 34, fontFamily: sans, fontSize: 42, lineHeight: 1.35, color: C.ink, ...reveal(frame, 50, 20) }}>
            A homestay discovery platform made only for Kerala: verified, owner-hosted homes, with the local experiences around them.
          </div>
          <div style={{ display: "flex", gap: 24, marginTop: 42 }}>
            {chips.map((c, i) => (
              <div key={c} style={reveal(frame, 110 + i * 10, 18)}>
                <Chip tone="teal" style={{ fontSize: T.body, padding: "10px 30px" }}>{c}</Chip>
              </div>
            ))}
          </div>
        </div>
      </AbsoluteFill>
    </SceneFrame>
  );
};

// ---------------------------------------------------------------------------
// 3. Roadmap: concentric rings, outside in
// ---------------------------------------------------------------------------
const RING_DESC: Record<string, string> = {
  Macro: "PESTEL, scored ETOP-style",
  Industry: "Porter's Five Forces",
  Market: "Size, growth, seasonality",
  Customer: "Segments, personas, jobs-to-be-done",
  Competitors: "Map, matrix, features, positioning, canvas",
  Internal: "SWOT → TOWS",
  "So what": "Beachhead, KPIs, risks, Go/No-Go",
};

export const S03Roadmap: React.FC<SceneProps> = ({ dur }) => {
  const frame = useCurrentFrame();
  const cx = 300, cy = 300;
  const step = 40;
  const ringAt = (i: number) => 30 + i * 22;
  return (
    <SceneFrame dur={dur} title="To see if this idea can win, we scan from the outside in." contentBottom={900}>
      <div style={{ display: "flex", alignItems: "center", gap: 90, height: "100%" }}>
        <svg width={600} height={600} style={{ flexShrink: 0, marginTop: 10 }}>
          {RINGS.map((r, i) => {
            const rad = 290 - i * step;
            const p = prog(frame, ringAt(i), 20);
            const isLast = i === RINGS.length - 1;
            return (
              <circle key={r} cx={cx} cy={cy} r={rad} fill={isLast ? alpha(C.terracotta, 0.9 * p) : i % 2 ? alpha(C.teal, 0.06) : alpha(C.cream, 0)}
                stroke={isLast ? C.terracotta : p > 0.5 ? C.teal : alpha(C.mist, 0.6)} strokeWidth={p > 0.5 ? 4 : 2} opacity={0.35 + 0.65 * p} />
            );
          })}
          <text x={cx} y={cy + 12} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={T.small} fill={C.cream}
            opacity={prog(frame, ringAt(6) + 10, 16)}>So what</text>
        </svg>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {RINGS.map((r, i) => (
            <div key={r} style={{ display: "flex", alignItems: "baseline", gap: 18, fontFamily: sans, ...reveal(frame, ringAt(i), 16, 12) }}>
              <span style={{ width: 44, fontSize: T.small, fontWeight: 800, color: C.gold }}>{i + 1}</span>
              <span style={{ width: 250, fontSize: T.body, fontWeight: 800, color: i === 6 ? C.terracotta : C.teal }}>{r}</span>
              <span style={{ fontSize: T.body, color: MUTED }}>{RING_DESC[r]}</span>
            </div>
          ))}
        </div>
      </div>
    </SceneFrame>
  );
};

// ---------------------------------------------------------------------------
// 4. Market pulse
// ---------------------------------------------------------------------------
const StatCard: React.FC<{ at: number; label: string; children: React.ReactNode; sub: React.ReactNode; tag: string; accent?: string }> = ({
  at, label, children, sub, tag, accent = C.teal,
}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{
      width: 414, height: 250, boxSizing: "border-box", background: "#FFFFFF", borderRadius: 18, padding: "20px 26px",
      borderTop: `6px solid ${accent}`, display: "flex", flexDirection: "column", justifyContent: "space-between", fontFamily: sans,
      boxShadow: `0 6px 24px ${alpha(C.ink, 0.05)}`, ...reveal(frame, at, 18),
    }}>
      <div style={{ fontSize: T.small, fontWeight: 700, color: MUTED }}>{label}</div>
      <div style={{ fontFamily: serif, fontWeight: 600, fontSize: 76, color: accent, lineHeight: 1, whiteSpace: "nowrap" }}>{children}</div>
      <div style={{ fontSize: T.small, fontWeight: 700, color: C.ink }}>{sub}</div>
      <div style={{ fontSize: T.small, color: MUTED, whiteSpace: "nowrap" }}>{tag}</div>
    </div>
  );
};

export const S04Pulse: React.FC<SceneProps> = ({ dur }) => {
  const frame = useCurrentFrame();
  const max = topForeign[0].value;
  return (
    <SceneFrame dur={dur} ring="Market" title="Market pulse" why="Is demand big, growing, and where does it concentrate?"
      soWhat="demand is big and growing, and Ernakulam is the gateway district.">
      <div style={{ display: "flex", gap: 24 }}>
        <StatCard at={20} label="Domestic visits, 2025" sub={`+${f.domesticGrowth.value}% vs 2024`} tag="Kerala Tourism 2025">
          <StatCounter to={f.domesticVisits.value / 1e6} start={24} format={(n) => `${n.toFixed(2)}M`} />
        </StatCard>
        <StatCard at={32} label="Foreign visits, 2025" sub={`+${f.foreignGrowth.value}% · ~${f.foreignVs2019.value}% below 2019`} tag="Kerala Tourism 2025">
          <StatCounter to={f.foreignVisits.value / 1e6} start={36} format={(n) => `${n.toFixed(2)}M`} />
        </StatCard>
        <StatCard at={44} label="Tourism receipts, 2025" sub={`+${f.receiptsGrowth.value}% vs 2024`} tag="Kerala Tourism, via Gulf News">
          <StatCounter to={f.receipts.value} start={48} format={(n) => `₹${fmtInt(n)}`} />
          <span style={{ fontSize: 40, marginLeft: 8 }}>Cr</span>
        </StatCard>
        <StatCard at={56} label="Ernakulam domestic (#2)" sub={`#1 for foreign: ${fmtInt(f.ekmForeign.value)}`} tag="Kerala Tourism 2025" accent={C.green}>
          <StatCounter to={f.ekmDomestic.value / 1e6} start={60} format={(n) => `${n.toFixed(2)}M`} />
        </StatCard>
      </div>
      <div style={{ display: "flex", gap: 60, marginTop: 30, fontFamily: sans }}>
        <div style={{ width: 1000 }}>
          <div style={{ fontSize: T.small, fontWeight: 800, color: C.teal, marginBottom: 8, ...reveal(frame, 110, 16) }}>
            TOP FOREIGN MARKETS · share of foreign visits
          </div>
          {topForeign.map((m, i) => {
            const p = prog(frame, 120 + i * 6, 26);
            return (
              <div key={m.label} style={{ display: "flex", alignItems: "center", height: 36, gap: 16, opacity: p }}>
                <span style={{ width: 130, fontSize: T.small, fontWeight: 700 }}>{m.label}</span>
                <div style={{ height: 22, width: (m.value / max) * 620 * p, background: i < 2 ? C.teal : alpha(C.teal, 0.55), borderRadius: 4 }} />
                <span style={{ fontSize: T.small, fontWeight: 700 }}>{m.value.toFixed(1)}%</span>
              </div>
            );
          })}
        </div>
        <div style={{ flex: 1, alignSelf: "center", ...reveal(frame, 150, 20) }}>
          <div style={{ fontFamily: serif, fontSize: 64, color: C.teal, fontWeight: 600, lineHeight: 1 }}>{domesticShare.toFixed(1)}%</div>
          <div style={{ fontSize: T.body, color: C.ink, marginTop: 8 }}>of all visits are domestic</div>
          <SourceTag text="Derived · Kerala Tourism 2025" style={{ marginTop: 6 }} />
        </div>
      </div>
    </SceneFrame>
  );
};

export { Veedu };
