// Scenes 7–12: Stop 2 (Big forces), Stop 3 (The industry), Stop 4 (The customers), Stop 5 (The competitors, part 1).
import React from "react";
import { color, type, motion, border, radius } from "../design/tokens";
import { text, OTTag, ImpactDots, VerdictBadge, SourceTag, Veedu } from "../design/components";
import { facts as f, fmtInt, domesticShare } from "../data/market";
import { FrameworkScene, useBeat, useBlock } from "./Shell";
import { Card, Facts, Mark, useEnter, useProg } from "./ui";

// ---------------------------------------------------------------------------
// 7. PESTEL + ETOP
// ---------------------------------------------------------------------------
type OT = "O" | "T" | "OT";
const PESTEL: { k: string; name: string; word: string; point: string; ot: OT; impact: 1 | 2 | 3 }[] = [
  { k: "P", name: "Political", word: "Political", point: "The state grades homestays Silver, Gold and Diamond", ot: "O", impact: 3 },
  { k: "E", name: "Economic", word: "Economic", point: `Booming demand, but OTAs take ~${f.bookingFee.value}% from hosts`, ot: "OT", impact: 2 },
  { k: "S", name: "Social", word: "Social", point: `${Math.round(domesticShare)}% of visits are domestic; travellers want to live like locals`, ot: "O", impact: 3 },
  { k: "T", name: "Technological", word: "Technological", point: "UPI is everywhere; discovery happens on Reels", ot: "O", impact: 2 },
  { k: "En", name: "Environmental", word: "Environmental", point: "Floods and landslides, especially in the hills", ot: "T", impact: 3 },
  { k: "L", name: "Legal", word: "Legal", point: `Owner lives on site, ${f.homestayMaxRooms.value} rooms at most: caps supply, proves authenticity`, ot: "OT", impact: 3 },
];

export const S07Pestel: React.FC = () => {
  const beat = useBeat();
  const block = useBlock();
  const e = useEnter();
  const p = useProg();
  const ats = PESTEL.map((x, i) => beat(x.word, 40 + i * 120));
  const net = block(1, 1100);
  const count = (k: OT) => PESTEL.filter((x) => x.ot === k).length;
  const segs = [
    { label: `Opportunities ▲ ${count("O")}`, n: count("O"), bg: color.green10, fg: color.greenDeep },
    { label: `Both ${count("OT")}`, n: count("OT"), bg: color.teal10, fg: color.ink },
    { label: `Threats ▼ ${count("T")}`, n: count("T"), bg: color.terra10, fg: color.terraDeep },
  ];
  return (
    <FrameworkScene framework="PESTEL + ETOP" finding="More opportunities than threats" why="which outside forces help or hurt a Kerala homestay platform?"
      soWhat="use the state grades as a ready-made trust layer." soWhatAt={net + 30}>
      {PESTEL.map((x, i) => (
        <Card key={x.k} style={{ position: "absolute", left: (i % 3) * 584, top: Math.floor(i / 3) * 190, width: 560, height: 180, padding: "16px 22px", ...e(ats[i]) }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={text(type.h3, { color: color.teal, width: 56 })}>{x.k}</span>
            <span style={text(type.table, { color: color.ink, fontWeight: 800, flex: 1 })}>{x.name}</span>
            <ImpactDots level={x.impact} />
            <OTTag kind={x.ot} />
          </div>
          <div style={text(type.table, { color: color.ink, marginTop: 12 })}>{x.point}</div>
        </Card>
      ))}
      <div style={{ position: "absolute", left: 0, top: 384, width: 1728, display: "flex", alignItems: "center", gap: 16, ...e(net) }}>
        <span style={text(type.table, { color: color.ink, fontWeight: 800, width: 180 })}>ETOP net</span>
        <div style={{ flex: 1, display: "flex", height: 48, borderRadius: 12, overflow: "hidden" }}>
          {segs.map((s) => (
            <div key={s.label} style={{ width: `${(s.n / PESTEL.length) * 100 * p(net, 30)}%`, background: s.bg, display: "flex", alignItems: "center", paddingLeft: 16, overflow: "hidden" }}>
              <span style={text(type.table, { color: s.fg, fontWeight: 800, whiteSpace: "nowrap" })}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
      <SourceTag style={{ position: "absolute", left: 0, top: 440, ...e(ats[0]) }}>
        Kerala Tourism homestay guidelines and Statistics 2025 · OTA fee approx. (partner guides) · impact: author's judgement
      </SourceTag>
    </FrameworkScene>
  );
};

// ---------------------------------------------------------------------------
// 8. Porter's Five Forces
// ---------------------------------------------------------------------------
const FORCES = [
  { name: "New entrants", word: "New entrants", level: 3, note: "Easy to build, hard to trust", x: 386, y: 0 },
  { name: "Host power", word: "Hosts have", level: 3, note: "Medium: hosts list everywhere", x: 0, y: 160 },
  { name: "Rivalry", word: "rivalry", level: 5, note: "Intense; none built for Kerala", x: 386, y: 160 },
  { name: "Traveller power", word: "Travellers have", level: 4, note: "High: switching is free", x: 772, y: 160 },
  { name: "Substitutes", word: "Substitutes", level: 4, note: "Hotels, houseboats, relatives", x: 386, y: 320 },
];
const LEVEL = ["", "Very low", "Low", "Medium", "High", "Very high"];

export const S08Porter: React.FC = () => {
  const beat = useBeat();
  const block = useBlock();
  const e = useEnter();
  const p = useProg();
  const ats = FORCES.map((x, i) => beat(x.word, 60 + i * 110));
  const verdict = block(1, 800);
  return (
    <FrameworkScene framework="Porter's Five Forces" finding="Win a niche. Don't go head-on." why="how hard is it to make money in this industry?"
      soWhat="win on trust and local supply, not on tech." soWhatAt={verdict + 40}>
      <svg width={1144} height={460} style={{ position: "absolute", left: 0, top: 0 }}>
        {[[572, 128, 572, 160], [372, 224, 386, 224], [758, 224, 772, 224], [572, 288, 572, 320]].map(([a, b, c, d], i) => (
          <line key={i} x1={a} y1={b} x2={c} y2={d} stroke={color.mist} strokeWidth={3} opacity={p(ats[2] - 20)} />
        ))}
      </svg>
      {FORCES.map((x, i) => (
        <Card key={x.name} tone={x.name === "Rivalry" ? "teal" : "plain"} style={{ position: "absolute", left: x.x, top: x.y, width: 372, height: 128, padding: "10px 18px", ...e(ats[i]) }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={text(type.table, { color: color.ink, fontWeight: 800 })}>{x.name}</span>
            <span style={text(type.table, { color: color.ink, fontWeight: 700, letterSpacing: -2 })} aria-label={LEVEL[x.level]}>{"●".repeat(x.level)}{"○".repeat(5 - x.level)}</span>
          </div>
          <div style={text(type.table, { color: color.ink })}>{x.note}</div>
        </Card>
      ))}
      <div style={{ position: "absolute", left: 1168, top: 0, width: 560 }}>
        <VerdictBadge style={{ ...e(verdict) }}>Moderately attractive</VerdictBadge>
        <Facts style={{ marginTop: 28 }} at={[ats[0], ats[3], ats[4]]} items={["Listing sites are easy to copy; trust is not", "Travellers switch at no cost", "No rival is built for Kerala"]} />
        <SourceTag style={{ marginTop: 20, ...e(ats[0]) }}>● = force intensity, author's qualitative judgement</SourceTag>
      </div>
    </FrameworkScene>
  );
};

// ---------------------------------------------------------------------------
// 9. Customers + jobs-to-be-done
// ---------------------------------------------------------------------------
const PERSONAS = [
  { i: "IF", name: "Interstate family", word: "interstate family", job: "A safe stay within budget", pain: "Unbranded stays feel risky" },
  { i: "GN", name: "Gulf NRI family", word: "Gulf NRI family", job: "Space near relatives in the monsoon", pain: "Few big, trusted homes" },
  { i: "IE", name: "International explorer", word: "international explorer", job: "Live like a local, safely", pain: "Hard to judge authenticity" },
  { i: "YE", name: "Young experience-seeker", word: "young experience-seeker", job: "Somewhere offbeat, worth posting", pain: "Discovery scattered on Reels" },
];
export const S09Customers: React.FC = () => {
  const beat = useBeat();
  const block = useBlock();
  const e = useEnter();
  const ats = PERSONAS.map((x, i) => beat(x.word, 60 + i * 120));
  const host = beat("the host", 560);
  return (
    <FrameworkScene framework="Customers + jobs-to-be-done" finding="Trust for guests. Simplicity for hosts." why="who hires The Veedu, and for what job?"
      soWhat="build trust for guests and simplicity for hosts." soWhatAt={block(1, 860)}>
      {PERSONAS.map((x, k) => (
        <div key={x.i} style={{ position: "absolute", left: k * 438, top: 0, width: 414, height: 292, background: color.surface, border: `${border}px solid ${color.mist}`,
          borderRadius: radius.card, overflow: "hidden", boxSizing: "border-box", ...e(ats[k]) }}>
          <div style={{ padding: "16px 22px", height: 192, boxSizing: "border-box" }}>
            <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
              <div style={{ width: 56, height: 56, borderRadius: 28, background: color.teal10, display: "grid", placeItems: "center", flexShrink: 0, ...text(type.table, { color: color.teal, fontWeight: 800 }) }}>{x.i}</div>
              <div style={text(type.table, { color: color.ink, fontWeight: 800 })}>{x.name}</div>
            </div>
            <div style={text(type.table, { color: color.ink, marginTop: 14 })}>
              <span style={{ color: color.mistText, fontWeight: 700 }}>Job: </span>{x.job}
            </div>
          </div>
          <div style={{ background: color.terra10, padding: "12px 22px", height: 96, boxSizing: "border-box", ...text(type.table, { color: color.ink }) }}>
            <span style={{ color: color.terraDeep, fontWeight: 800 }}>Pain: </span>{x.pain}
          </div>
        </div>
      ))}
      <div style={{ position: "absolute", left: 0, top: 304, width: 1728, height: 140, background: color.teal10, border: `${border}px solid ${color.teal}`, borderRadius: radius.card,
        boxSizing: "border-box", padding: "18px 28px", display: "flex", gap: 28, alignItems: "center", ...e(host) }}>
        <div style={{ width: 64, height: 64, borderRadius: 32, background: color.teal, display: "grid", placeItems: "center", flexShrink: 0, ...text(type.table, { color: color.cream, fontWeight: 800 }) }}>H</div>
        <div style={{ flex: 1 }}>
          <div style={text(type.h3, { color: color.teal })}>The host · 1–{f.homestayMaxRooms.value} rooms, owner on site</div>
          <div style={text(type.table, { color: color.ink, marginTop: 4 })}>
            <span style={{ color: color.mistText, fontWeight: 700 }}>Job: </span>fill rooms without losing {f.bookingFee.value}% or more ·{" "}
            <span style={{ color: color.terraDeep, fontWeight: 800 }}>Pain: </span>no online presence
          </div>
        </div>
        <SourceTag style={{ width: 260 }}>OTA fees approx. (partner guides)</SourceTag>
      </div>
    </FrameworkScene>
  );
};

// ---------------------------------------------------------------------------
// 10. Competitive landscape
// ---------------------------------------------------------------------------
const LAYERS = [
  { name: "Global travel sites", word: "Global travel", chips: ["Airbnb", "Booking.com"] },
  { name: "Indian travel sites", word: "Indian ones", chips: ["MakeMyTrip", "Goibibo", "OYO"] },
  { name: "Government directories", word: "government", chips: ["Kerala Tourism homestay list"] },
  { name: "Host associations", word: "host associations", chips: ["Local host groups"] },
  { name: "Tour packages", word: "tour packages", chips: ["Travel agents"] },
  { name: "Instagram + WhatsApp", word: "Instagram", chips: ["Reels", "DMs", "Forwards"], big: true },
];
export const S10Landscape: React.FC = () => {
  const beat = useBeat();
  const block = useBlock();
  const e = useEnter();
  const ats = LAYERS.map((x, i) => beat(x.word, 30 + i * 40));
  const frag = block(1, 330);
  return (
    <FrameworkScene framework="Competitive landscape" finding="The real rival is fragmentation" why="where do travellers find a homestay today?"
      soWhat="beat fragmentation, not one company." soWhatAt={frag + 45}>
      {LAYERS.map((x, i) => (
        <div key={x.name} style={{ position: "absolute", left: 0, top: i * 76, width: 1144, height: 66, display: "flex", alignItems: "center", gap: 16, boxSizing: "border-box",
          background: x.big ? color.teal10 : color.surface, border: `${border}px solid ${x.big ? color.teal : color.mist}`, borderRadius: 12, padding: "0 20px", ...e(ats[i]) }}>
          <span style={text(type.table, { color: x.big ? color.teal : color.ink, fontWeight: 800, width: 380 })}>{x.name}</span>
          {x.chips.map((c) => (
            <span key={c} style={text(type.table, { color: color.ink, border: `${border}px solid ${color.mist}`, borderRadius: 999, padding: "2px 16px", background: color.cream })}>{c}</span>
          ))}
          {x.big ? <span style={text(type.table, { color: color.teal, fontWeight: 800, marginLeft: "auto" })}>biggest</span> : null}
        </div>
      ))}
      <div style={{ position: "absolute", left: 1168, top: 0, width: 560 }}>
        <div style={text(type.h2, { color: color.terraDeep, ...e(frag) })}>Fragmentation</div>
        <Facts style={{ marginTop: 24 }} at={[frag + 10, frag + 20]} items={["No Kerala-only booking site at scale", "Travellers stitch it together themselves"]} />
        <SourceTag style={{ marginTop: 20, ...e(frag + 20) }}>Desk scan, Dec 2026 · names for comparison only</SourceTag>
      </div>
    </FrameworkScene>
  );
};

// ---------------------------------------------------------------------------
// 11. Competitor matrix (dense)
// ---------------------------------------------------------------------------
const COLS = [{ h: "Player", w: 330 }, { h: "Kerala inventory", w: 350 }, { h: "Trust mechanism", w: 380 }, { h: "Host cost", w: 270 }, { h: "Key gap", w: 398 }];
const ROWS: { word: string; cells: string[]; veedu?: boolean }[] = [
  { word: "Airbnb", cells: ["Airbnb", `~${(f.airbnbListings.value / 1000).toFixed(1)}K listings*`, "Reviews, host guarantee", `~${f.airbnbFee.value}%*`, "Many whole flats, no host"] },
  { word: "Booking.com", cells: ["Booking.com", `~${(f.bookingHomestaysLow.value / 1000).toFixed(1)}–${(f.bookingHomestaysHigh.value / 1000).toFixed(1)}K “homestays”*`, "Reviews, free cancellation", `~${f.bookingFee.value}%*`, "Hotels labelled homestays"] },
  { word: "MakeMyTrip", cells: ["MakeMyTrip / OYO", `~${f.oyoKochi.value} OYO homes, Kochi*`, "Standard amenities", `~${f.mmtFee.value}%* / rev-share`, "Lean to standard rooms"] },
  { word: "Kerala Tourism", cells: ["Kerala Tourism list", `~${fmtInt(f.classifiedHomestays.value)} classified*`, "Official grades", "Free", "You can't book"] },
  { word: "Instagram", cells: ["Insta + WhatsApp", "Thousands, informal", "DMs and Reels", "0%", "No protection"] },
  { word: "our own gap", cells: ["The Veedu", "Zero, to start", "Home visit, held payment", "10–15% (to test)", "Zero inventory"], veedu: true },
];
export const S11Matrix: React.FC = () => {
  const beat = useBeat();
  const e = useEnter();
  const ats = ROWS.map((r, i) => beat(r.word, 40 + i * 90));
  const so = beat("zero", 600) + 45;
  return (
    <FrameworkScene dense framework="Competitor matrix" finding="Every option has a gap" why="how do the options compare, side by side?"
      soWhat="close the trust gap, and fix our own: inventory." soWhatAt={so}>
      <div style={{ display: "flex", height: 48, alignItems: "center", borderBottom: `3px solid ${color.gold}`, ...e(10) }}>
        {COLS.map((c) => <div key={c.h} style={text(type.table, { width: c.w, color: color.teal, fontWeight: 800, paddingLeft: 14, boxSizing: "border-box" })}>{c.h}</div>)}
      </div>
      {ROWS.map((r, i) => (
        <div key={r.word} style={{ display: "flex", height: 64, alignItems: "center", background: r.veedu ? color.terra10 : i % 2 ? color.surface : "transparent",
          borderRadius: r.veedu ? 12 : 0, border: r.veedu ? `${border}px solid ${color.terracotta}` : "none", marginTop: r.veedu ? 8 : 0, ...e(ats[i]) }}>
          {r.cells.map((c, j) => (
            <div key={j} style={text(type.table, { width: COLS[j].w, paddingLeft: 14, boxSizing: "border-box", whiteSpace: "nowrap", overflow: "hidden",
              color: color.ink, fontWeight: j === 0 ? 800 : 500 })}>{j === 0 && r.veedu ? <Veedu size={28} /> : c}</div>
          ))}
        </div>
      ))}
      <SourceTag style={{ marginTop: 12, ...e(ats[0]) }}>* secondary research; fees approx. (Airbnb host-fee guides, Booking.com partner guides, OYO Kochi page) · Kerala Tourism homestay guidelines</SourceTag>
    </FrameworkScene>
  );
};

// ---------------------------------------------------------------------------
// 12. Feature benchmark (dense)
// ---------------------------------------------------------------------------
const PLAYERS = ["Airbnb", "Booking.com", "MakeMyTrip", "OYO", "Kerala Tourism", "Insta + WhatsApp", "The Veedu"];
const FEATS: { name: string; word: string; marks: ("Y" | "P" | "N")[] }[] = [
  { name: "Verified, owner-hosted homes", word: "verified owner-hosted", marks: ["N", "N", "N", "N", "Y", "P", "Y"] },
  { name: "Kerala curation", word: "Kerala curation", marks: ["N", "N", "N", "N", "Y", "P", "Y"] },
  { name: "Real online booking", word: "real online booking", marks: ["Y", "Y", "Y", "Y", "N", "P", "Y"] },
];
export const S12Features: React.FC = () => {
  const beat = useBeat();
  const block = useBlock();
  const e = useEnter();
  const cols = beat("most players", 30);
  const veedu = beat("Nobody combines", 150);
  const fats = FEATS.map((x, i) => beat(x.word, 180 + i * 30));
  const lw = 440;
  const cw = (1728 - lw) / PLAYERS.length;
  const tally = (ci: number) => FEATS.filter((x) => x.marks[ci] === "Y").length;
  return (
    <FrameworkScene dense framework="Feature benchmark" finding="Nobody combines all three" why="who offers what, feature by feature?"
      soWhat="combine all three: that's the opening." soWhatAt={block(1, 330)}>
      <div style={{ display: "flex", height: 80, alignItems: "flex-end", paddingBottom: 8, borderBottom: `3px solid ${color.gold}` }}>
        <div style={{ width: lw, ...e(cols) }}>
          <div style={{ display: "flex", gap: 12, alignItems: "center", ...text(type.table, { color: color.mistText }) }}>
            <Mark m="Y" size={28} />yes <Mark m="P" size={28} />partial <Mark m="N" size={28} />no
          </div>
        </div>
        {PLAYERS.map((pl, ci) => (
          <div key={pl} style={text(type.table, { width: cw, textAlign: "center", fontWeight: 800, lineHeight: 1.1, color: ci === 6 ? color.terraDeep : color.teal,
            ...e(ci === 6 ? veedu : cols + ci * motion.stagger) })}>{pl}</div>
        ))}
      </div>
      <div style={{ position: "absolute", left: lw + cw * 6, top: 0, width: cw, height: 80 + 3 * 96 + 80, border: `3px solid ${color.terracotta}`, borderRadius: 16, boxSizing: "border-box", ...e(veedu) }} />
      {FEATS.map((x, ri) => (
        <div key={x.name} style={{ display: "flex", height: 96, alignItems: "center", background: ri % 2 ? color.surface : "transparent" }}>
          <div style={text(type.table, { width: lw, color: color.ink, fontWeight: 700, paddingLeft: 12, ...e(fats[ri]) })}>{x.name}</div>
          {x.marks.map((m, ci) => (
            <div key={ci} style={{ width: cw, display: "flex", justifyContent: "center", ...e(ci === 6 ? veedu + ri * 4 : cols + ci * motion.stagger + ri * 2) }}><Mark m={m} /></div>
          ))}
        </div>
      ))}
      <div style={{ display: "flex", height: 80, alignItems: "center", borderTop: `2px solid ${color.mist}` }}>
        <div style={text(type.table, { width: lw, color: color.mistText, fontWeight: 700, paddingLeft: 12 })}>Boxes ticked</div>
        {PLAYERS.map((pl, ci) => (
          <div key={pl} style={text(type.h3, { width: cw, textAlign: "center", color: ci === 6 ? color.terraDeep : color.ink, ...e(ci === 6 ? veedu + 16 : cols + 20) })}>{tally(ci)} / 3</div>
        ))}
      </div>
      <SourceTag style={{ marginTop: 10, ...e(cols) }}>Author's assessment of public sites, Dec 2026 · The Veedu = planned</SourceTag>
    </FrameworkScene>
  );
};
