// Gate 1 low-fidelity spec: every scene as grey labelled boxes in the final layout zones (design brief Step 7).
// Coordinates are px at 1920 × 1080, built on the 12-column grid from tokens.ts.
import { col, zone, stopOf, STOPS } from "./tokens";

export type Box = { x: number; y: number; w: number; h: number; label: string; kind?: "box" | "text" | "band" | "veedu" | "route" | "note" | "dim" };
export type WireScene = { id: string; n: number; template: string; name: string; deep?: boolean; dense?: boolean; boxes: Box[] };

const C = zone.content;
const CH = C.bottom - C.top; // 460
const at = (start: number, span: number, y: number, h: number, label: string, kind?: Box["kind"]): Box => ({ ...col(start, span), y, h, label, kind });

const header = (n: number, framework: string, finding: string, why: string, mini = true): Box[] => {
  const s = stopOf(n);
  const chapter = s >= 1 && s <= 7 ? STOPS[s - 1].name.toUpperCase() : "";
  return [
    at(0, 8, 96, 34, `EYEBROW · STOP ${s} OF 7 · ${chapter} · ${framework}`, "text"),
    at(0, 8, 140, 80, `H1 FINDING: "${finding}"`, "text"),
    at(0, 8, 230, 40, `WHY THIS FRAMEWORK: ${why}`, "text"),
    ...(mini ? [{ x: 1920 - 96 - 480, y: 96, w: 480, h: 80, label: `MINI ROUTE · boat at stop ${s}`, kind: "route" as const }] : []),
  ];
};
const soWhat = (t: string): Box => ({ x: 96, y: zone.soWhat.top, w: 1728, h: 80, label: `SO-WHAT BAND: ${t}`, kind: "band" });
const facts = (label: string): Box => at(8, 4, C.top, CH, label);

export const WIREFRAMES: WireScene[] = [
  { id: "s01", n: 1, template: "T1 Title", name: "Hook", deep: true, boxes: [
    { x: 760, y: 150, w: 400, h: 110, label: "ROOF MARK + വീട്", kind: "veedu" },
    { x: 460, y: 300, w: 1000, h: 200, label: "DISPLAY COUNT-UP: 25.9M" },
    { x: 560, y: 520, w: 800, h: 60, label: "Kerala's record year (visits, 2025)", kind: "text" },
    { x: 760, y: 596, w: 400, h: 40, label: "SOURCE TAG", kind: "text" },
    { x: 96, y: 660, w: 1728, h: 200, label: "PALMS (faint), left and right · Hook variant A / B", kind: "note" },
  ] },
  { id: "s02", n: 2, template: "T1 Title", name: "Meet The Veedu", deep: true, boxes: [
    { x: 560, y: 150, w: 800, h: 160, label: "ROOF MARK + WORDMARK: The Veedu · വീട്", kind: "veedu" },
    { x: 460, y: 340, w: 1000, h: 80, label: 'H1: "Veedu means home"', kind: "text" },
    { x: 360, y: 450, w: 1200, h: 70, label: "ONE LINE: a homestay platform made only for Kerala", kind: "text" },
    { x: 330, y: 560, w: 400, h: 90, label: "CHIP: Verified" },
    { x: 760, y: 560, w: 400, h: 90, label: "CHIP: Owner-hosted" },
    { x: 1190, y: 560, w: 400, h: 90, label: "CHIP: Local experiences" },
  ] },
  { id: "s03", n: 3, template: "T2 Route", name: "The route", boxes: [
    at(0, 8, 96, 34, "EYEBROW · DEPARTURE · THE BACKWATER ROUTE", "text"),
    at(0, 8, 140, 80, 'H1: "We scan from the outside in"', "text"),
    at(0, 8, 230, 40, "ONE LINE: 7 stops, from big forces down to ourselves", "text"),
    { x: 96, y: C.top, w: 1728, h: CH, label: "FULL ROUTE MAP · 7 stops light up in sync with the VO · boat at Departure", kind: "route" },
  ] },
  { id: "s04", n: 4, template: "T3 Stat cards", name: "Market pulse", boxes: [
    ...header(4, "MARKET PULSE", "Kerala travel hit a record in 2025", "is demand big, growing, and where?"),
    at(0, 3, C.top, 250, "STATCARD 25.06M domestic visits + source"),
    at(3, 3, C.top, 250, "STATCARD 0.82M foreign visits + source"),
    at(6, 3, C.top, 250, "STATCARD ₹50,702 Cr receipts + source"),
    at(9, 3, C.top, 250, "STATCARD #1 Ernakulam for foreign visits"),
    at(0, 12, 574, 186, "MINI BAR · share of foreign visits: UK, USA, Oman, Germany, France + source"),
    soWhat("demand is big and growing; Ernakulam is the gateway"),
  ] },
  { id: "s05", n: 5, template: "T4 Diagram", name: "Seasonality", boxes: [
    ...header(5, "SEASONALITY", "Demand peaks Oct–Mar; the monsoon is quiet", "when do travellers come?"),
    at(0, 8, C.top, CH, "SEASONALITY STRIP · 12 months · label: indicative"),
    facts("KEY FACTS (≤ 4 bullets) · peak, shoulder, monsoon offers"),
    soWhat("plan supply and offers around the peaks"),
  ] },
  { id: "s06", n: 6, template: "T4 Diagram", name: "TAM / SAM / SOM", boxes: [
    ...header(6, "TAM / SAM / SOM", "Year one is small: ₹2.4 Cr in bookings", "how big is the prize, and where do we start?"),
    at(0, 8, C.top, CH, "FUNNEL · TAM ₹550–710 Cr → SAM ≈ ₹115 Cr → SOM ₹2.4 Cr (dashed = estimate)"),
    facts("FORMULAS (3) · each with est. chip + source"),
    soWhat("start narrow in Ernakulam; the state is the prize"),
  ] },
  { id: "s07", n: 7, template: "T5 Tile grid", name: "PESTEL + ETOP", boxes: [
    ...header(7, "PESTEL + ETOP", "Outside forces favour us, with two threats", "which outside forces help or hurt?"),
    ...["P · Political", "E · Economic", "S · Social", "T · Technological", "En · Environmental", "L · Legal"].map((t, i) =>
      at((i % 3) * 4, 4, C.top + Math.floor(i / 3) * 202, 190, `TILE ${t} · strongest point large · O▲/T▼ + ●●○`)),
    at(0, 12, 706, 54, "ETOP BAR · Opportunities ▇▇▇▇▇▇▇ | Threats ▇▇▇ (slides in after last tile)"),
    soWhat("opportunity-heavy; design around legal and climate"),
  ] },
  { id: "s08", n: 8, template: "T4 Diagram", name: "Porter's Five Forces", boxes: [
    ...header(8, "PORTER'S FIVE FORCES", "Easy to enter, hard to make money", "how hard is it to profit here?"),
    at(0, 8, C.top, CH, "PORTER PENTAGON · 5 forces with intensity meters (1–5)"),
    at(8, 4, C.top, 90, "VERDICT BADGE"),
    at(8, 4, C.top + 110, CH - 110, "KEY FACTS (≤ 4 bullets) + footnote: qualitative judgement"),
    soWhat("the moat is trust and local supply, not tech"),
  ] },
  { id: "s09", n: 9, template: "T5 Tile grid (4+1)", name: "Customers", boxes: [
    ...header(9, "CUSTOMERS + JOBS-TO-BE-DONE", "Two sides, two jobs: trust and fairness", "who hires The Veedu, and for what?"),
    ...["Foreign traveller", "Domestic family", "NRI visiting home", "Young couple"].map((p, i) =>
      at(i * 3, 3, C.top, 300, `PERSONA CARD · ${p} · initial circle, JTBD, pain strip`)),
    at(0, 12, 616, 144, "HOST PERSONA (+1) · wide card: JTBD + pain", "veedu"),
    soWhat("trust for guests; simplicity and a fair take for hosts"),
  ] },
  { id: "s10", n: 10, template: "T4 Diagram", name: "Competitive landscape", boxes: [
    ...header(10, "COMPETITIVE LANDSCAPE", "The real rival is fragmentation", "where do travellers find stays today?"),
    at(0, 8, C.top, CH, "LANDSCAPE LAYERS · 4 tiers: global OTAs / Indian OTAs / state + HATS / Instagram + WhatsApp"),
    facts("KEY FACTS (≤ 4 bullets) · plain-text chips, no logos"),
    soWhat("beat fragmentation, not one competitor"),
  ] },
  { id: "s11a", n: 11, template: "T6 Table (dense)", name: "Competitor matrix · beat 1", dense: true, boxes: [
    ...header(11, "COMPETITOR MATRIX", "Everyone has a trust gap", "how do the options compare?"),
    at(0, 3, C.top, 56, "PLAYER (+type eyebrow, ✓/✗ KL)", "text"),
    at(3, 2, C.top, 56, "KERALA INVENTORY", "text"),
    at(5, 3, C.top, 56, "TRUST MECHANISM", "text"),
    at(8, 2, C.top, 56, "HOST COST", "text"),
    at(10, 2, C.top, 56, "KEY GAP", "text"),
    ...["Airbnb", "Booking.com", "MMT / Goibibo", "OYO Home", "Kerala Tourism", "Kerala HATS", "Insta / WhatsApp"].map((p, i) =>
      at(0, 12, C.top + 64 + i * 62, 54, `ROW · ${p} · 5 cells, ≤ 6 words each`)),
    at(0, 12, C.top + 64 + 7 * 62, 54, "ROW · The Veedu ✓KL (terra10 highlight, revealed last)", "veedu"),
  ] },
  { id: "s11b", n: 11, template: "T6 Table (dense)", name: "Competitor matrix · beat 2", dense: true, boxes: [
    ...header(11, "COMPETITOR MATRIX", "Everyone has a trust gap", "how do the options compare?"),
    { x: 96, y: C.top, w: 1728, h: 564, label: "TABLE dimmed to 35%", kind: "dim" },
    soWhat("trust is the gap nobody closes"),
  ] },
  { id: "s12a", n: 12, template: "T6 Table (dense)", name: "Feature benchmark · beat 1", dense: true, boxes: [
    ...header(12, "FEATURE BENCHMARK", "No one verifies hosts in person", "who offers what, feature by feature?"),
    at(0, 3, C.top, 56, "PLAYER", "text"),
    at(3, 9, C.top, 56, "FEATURES ×6 · verified hosts, Kerala-only, experiences, held payment, local support, Malayalam", "text"),
    ...["Airbnb", "Booking.com", "MMT / Goibibo", "OYO Home", "Kerala Tourism", "Insta / WhatsApp"].map((p, i) =>
      at(0, 12, C.top + 64 + i * 66, 58, `ROW · ${p} · ✓ / ✗ / partial (shape + text, not colour alone)`)),
    at(0, 12, C.top + 64 + 6 * 66, 58, "ROW · The Veedu (terra10, revealed last)", "veedu"),
  ] },
  { id: "s12b", n: 12, template: "T6 Table (dense)", name: "Feature benchmark · beat 2", dense: true, boxes: [
    ...header(12, "FEATURE BENCHMARK", "No one verifies hosts in person", "who offers what, feature by feature?"),
    { x: 96, y: C.top, w: 1728, h: 564, label: "GRID dimmed to 35%", kind: "dim" },
    soWhat("verification and experiences are open ground"),
  ] },
  { id: "s13", n: 13, template: "T7 Chart", name: "Positioning map", boxes: [
    ...header(13, "POSITIONING MAP", "Nobody owns the Kerala-only, bookable corner", "where is the empty space customers value?"),
    at(0, 8, C.top, CH, "2×2 MAP · x: generic → Kerala-specialised · y: transactional → authentic · bubbles labelled directly"),
    at(8, 4, C.top, 280, "LEGEND · hollow = no booking · dashed = low trust · solid terracotta = The Veedu"),
    at(8, 4, C.top + 300, CH - 300, "FOOTNOTE: qualitative judgement, assessed Dec 2026"),
    soWhat("own the empty top-right corner"),
  ] },
  { id: "s14a", n: 14, template: "T7 Chart (dense)", name: "Strategy canvas · beat 1", dense: true, boxes: [
    ...header(14, "STRATEGY CANVAS + ERRC", "We compete on a different curve", "how do we stand out, not copy?"),
    { x: 96, y: C.top, w: 1728, h: 564, label: "STRATEGY CANVAS · 6–7 factors × 4 lines · direct labels · The Veedu 6px terracotta, drawn last" },
  ] },
  { id: "s14b", n: 14, template: "T7 → T5 (dense)", name: "ERRC grid · beat 2", dense: true, boxes: [
    ...header(14, "STRATEGY CANVAS + ERRC", "We compete on a different curve", "how do we stand out, not copy?"),
    ...["ELIMINATE", "REDUCE", "RAISE", "CREATE"].map((t, i) => at((i % 2) * 6, 6, C.top + Math.floor(i / 2) * 236, 224, `ERRC TILE · ${t} · ≤ 3 items`)),
    soWhat("trust, curation and experiences, not breadth"),
  ] },
  { id: "s15", n: 15, template: "T5 Tile grid 2×2", name: "SWOT", boxes: [
    ...header(15, "SWOT", "Local edge, but no inventory yet", "what do we bring, and what could stop us?"),
    ...["STRENGTHS", "WEAKNESSES", "OPPORTUNITIES", "THREATS (T ▼)"].map((t, i) => at((i % 2) * 6, 6, C.top + Math.floor(i / 2) * 236, 224, `${t} · ≤ 4 bullets`)),
    soWhat("lead with local trust; fix inventory first"),
  ] },
  { id: "s16", n: 16, template: "T5 Tile grid 2×2", name: "TOWS", boxes: [
    ...header(16, "TOWS", "Four moves turn position into advantage", "which moves come out of the SWOT?"),
    ...["SO · use strengths on opportunities", "WO · fix weaknesses via opportunities", "ST · use strengths against threats", "WT · avoid the worst case"].map((t, i) =>
      at((i % 2) * 6, 6, C.top + Math.floor(i / 2) * 236, 224, `${t} · 1 move each`)),
    soWhat("four concrete moves for year one"),
  ] },
  { id: "s17", n: 17, template: "T4 Diagram", name: "Beachhead", boxes: [
    ...header(17, "RIGHT TO WIN + BEACHHEAD", "Start in Ernakulam, Kerala's front door", "where do we start, and why can we win?"),
    at(0, 8, C.top, CH, "ERNAKULAM CLUSTER MAP · stylised coastline, channels, 6 pins + airport icon · 'positions approximate'"),
    at(8, 4, C.top, 70, "REPEAT CHIP · SAM ≈ ₹115 Cr est."),
    at(8, 4, C.top + 86, 120, "CHIPS · #1 for foreign visitors · 4.43M domestic"),
    at(8, 4, C.top + 222, CH - 222, "POSITIONING STATEMENT (Body)", "veedu"),
    soWhat("a dense cluster near the airport is our beachhead"),
  ] },
  { id: "s18", n: 18, template: "T4 Diagram", name: "KPI tree + Go/No-Go", boxes: [
    ...header(18, "KPI TREE + GO / NO-GO", "One number tells us if it works", "how will we know, and when do we stop?"),
    at(0, 8, C.top, CH, "KPI TREE · north star → 3 drivers → inputs"),
    at(8, 4, C.top, 210, "VERDICT BADGE · GO if… (thresholds)"),
    at(8, 4, C.top + 230, 230, "VERDICT BADGE · NO-GO if… (thresholds)"),
    soWhat("decide at month 6 with clear thresholds"),
  ] },
  { id: "s19", n: 19, template: "T5 Risk rows", name: "Key risks", boxes: [
    ...header(19, "KEY RISKS", "Supply is the biggest risk", "what could break this, and our answer?"),
    ...["Low host supply", "Trust incident", "Regulation / tax", "Big OTA copies us"].map((r, i) => [
      at(0, 4, C.top + i * 116, 104, `RISK · ${r}`),
      at(4, 8, C.top + i * 116, 104, "MITIGATION · one line"),
    ]).flat(),
    soWhat("every risk has an owner and an answer"),
  ] },
  { id: "s20", n: 20, template: "T1 Title", name: "Outro", deep: true, boxes: [
    { x: 660, y: 160, w: 600, h: 180, label: "ROOF MARK + WORDMARK: The Veedu · വീട്", kind: "veedu" },
    { x: 560, y: 370, w: 800, h: 80, label: 'TAGLINE: "Your home in Kerala."', kind: "text" },
    { x: 860, y: 470, w: 200, h: 8, label: "", kind: "text" },
    { x: 460, y: 500, w: 1000, h: 70, label: "CTA URL · sidharthdev21-sudo.github.io/the-veedu" },
    { x: 610, y: 590, w: 700, h: 50, label: "CREDIT · Product case study by Sid", kind: "text" },
    { x: 96, y: 660, w: 1728, h: 200, label: "PALMS (faint) · boat arrives", kind: "note" },
  ] },
  { id: "s21", n: 21, template: "T8 List", name: "Sources", boxes: [
    at(0, 8, 96, 34, "EYEBROW · ARRIVAL · SOURCES", "text"),
    at(0, 8, 140, 80, 'H1: "Where the numbers come from"', "text"),
    at(0, 6, C.top, 560, "SOURCES · column 1 · 28px"),
    at(6, 6, C.top, 560, "SOURCES · column 2 · 28px + caveats"),
    { x: 900, y: 880, w: 120, h: 100, label: "MARK", kind: "veedu" },
  ] },
];
