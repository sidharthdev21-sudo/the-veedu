// Design tokens: the single source for colour, type, layout and motion (design brief Step 6).
// Components use only these values. design/STYLE_GUIDE.md is generated from this file:
//   npx tsx scripts/style-guide.ts

// ---- 6.1 Colour ----
export const color = {
  cream: "#F7F1E3", // main background
  surface: "#FFFDF7", // cards, tables
  deep: "#0B3B39", // hook, intro and outro backgrounds
  ink: "#1E2A2A", // all body text
  teal: "#0E5E5A", // primary: titles, competitor marks, verdict badges
  teal10: "#E3EEEC", // teal tint panels
  green: "#2F7D4F", // opportunity fills and icons (not small text)
  greenDeep: "#276B44", // opportunity text
  green10: "#E6F0EA", // O ▲ tag background
  terracotta: "#C8643B", // The Veedu fills, bubbles, lines; threat fills (text only ≥ 40px)
  terraDeep: "#A4492A", // Veedu / threat text; So-what band label
  terra10: "#F6E4DB", // Veedu row highlight, So-what band background
  gold: "#C9A227", // Kasavu dividers; decorative on cream; text only on deep / ink
  goldDeep: "#8A6D12", // "est." chip text and border
  mist: "#9AA9A6", // gridlines, rules, inactive route stops (lines only)
  mistText: "#5B6B68", // secondary text, source tags
} as const;
export type ColorToken = keyof typeof color;

/** Gate 1 wireframe greys (low-fidelity stills only, deliberately colourless). */
export const wireframeGrey = {
  bg: "#EDEDEA", deepBg: "#3B3D3C", box: "#D3D4D0", boxDeep: "#5A5D5B", line: "#8E918D", text: "#3A3C3B", textDeep: "#E4E5E2",
  guide: "#C2C4BF", guideDeep: "#6B6E6C",
} as const;

// Text / background pairs the design relies on, with the minimum ratio each must meet.
// scripts/style-guide.ts computes the real ratios and fails if any pair falls short.
export const contrastPairs: { fg: ColorToken; bg: ColorToken; min: number; use: string }[] = [
  { fg: "ink", bg: "cream", min: 7, use: "Body text" },
  { fg: "ink", bg: "surface", min: 7, use: "Card and table text" },
  { fg: "teal", bg: "cream", min: 4.5, use: "Titles, labels" },
  { fg: "teal", bg: "teal10", min: 4.5, use: "Teal panel text" },
  { fg: "greenDeep", bg: "cream", min: 4.5, use: "Opportunity text" },
  { fg: "greenDeep", bg: "green10", min: 4.5, use: "O ▲ tag" },
  { fg: "terraDeep", bg: "cream", min: 4.5, use: "Veedu / threat text" },
  { fg: "terraDeep", bg: "terra10", min: 4.5, use: "T ▼ tag, So-what label" },
  { fg: "ink", bg: "terra10", min: 7, use: "So-what text, Veedu row" },
  { fg: "terracotta", bg: "cream", min: 3, use: "The Veedu wordmark (≥ 40px only)" },
  { fg: "goldDeep", bg: "cream", min: 3, use: '"est." chip (24px 600, large-text rule)' },
  { fg: "mistText", bg: "cream", min: 4.5, use: "Source tags, secondary text" },
  { fg: "mistText", bg: "surface", min: 4.5, use: "Source tags on cards" },
  { fg: "cream", bg: "deep", min: 7, use: "Hook / outro text" },
  { fg: "gold", bg: "deep", min: 4.5, use: "Gold text on deep" },
  { fg: "cream", bg: "teal", min: 4.5, use: "Verdict badge" },
  { fg: "cream", bg: "ink", min: 7, use: "Captions" },
  { fg: "gold", bg: "ink", min: 4.5, use: "Key numbers in captions" },
];

// ---- 6.2 Typography (px at 1080p) ----
export const font = {
  serif: "Fraunces",
  sans: "Manrope",
  malayalam: "Manjari",
} as const;

export type TypeStyle = { family: keyof typeof font; weight: number; size: number; lineHeight: number; tracking?: string; upper?: boolean; tabular?: boolean };
export const type = {
  display: { family: "sans", weight: 800, size: 160, lineHeight: 1.0, tabular: true },
  h1: { family: "serif", weight: 600, size: 72, lineHeight: 1.1 },
  h2: { family: "serif", weight: 600, size: 56, lineHeight: 1.15 },
  h3: { family: "sans", weight: 700, size: 40, lineHeight: 1.2 },
  body: { family: "sans", weight: 500, size: 36, lineHeight: 1.35 },
  table: { family: "sans", weight: 500, size: 28, lineHeight: 1.3 },
  eyebrow: { family: "sans", weight: 700, size: 28, lineHeight: 1.2, tracking: "0.08em", upper: true },
  meta: { family: "sans", weight: 500, size: 24, lineHeight: 1.2 }, // source tags and "est." chips only
  caption: { family: "sans", weight: 600, size: 40, lineHeight: 1.25 },
} as const satisfies Record<string, TypeStyle>;
export const MIN_TEXT = 28; // nothing smaller, except meta (24) for source tags and "est." chips

// ---- 6.3 Layout grid and zones (1920 × 1080) ----
export const frame = { w: 1920, h: 1080, fps: 30 } as const;
export const grid = { margin: 96, gutter: 24, columns: 12, col: 122 } as const;
/** x and width of a column span: col(start 0–11, span 1–12) */
export const col = (start: number, span: number) => ({
  x: grid.margin + start * (grid.col + grid.gutter),
  w: span * grid.col + (span - 1) * grid.gutter,
});
export const space = [8, 16, 24, 32, 48, 64, 96] as const;
export const radius = { chip: 12, card: 20, pill: 999, caption: 16 } as const;
export const border = 2;
export const shadow = "0 8px 24px rgba(30,42,42,.08)";

export const zone = {
  header: { top: 96, bottom: 276 },
  content: { top: 300, bottom: 760 },
  contentDense: { top: 300, bottom: 864 }, // scenes 11, 12, 14
  soWhat: { top: 784, bottom: 864 },
  caption: { top: 888, bottom: 984 },
  wave: { top: 1000, bottom: 1060 },
  miniRoute: { w: 480, h: 80 },
} as const;
export const DENSE_SCENES = [11, 12, 14];

// ---- 6.7 Motion (frames at 30 fps) ----
export const motion = {
  ease: [0.22, 1, 0.36, 1] as const,
  enter: { frames: 18, rise: 24 },
  stagger: 5,
  countUp: 36,
  emphasis: 12,
  exit: 10,
  crossfade: 15,
  waterWipe: 24,
  boatGlide: 30,
  holdEnd: 30,
  dimTo: 0.35, // dense scenes: content dims before the So-what beat
} as const;

// ---- 6.8 Captions ----
export const captionStyle = { maxLines: 2, maxCharsPerLine: 42, minFrames: 36, pillOpacity: 0.88, padY: 8, padX: 24, lineHeight: 1.15 /* two lines + padding = 108px, inside 882–990 */ } as const;

// ---- Step 3: the Backwater Route ----
export const STOPS = [
  { n: 1, name: "Size the prize", scenes: [4, 5, 6] },
  { n: 2, name: "Big forces", scenes: [7] },
  { n: 3, name: "The industry", scenes: [8] },
  { n: 4, name: "The customers", scenes: [9] },
  { n: 5, name: "The competitors", scenes: [10, 11, 12, 13, 14] },
  { n: 6, name: "Ourselves", scenes: [15, 16] },
  { n: 7, name: "The way forward", scenes: [17, 18, 19] },
] as const;
/** Part 2 (designing the solution): its own 5-stop route. */
export const STOPS_P2 = [
  { n: 1, name: "Findings → problems", scenes: [3] },
  { n: 2, name: "Journeys", scenes: [4, 5, 6] },
  { n: 3, name: "Features", scenes: [7] },
  { n: 4, name: "Prioritise", scenes: [8, 9] },
  { n: 5, name: "Design", scenes: [10, 11, 12, 13, 14] },
] as const;
export type Stop = { n: number; name: string; scenes: readonly number[] };
/** Stop for a scene on any route: 0 = Departure, stops.length + 1 = Arrival. */
export const stopOnRoute = (stops: readonly Stop[], scene: number) => {
  const s = stops.find((x) => x.scenes.includes(scene));
  return s ? s.n : scene < stops[0].scenes[0] ? 0 : stops.length + 1;
};
/** Route stop for a scene: 0 = Departure (scenes 1–3), 8 = Arrival (20–21). */
export const stopOf = (scene: number) => {
  const s = STOPS.find((x) => (x.scenes as readonly number[]).includes(scene));
  return s ? s.n : scene < 4 ? 0 : 8;
};
