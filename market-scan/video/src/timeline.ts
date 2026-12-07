// Scene timing. Edit minSec / vo in script.ts; durations follow automatically.
// Rule (brief §5): duration = VO words ÷ 2.5 words/s + 1.5 s, never below the scene minimum.
// When public/voiceover/scene-NN.mp3 exists, the audio length replaces the word estimate,
// still never below the scene minimum (see VeeduMarketScan.tsx calculateMetadata).
import { FPS } from "./theme";
import { SCRIPT, SceneScript, wordCount } from "./script";

export const WORDS_PER_SEC = 2.5;
export const VO_LEAD_IN = 12; // frames before the VO starts in each scene
export const TAIL_STILL = 30; // ~1 s of stillness at the end of each scene

export type SceneTiming = { key: string; n: number; durationInFrames: number; voFrames: number; audioSec?: number };

export const sceneFramesFromWords = (vo: string, minSec: number) =>
  Math.ceil(Math.max(minSec, wordCount(vo) / WORDS_PER_SEC + 1.5) * FPS);

// audio: optional map of scene number → audio duration in seconds
export const buildTimeline = (audio: Record<number, number> = {}, script: SceneScript[] = SCRIPT): SceneTiming[] =>
  script.map((s) => {
    const a = audio[s.n];
    if (a) {
      const voFrames = Math.ceil(a * FPS);
      const durationInFrames = Math.max(Math.ceil(s.minSec * FPS), VO_LEAD_IN + voFrames + TAIL_STILL + 15);
      return { key: s.key, n: s.n, durationInFrames, voFrames, audioSec: a };
    }
    const durationInFrames = sceneFramesFromWords(s.vo, s.minSec);
    const natural = Math.ceil((wordCount(s.vo) / WORDS_PER_SEC) * FPS);
    return { key: s.key, n: s.n, durationInFrames, voFrames: Math.min(natural, Math.max(0, durationInFrames - VO_LEAD_IN - TAIL_STILL)) };
  });

export const totalFrames = (t: SceneTiming[]) => t.reduce((a, s) => a + s.durationInFrames, 0);
