// Voiceover helpers. The marked-up script (voiceover/script.md → vo.generated.ts) drives
// captions, the SRT, the synthetic TTS and the scene beats (things appear as they are named).
//   **bold** = stress · " / " = short pause · " // " = long pause
import { VO_MARKED } from "./vo.generated";
import { VO_TIMING } from "./data/vo-timing.generated";
import { captionStyle } from "./design/tokens";

export type HookVariant = "A" | "B";
export const voKey = (n: number, hook: HookVariant = "A") => (n === 1 && hook === "B" ? "1B" : String(n));
export const marked = (n: number, hook: HookVariant = "A") => VO_MARKED[voKey(n, hook)] ?? "";

/** Spoken words without markup: what captions and the SRT show. */
export const plain = (s: string) =>
  s.replace(/\*\*(.+?)\*\*/g, "$1").replace(/\*(.+?)\*/g, "$1").replace(/\*+/g, "").replace(/\s+\/\/?\s+/g, " ").replace(/\s+/g, " ").trim();

/** Long-pause blocks (" // "), each a list of short-pause phrases (" / "), still marked. */
export const blocksOf = (s: string) => (s.trim() ? s.split(/\s+\/\/\s+/).map((b) => b.split(/\s+\/\s+/)) : []);

/** Text sent to the TTS voice for one block: pauses become commas where needed, names respelled. */
export const ttsText = (phrases: string[]) => {
  let t = phrases.map(plain).reduce((acc, p) => (!acc ? p : /[,.;:?!]$/.test(acc) ? `${acc} ${p}` : `${acc}, ${p}`), "");
  const subs: [RegExp, string][] = [
    [/₹([\d,.]+) to ([\d,.]+) crore/g, "$1 to $2 crore rupees"],
    [/₹([\d,.]+) (crore|lakh)/g, "$1 $2 rupees"],
    [/₹([\d,.]+)/g, "$1 rupees"],
    [/\b2025\b/g, "twenty twenty-five"],
    [/\b2019\b/g, "twenty nineteen"],
    [/Booking\.com/g, "Booking dot com"],
    [/MakeMyTrip/g, "Make My Trip"],
    [/\bOYO\b/g, "Oh Yo"],
    [/\bUPI\b/g, "U P I"],
    [/\bGCC\b/g, "G C C"],
    [/\bNRI\b/g, "N R I"],
    [/\bERRC\b/g, "E R R C"],
    [/\bPESTEL\b/g, "Pestle"],
    [/\bTOWS\b/g, "Tows"],
    [/Veedu/g, "Veedoo"],
    [/Ernakulam/g, "Ernaakulam"],
    [/COVID/g, "covid"],
  ];
  for (const [a, b] of subs) t = t.replace(a, b);
  return t;
};

// ---------- caption chunks ----------
const MAX = captionStyle.maxLines * captionStyle.maxCharsPerLine; // 84

/** Merge phrases into caption chunks of ≤ 84 characters, breaking at pauses and sentence ends. */
export const chunkBlock = (phrases: string[]): string[] => {
  const out: string[] = [];
  let cur = "";
  for (const raw of phrases) {
    const p = plain(raw);
    const next = cur ? `${cur} ${p}` : p;
    if (cur && (next.length > MAX || (/[.?!]$/.test(cur) && cur.length >= 30))) {
      out.push(cur);
      cur = p;
    } else cur = next;
  }
  if (cur) out.push(cur);
  // a phrase that is itself too long splits at the word nearest its middle
  return out.flatMap((c) => {
    if (c.length <= MAX) return [c];
    const words = c.split(" ");
    let best = 1;
    for (let i = 1; i < words.length; i++)
      if (Math.abs(words.slice(0, i).join(" ").length - c.length / 2) < Math.abs(words.slice(0, best).join(" ").length - c.length / 2)) best = i;
    return [words.slice(0, best).join(" "), words.slice(best).join(" ")];
  });
};

export type VoCue = { text: string; start: number; end: number }; // seconds from the start of the audio

/** Block windows in seconds. From the TTS timing file when present (scaled to the real audio), else estimated. */
const blockWindows = (key: string, blocks: string[][], audioSec?: number): [number, number][] => {
  const t = VO_TIMING[key];
  if (t && t.blocks.length === blocks.length) {
    const k = audioSec ? audioSec / t.dur : 1;
    return t.blocks.map(([a, b]) => [a * k, b * k]);
  }
  const GAP = 0.7;
  const chars = blocks.map((b) => plain(b.join(" ")).length);
  const total = audioSec ?? chars.reduce((a, c) => a + c, 0) / 15 + GAP * (blocks.length - 1);
  const speak = total - GAP * (blocks.length - 1);
  const sum = chars.reduce((a, c) => a + c, 0) || 1;
  let acc = 0;
  return chars.map((c) => {
    const w: [number, number] = [acc, acc + (c / sum) * speak];
    acc = w[1] + GAP;
    return w;
  });
};

/** Caption cues for one scene, in seconds from the start of its audio. */
export const voCues = (key: string, audioSec?: number): VoCue[] => {
  const blocks = blocksOf(VO_MARKED[key] ?? "");
  const wins = blockWindows(key, blocks, audioSec);
  const out: VoCue[] = [];
  blocks.forEach((b, bi) => {
    const chunks = chunkBlock(b);
    const [a, z] = wins[bi];
    const sum = chunks.reduce((s, c) => s + c.length + 6, 0);
    let acc = a;
    chunks.forEach((c) => {
      const d = ((c.length + 6) / sum) * (z - a);
      out.push({ text: c, start: acc, end: acc + d });
      acc += d;
    });
  });
  return out;
};

/** Estimated spoken length in seconds (used before audio exists). */
export const estimateSec = (key: string) => {
  const t = VO_TIMING[key];
  if (t) return t.dur;
  const blocks = blocksOf(VO_MARKED[key] ?? "");
  return blocks.length ? plain(VO_MARKED[key]).length / 15 + 0.7 * (blocks.length - 1) : 0;
};

/** Second at which `needle` is spoken (first match after `from` s), estimated within its caption chunk. */
export const spokenAt = (cues: VoCue[], needle: string, from = 0): number | null => {
  const n = needle.toLowerCase();
  for (const c of cues) {
    if (c.end <= from) continue;
    const i = c.text.toLowerCase().indexOf(n);
    if (i >= 0) return c.start + (i / Math.max(1, c.text.length)) * (c.end - c.start);
  }
  return null;
};

/** Start (s) of each long-pause block. */
export const blockStarts = (key: string, audioSec?: number) => blockWindows(key, blocksOf(VO_MARKED[key] ?? ""), audioSec).map((w) => w[0]);

// ---------- whole-video cues in frames ----------
import type { SceneTiming } from "./timeline";
export type Cue = { text: string; startFrame: number; endFrame: number };
const FPS = 30;
const LEAD = 12; // = VO_LEAD_IN

/** Scene-relative caption cues in frames: at least 36 frames each, held until the next one (or 0.5 s after a block). */
export const sceneCuesFrames = (t: SceneTiming): Cue[] => {
  const cues = voCues(t.voKey, t.audioSec ?? t.voFrames / FPS);
  return cues.map((c, i) => {
    const startFrame = LEAD + Math.round(c.start * FPS);
    const next = cues[i + 1] ? LEAD + Math.round(cues[i + 1].start * FPS) : t.durationInFrames - 20;
    const end = LEAD + Math.round(c.end * FPS) + 15;
    const endFrame = Math.min(next, Math.max(end, startFrame + captionStyle.minFrames));
    return { text: c.text, startFrame, endFrame };
  });
};

export const allVoCues = (timeline: SceneTiming[]): Cue[] => {
  let off = 0;
  const out: Cue[] = [];
  for (const t of timeline) {
    for (const c of sceneCuesFrames(t)) out.push({ text: c.text, startFrame: c.startFrame + off, endFrame: c.endFrame + off });
    off += t.durationInFrames;
  }
  return out;
};
