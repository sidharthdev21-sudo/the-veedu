import { HookVariant, marked, plain, voKey } from "./vo";

// Voiceover script: one entry per scene. This drives scene timing (when no audio
// exists), the burned-in captions, voiceover/script.md and the .srt export.
// Numbers spoken here must match src/data/market.ts.

export type Ring = "Macro" | "Industry" | "Market" | "Customer" | "Competitors" | "Internal" | "So what";

export type SceneScript = {
  n: number;
  key: string;
  title: string;
  minSec: number; // minimum duration from the brief
  ring?: Ring;
  tailSec?: number; // extra silence after the voiceover
  voKey?: string; // key into VO_MARKED (src/vo.generated.ts)
  vo: string;
};

// Scene list. The spoken words come from voiceover/script.md (via src/vo.generated.ts).
const SCENE_META: Omit<SceneScript, "vo">[] = [
  { n: 1, key: "hook", title: "Hook", minSec: 8 },
  { n: 2, key: "meet", title: "Meet The Veedu", minSec: 10 },
  { n: 3, key: "route", title: "The route", minSec: 10 },
  { n: 4, key: "pulse", title: "Market pulse", minSec: 14 },
  { n: 5, key: "season", title: "Seasonality", minSec: 12 },
  { n: 6, key: "sizing", title: "TAM / SAM / SOM", minSec: 20 },
  { n: 7, key: "pestel", title: "PESTEL + ETOP", minSec: 24 },
  { n: 8, key: "porter", title: "Porter's Five Forces", minSec: 18 },
  { n: 9, key: "customers", title: "Customers", minSec: 18 },
  { n: 10, key: "landscape", title: "Competitive landscape", minSec: 12 },
  { n: 11, key: "matrix", title: "Competitor matrix", minSec: 20 },
  { n: 12, key: "features", title: "Feature benchmark", minSec: 14 },
  { n: 13, key: "positioning", title: "Positioning map", minSec: 16 },
  { n: 14, key: "canvas", title: "Strategy canvas + ERRC", minSec: 22 },
  { n: 15, key: "swot", title: "SWOT", minSec: 14 },
  { n: 16, key: "tows", title: "TOWS", minSec: 14 },
  { n: 17, key: "beachhead", title: "Beachhead", minSec: 14 },
  { n: 18, key: "kpi", title: "KPI tree + Go / No-Go", minSec: 16 },
  { n: 19, key: "risks", title: "Key risks", minSec: 14 },
  { n: 20, key: "outro", title: "Outro", minSec: 9, tailSec: 2 },
  { n: 21, key: "sources", title: "Sources", minSec: 8 },
];

export const scriptFor = (hook: HookVariant = "A"): SceneScript[] =>
  SCENE_META.map((m) => ({ ...m, voKey: voKey(m.n, hook), vo: plain(marked(m.n, hook)) }));
export const SCRIPT: SceneScript[] = scriptFor("A");

export const wordCount = (s: string) => (s.trim() ? s.trim().split(/\s+/).length : 0);

// ---------------------------------------------------------------------------
// Reel cut (9:16, 60–90 s). Same numbers, shorter lines.
// ---------------------------------------------------------------------------
export const REEL_SCRIPT: SceneScript[] = [
  { n: 1, key: "r-hook", title: "Hook", minSec: 8,
    vo: "Twenty-five point nine million visits to Kerala last year. A record. Yet verified homestays are hard to find." },
  { n: 2, key: "r-pulse", title: "Market pulse", minSec: 12, ring: "Market",
    vo: "Demand is growing: twenty-five million domestic visits, and eight hundred thousand from abroad. Ernakulam, home to Kochi, is the gateway." },
  { n: 3, key: "r-sizing", title: "TAM / SAM / SOM", minSec: 14, ring: "Market",
    vo: "Kerala homestays are a five hundred and fifty to seven hundred crore market. Year one is small: two point four crore in bookings. So we win one cluster first." },
  { n: 4, key: "r-map", title: "Positioning map", minSec: 12, ring: "Competitors",
    vo: "Map the players, and one corner is empty: Kerala-only, authentic and bookable." },
  { n: 5, key: "r-canvas", title: "Strategy canvas", minSec: 12, ring: "Competitors",
    vo: "The Veedu gives up breadth to win on trust, Kerala curation, local experiences and real help for hosts." },
  { n: 6, key: "r-beach", title: "Beachhead", minSec: 11, ring: "So what",
    vo: "We start in Ernakulam: Kochi, Fort Kochi, Cherai and the islands. Every home is checked in person." },
  { n: 7, key: "r-cta", title: "CTA", minSec: 6, vo: "The Veedu. Your home in Kerala." },
];
