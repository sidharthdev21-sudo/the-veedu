// Caption cues built from the VO script: sentence by sentence, long sentences split
// into one-line chunks, timed by word count across each scene's VO window.
import { SCRIPT, SceneScript, wordCount } from "./script";
import { SceneTiming, VO_LEAD_IN } from "./timeline";

export type Cue = { text: string; startFrame: number; endFrame: number };

const MAX_CHARS = 64;

export const chunkSentence = (sentence: string): string[] => {
  if (sentence.length <= MAX_CHARS) return [sentence];
  const words = sentence.split(/\s+/);
  const chunks: string[] = [];
  let cur: string[] = [];
  for (const w of words) {
    const next = [...cur, w].join(" ");
    if (next.length > MAX_CHARS && cur.length) {
      chunks.push(cur.join(" "));
      cur = [w];
    } else {
      cur.push(w);
      // prefer to break after punctuation once a chunk is reasonably long
      if (/[,:;]$/.test(w) && next.length > MAX_CHARS * 0.45) {
        chunks.push(cur.join(" "));
        cur = [];
      }
    }
  }
  if (cur.length) chunks.push(cur.join(" "));
  // merge a tiny trailing chunk into the previous one if it fits
  if (chunks.length > 1 && wordCount(chunks[chunks.length - 1]) <= 2) {
    const merged = chunks[chunks.length - 2] + " " + chunks[chunks.length - 1];
    if (merged.length <= MAX_CHARS + 8) chunks.splice(chunks.length - 2, 2, merged);
  }
  return chunks;
};

export const splitSentences = (vo: string) => vo.split(/(?<=[.?!])\s+/).filter(Boolean);

/** Cues for one scene, in frames relative to the scene start. */
export const sceneCues = (vo: string, voFrames: number): Cue[] => {
  const chunks = splitSentences(vo).flatMap(chunkSentence);
  const total = chunks.reduce((a, c) => a + wordCount(c), 0);
  if (!total) return [];
  let acc = 0;
  return chunks.map((text) => {
    const startFrame = VO_LEAD_IN + Math.round((acc / total) * voFrames);
    acc += wordCount(text);
    const endFrame = VO_LEAD_IN + Math.round((acc / total) * voFrames);
    return { text, startFrame, endFrame };
  });
};

/** All cues in absolute frames across the full timeline. */
export const allCues = (timeline: SceneTiming[], script: SceneScript[] = SCRIPT): Cue[] => {
  let offset = 0;
  const out: Cue[] = [];
  timeline.forEach((t, i) => {
    sceneCues(script[i].vo, t.voFrames).forEach((c) =>
      out.push({ text: c.text, startFrame: c.startFrame + offset, endFrame: c.endFrame + offset }),
    );
    offset += t.durationInFrames;
  });
  return out;
};
