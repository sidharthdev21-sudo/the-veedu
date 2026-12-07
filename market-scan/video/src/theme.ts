import { loadFont as loadFraunces } from "@remotion/google-fonts/Fraunces";
import { loadFont as loadManrope } from "@remotion/google-fonts/Manrope";
import { loadFont as loadManjari } from "@remotion/google-fonts/Manjari";

// ---- Palette: use nothing else ----
export const C = {
  teal: "#0E5E5A", // Backwater Teal (primary)
  green: "#2F7D4F", // Monsoon Green (opportunity)
  terracotta: "#C8643B", // Laterite Terracotta (The Veedu, always)
  gold: "#C9A227", // Kasavu Gold (dividers, highlights)
  cream: "#F7F1E3", // Coconut Cream (background)
  ink: "#1E2A2A", // Ink (text)
  mist: "#9AA9A6", // Mist (secondary text, gridlines)
} as const;

export const threat = "rgba(200,100,59,0.7)"; // Terracotta @ 70%
export const alpha = (hex: string, a: number) => {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
};

// ---- Type ----
export const serif = loadFraunces("normal", {
  weights: ["400", "600", "700"],
  subsets: ["latin"],
}).fontFamily;
export const sans = loadManrope("normal", {
  weights: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
}).fontFamily;
export const malayalam = loadManjari("normal", {
  weights: ["400", "700"],
  subsets: ["malayalam", "latin"],
}).fontFamily;

// Minimum sizes at 1080p (brief §4)
export const T = {
  body: 34,
  small: 28, // table cells, source tags, footnotes: never below 28
  h2: 44,
  heading: 64,
  hero: 150,
} as const;

// ---- Layout (16:9 1920×1080) ----
export const W = 1920;
export const H = 1080;
export const SAFE = 96;
export const L = {
  contentTop: 262,
  contentBottom: 772,
  soWhatTop: 786,
  captionBottom: H - SAFE, // 984
} as const;
export const CONTENT_W = W - SAFE * 2; // 1728
export const CONTENT_H = L.contentBottom - L.contentTop; // 510

export const FPS = 30;
