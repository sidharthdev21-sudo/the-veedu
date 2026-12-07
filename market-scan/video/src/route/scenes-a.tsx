// Scenes 1–6: Departure and Stop 1 (Size the prize).
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, Easing } from "remotion";
import { color, type, grid, motion } from "../design/tokens";
import { text, RoofMark, RouteMap, EstimateChip, SourceTag } from "../design/components";
import { malayalam } from "../theme";
import { facts as f, fmtInt, roundCr, sizing, topForeign } from "../data/market";
import { FrameworkScene, Header, SceneFade, Wave, useBeat, useBlock, useScene } from "./Shell";
import { Card, Facts, Palm, Src, useEnter, useProg } from "./ui";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const countTo = (frame: number, at: number, to: number) =>
  interpolate(frame, [at, at + motion.countUp], [0, to], { ...clamp, easing: Easing.out(Easing.cubic) });

// ---------------------------------------------------------------------------
// 1. Hook (A: number first · B: question first)
// ---------------------------------------------------------------------------
export const S01Hook: React.FC<{ hook: "A" | "B" }> = ({ hook }) => {
  const frame = useCurrentFrame();
  const beat = useBeat();
  const block = useBlock();
  const e = useEnter();
  const p = useProg();
  const numAt = hook === "A" ? beat("25.9", 14) : beat("25.9", 250);
  const qAt = hook === "A" ? block(1, 200) : 14;
  const question = hook === "A" ? "So why is a real homestay still so hard to find?" : "Ever tried booking a real Kerala homestay?";
  const words = question.split(" ");
  return (
    <SceneFade bg={color.deep}>
      <Palm x={-40} y={560} s={1.2} opacity={0.45 * p(0, 40)} />
      <Palm x={1640} y={600} s={1.05} flip opacity={0.45 * p(10, 40)} />
      <AbsoluteFill style={{ alignItems: "center" }}>
        <div style={{ marginTop: 120, display: "flex", alignItems: "center", gap: 18, ...e(0) }}>
          <RoofMark size={72} />
          <span style={{ fontFamily: malayalam, fontSize: 56, color: color.gold }}>വീട്</span>
        </div>
        <div style={{ marginTop: hook === "A" ? 40 : 300, textAlign: "center", ...e(numAt) }}>
          <div style={text(type.display, { color: color.cream })}>{countTo(frame, numAt, 25.9).toFixed(1)}M</div>
          <div style={text(type.h3, { color: color.gold, marginTop: 12 })}>tourist visits to Kerala in 2025: a record</div>
          <SourceTag style={{ color: color.mist, marginTop: 10 }}>{f.totalVisits.source}</SourceTag>
        </div>
      </AbsoluteFill>
      <div style={{ position: "absolute", top: hook === "A" ? 640 : 330, width: "100%", textAlign: "center", ...text(type.h1, { color: color.cream }) }}>
        {words.map((w, i) => (
          <span key={i} style={{ opacity: p(qAt + i * (hook === "B" ? 5 : 2), 10), color: /real/.test(w) ? color.gold : undefined }}>{w} </span>
        ))}
      </div>
      <Wave tone="dark" />
    </SceneFade>
  );
};

// ---------------------------------------------------------------------------
// 2. Meet The Veedu
// ---------------------------------------------------------------------------
export const S02Meet: React.FC = () => {
  const beat = useBeat();
  const e = useEnter();
  const chips = [["Verified", beat("verified", 150)], ["Owner-hosted", beat("owner-hosted", 160)], ["Local experiences", beat("local experiences", 175)]] as const;
  return (
    <SceneFade bg={color.deep}>
      <AbsoluteFill style={{ alignItems: "center" }}>
        <div style={{ marginTop: 130, display: "flex", alignItems: "center", gap: 28, ...e(beat("The Veedu", 10)) }}>
          <RoofMark size={120} />
          <span style={text({ ...type.display, family: "serif", weight: 600, size: 128 }, { color: color.terracotta })}>The Veedu</span>
        </div>
        <div style={{ marginTop: 28, display: "flex", gap: 24, alignItems: "baseline", ...e(beat("means", 60)) }}>
          <span style={{ fontFamily: malayalam, fontSize: 64, color: color.gold }}>വീട്</span>
          <span style={text(type.h2, { color: color.cream })}>means “home” in Malayalam</span>
        </div>
        <div style={text(type.body, { color: color.cream, marginTop: 28, ...e(beat("homestay discovery", 100)) })}>
          A homestay discovery platform made only for Kerala
        </div>
        <div style={{ display: "flex", gap: 24, marginTop: 40 }}>
          {chips.map(([c, at]) => (
            <div key={c} style={text(type.h3, { color: color.deep, background: color.cream, borderRadius: 999, padding: "14px 36px", ...e(at) })}>✓ {c}</div>
          ))}
        </div>
        <div style={text(type.h1, { color: color.gold, marginTop: 56, ...e(beat("can this win", 300)) })}>Can this win?</div>
      </AbsoluteFill>
      <Wave tone="dark" />
    </SceneFade>
  );
};

// ---------------------------------------------------------------------------
// 3. The route (Departure)
// ---------------------------------------------------------------------------
const STOP_WORDS = ["size of the prize", "big forces", "industry", "customers", "competitors", "ourselves", "way forward"];
export const S03Route: React.FC = () => {
  const frame = useCurrentFrame();
  const beat = useBeat();
  const block = useBlock();
  const e = useEnter();
  const p = useProg();
  const beats = STOP_WORDS.map((w, i) => beat(w, 60 + i * 30));
  const lit = beats.filter((b) => frame >= b).length;
  const qAt = block(1, 360);
  return (
    <SceneFade bg={color.cream}>
      <Header eyebrow="Departure · The Backwater Route" finding="Seven stops, one question" why="scan from the outside in: the market, the forces, then ourselves" />
      <div style={{ position: "absolute", left: grid.margin, top: 320, ...e(4) }}>
        <RouteMap variant="full" current={Math.max(0, Math.min(lit, 7))} boatFrom={Math.max(0, lit - 1)} glide={lit ? p(beats[lit - 1], motion.boatGlide) : 1} lit={lit} />
      </div>
      <div style={{ position: "absolute", left: grid.margin, right: grid.margin, top: 784, height: 80, display: "flex", alignItems: "center", justifyContent: "center", gap: 16,
        background: color.terra10, borderRadius: 12, ...e(qAt) }}>
        <span style={text(type.body, { color: color.ink })}>Every stop ends with one question:</span>
        <span style={text(type.body, { color: color.terraDeep, fontWeight: 800 })}>So what for The Veedu?</span>
      </div>
      <Wave />
    </SceneFade>
  );
};

// ---------------------------------------------------------------------------
// 4. Market pulse
// ---------------------------------------------------------------------------
const Stat: React.FC<{ value: string; label: string; sub: string; src: string; at: number; w: number; x: number }> = ({ value, label, sub, src, at, w, x }) => {
  const e = useEnter();
  return (
    <Card style={{ position: "absolute", left: x, top: 0, width: w, height: 252, ...e(at) }}>
      <div style={text({ ...type.display, size: 64 }, { color: color.teal, whiteSpace: "nowrap" })}>{value}</div>
      <div style={text(type.table, { color: color.ink, fontWeight: 700, marginTop: 8 })}>{label}</div>
      <div style={text(type.table, { color: color.ink, marginTop: 4 })}>{sub}</div>
      <SourceTag style={{ position: "absolute", bottom: 18 }}>{src}</SourceTag>
    </Card>
  );
};

export const S04Pulse: React.FC = () => {
  const frame = useCurrentFrame();
  const beat = useBeat();
  const block = useBlock();
  const e = useEnter();
  const p = useProg();
  const w = 414;
  const xs = [0, 438, 876, 1314];
  const barAt = beat("Ernakulam", 300) + 30;
  const max = topForeign[0].value;
  const KT = "Kerala Tourism Statistics 2025";
  return (
    <FrameworkScene framework="Market pulse" finding="Kochi is Kerala's front door" why="is demand big, growing, and where does it land?"
      soWhat="launch where demand lands: Kochi and Ernakulam." soWhatAt={block(1, 600)}>
      <Stat x={xs[0]} w={w} at={beat("25 million", 30)} value={`${countTo(frame, beat("25 million", 30), f.domesticVisits.value / 1e6).toFixed(2)}M`}
        label="domestic visits, 2025" sub={`+${f.domesticGrowth.value}% · +${f.domesticVs2019.value}% vs 2019`} src={KT} />
      <Stat x={xs[1]} w={w} at={beat("Foreign visits", 120)} value={`${countTo(frame, beat("Foreign visits", 120), f.foreignVisits.value / 1e6).toFixed(2)}M`}
        label="foreign visits, 2025" sub={`+${f.foreignGrowth.value}% · ${f.foreignVs2019.value}% below 2019`} src={KT} />
      <Stat x={xs[2]} w={w} at={beat("50,000", 200)} value={`₹${fmtInt(countTo(frame, beat("50,000", 200), f.receipts.value))} Cr`}
        label="tourism receipts, 2025" sub={`+${f.receiptsGrowth.value}% on 2024`} src="Kerala Tourism via Gulf News" />
      <Stat x={xs[3]} w={w} at={beat("Ernakulam", 300)} value="#1" label="Ernakulam, foreign visits" sub={`#2 domestic · ${(f.ekmDomestic.value / 1e6).toFixed(2)}M`} src={KT} />
      <div style={{ position: "absolute", top: 280, left: 0, width: 1728, ...e(barAt) }}>
        <div style={text(type.table, { color: color.ink, fontWeight: 700 })}>Top foreign markets, share of foreign visits 2025</div>
        <div style={{ display: "flex", gap: 24, marginTop: 14 }}>
          {topForeign.map((t, i) => (
            <div key={t.label} style={{ width: 327 }}>
              <div style={{ display: "flex", justifyContent: "space-between", ...text(type.table, { color: color.ink }) }}>
                <span>{t.label}</span><span style={{ fontWeight: 700 }}>{t.value}%</span>
              </div>
              <div style={{ height: 20, marginTop: 6, background: color.teal10, borderRadius: 10 }}>
                <div style={{ height: 20, width: `${(t.value / max) * 100 * p(barAt + i * motion.stagger, 24)}%`, background: color.teal, borderRadius: 10 }} />
              </div>
            </div>
          ))}
        </div>
        <SourceTag style={{ marginTop: 12 }}>{KT}</SourceTag>
      </div>
    </FrameworkScene>
  );
};

// ---------------------------------------------------------------------------
// 5. Seasonality (indicative)
// ---------------------------------------------------------------------------
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const S05Season: React.FC = () => {
  const beat = useBeat();
  const block = useBlock();
  const e = useEnter();
  const p = useProg();
  const cw = 1144 / 12;
  const winter = beat("Winter", 40), summer = beat("summer holidays", 90), quiet = beat("monsoon", 150), gulf = beat("Gulf families", 220);
  const bands: { label: string; segs: [number, number][]; at: number; bg: string; fg: string; dashed?: boolean }[] = [
    { label: "Peak: winter", segs: [[0, 3], [9, 12]], at: winter, bg: color.teal, fg: color.cream },
    { label: "Summer holidays", segs: [[3, 5]], at: summer, bg: color.teal10, fg: color.teal },
    { label: "Monsoon: Gulf families", segs: [[5, 9]], at: gulf, bg: color.green, fg: color.cream },
  ];
  return (
    <FrameworkScene framework="Seasonality" finding="Gulf families fill the monsoon" why="when do travellers come, and when are rooms empty?"
      soWhat="a monsoon collection for Gulf families." soWhatAt={block(1, 450)}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1144, ...e(10) }}>
        <div style={{ display: "flex", borderBottom: `3px solid ${color.gold}` }}>
          {MONTHS.map((m) => <div key={m} style={{ width: cw, textAlign: "center", paddingBottom: 8, ...text(type.table, { color: color.mistText, fontWeight: 700 }) }}>{m}</div>)}
        </div>
        <div style={{ position: "relative", height: 300, marginTop: 20 }}>
          {MONTHS.map((m, i) => <div key={m} style={{ position: "absolute", left: i * cw, top: 0, height: 300, borderLeft: i ? `1px solid ${color.mist}` : "none", opacity: 0.5 }} />)}
          {/* the quiet monsoon, before the Gulf band fills it */}
          <div style={{ position: "absolute", left: 5 * cw + 4, top: 200, width: 4 * cw - 8, height: 80, border: `2px dashed ${color.mist}`, borderRadius: 12, display: "grid", placeItems: "center",
            ...text(type.table, { color: color.mistText, fontWeight: 700 }), opacity: p(quiet) }}>quiet, until now</div>
          {bands.map((b, bi) =>
            b.segs.map(([s, z], si) => (
              <div key={`${bi}${si}`} style={{ position: "absolute", left: s * cw + 4, top: bi * 96, height: 80, width: Math.max(0, ((z - s) * cw - 8) * p(b.at + si * 4, 24)),
                background: b.bg, borderRadius: 12, overflow: "visible", display: "flex", alignItems: "center" }}>
                {si === b.segs.length - 1 || b.segs.length === 1 ? (
                  <span style={text(type.table, { color: b.fg, fontWeight: 700, padding: "0 16px", whiteSpace: "nowrap" })}>{b.label}</span>
                ) : null}
              </div>
            )),
          )}
        </div>
        <div style={{ display: "flex", gap: 12, alignItems: "center", marginTop: 8 }}>
          <span style={text(type.meta, { color: color.goldDeep, fontWeight: 600, border: `2px dashed ${color.goldDeep}`, borderRadius: 999, padding: "2px 14px" })}>indicative</span>
          <SourceTag>secondary research · bands, not monthly data</SourceTag>
        </div>
      </div>
      <Card style={{ position: "absolute", left: 1168, top: 0, width: 560, ...e(gulf) }}>
        <div style={text({ ...type.display, size: 72 }, { color: color.green })}>~{fmtInt(f.gccVisitors.value)}</div>
        <div style={text(type.table, { color: color.ink, fontWeight: 700, marginTop: 8 })}>visitors from GCC countries, 2025</div>
        <div style={text(type.table, { color: color.ink })}>+{f.gccGrowth.value}% on 2024</div>
        <SourceTag style={{ marginTop: 12 }}>{f.gccVisitors.source}</SourceTag>
      </Card>
      <Facts style={{ position: "absolute", left: 1168, top: 300, width: 560 }} at={[winter, summer]} items={["Winter: peak season", "April–May: families from other states"]} />
    </FrameworkScene>
  );
};

// ---------------------------------------------------------------------------
// 6. TAM / SAM / SOM
// ---------------------------------------------------------------------------
export const S06Sizing: React.FC = () => {
  const beat = useBeat();
  const block = useBlock();
  const e = useEnter();
  const { lead } = useScene();
  const tam = `₹${roundCr(sizing.tamLow)}–${roundCr(sizing.tamHigh)} Cr`;
  const sam = `≈ ₹${roundCr(sizing.sam)} Cr`;
  const som = `₹${sizing.somGbv.toFixed(1)} Cr`;
  const tiers = [
    { k: "TAM", name: "Kerala homestay bookings a year", v: tam, w: 1144, at: beat("550", lead + 60) },
    { k: "SAM", name: `Ernakulam share (≈ ${(sizing.samShare * 100).toFixed(0)}% of visits)`, v: sam, w: 860, at: beat("115", lead + 200) },
    { k: "SOM", name: "Year one: 50 hosts", v: som, w: 576, at: beat("2.4 crore", lead + 400) },
  ];
  return (
    <FrameworkScene framework="TAM / SAM / SOM" finding="Win one dense cluster first" why="how big is the prize, and where do we start?"
      soWhat="prove one cluster before the whole state." soWhatAt={block(1, 800)}>
      {tiers.map((t, i) => (
        <div key={t.k} style={{ position: "absolute", left: (1144 - t.w) / 2, top: i * 150, width: t.w, height: 132, boxSizing: "border-box",
          border: `2px dashed ${color.goldDeep}`, background: i === 2 ? color.terra10 : color.surface, borderRadius: 20, padding: "16px 28px",
          display: "flex", flexDirection: "column", justifyContent: "center", ...e(t.at) }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 20 }}>
            <span style={text(type.h3, { color: color.teal })}>{t.k}</span>
            <span style={text({ ...type.display, size: 64 }, { color: i === 2 ? color.terraDeep : color.ink, whiteSpace: "nowrap" })}>{t.v}</span>
            <EstimateChip />
          </div>
          <div style={text(type.table, { color: color.ink, whiteSpace: "nowrap" })}>{t.name}</div>
        </div>
      ))}
      <div style={{ position: "absolute", left: 1168, top: 0, width: 560 }}>
        <Card style={{ ...e(tiers[0].at + 20) }}>
          <div style={text(type.table, { color: color.ink, fontWeight: 700 })}>Two methods, same range</div>
          <div style={text(type.table, { color: color.ink })}>Supply: ≈ ₹{roundCr(sizing.tamSupply)} Cr · Airbnb: ≈ ₹{roundCr(sizing.tamAirbnb)} Cr</div>
          <Src estimate style={{ marginTop: 8 }}>{f.airbnbOccupancy.value}% occupancy · AirROI</Src>
        </Card>
        <Card style={{ marginTop: 16, ...e(tiers[2].at) }}>
          <div style={text(type.table, { color: color.ink })}>{f.somHosts.value} hosts × {f.somBookingsPerMonth.value}/month × ₹{fmtInt(f.avgNightly.value)} × 12</div>
          <div style={text(type.table, { color: color.ink, fontWeight: 700 })}>= {som} bookings → ≈ ₹{Math.round(sizing.somRevenueLakh)} L revenue at {f.takeRate.value}%</div>
          <Src estimate style={{ marginTop: 8 }}>Author's plan</Src>
        </Card>
      </div>
    </FrameworkScene>
  );
};
