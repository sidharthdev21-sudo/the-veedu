// Scene timing. The voiceover sets the runtime (design brief): each scene lasts
// lead-in + its audio + a still tail, never below the scene minimum in script.ts.
// Without audio files the spoken length is estimated from the TTS timing or the text.
import { FPS } from "./theme";
import { SCRIPT, SceneScript, wordCount } from "./script";
import { estimateSec } from "./vo";

export const VO_LEAD_IN = 12; // frames before the VO starts in each scene
export const TAIL_STILL = 30; // ~1 s of stillness at the end of each scene

export type SceneTiming = { key: string; n: number; durationInFrames: number; voFrames: number; audioSec?: number; voKey: string };

// audio: optional map of scene number → audio duration in seconds
export const buildTimeline = (audio: Record<number, number> = {}, script: SceneScript[] = SCRIPT): SceneTiming[] =>
  script.map((s) => {
    const key = s.voKey ?? String(s.n);
    const a = audio[s.n];
    // the reel has no marked-up script: estimate at 2.5 words/s
    const sec = a ?? (s.voKey ? estimateSec(key) : wordCount(s.vo) / 2.5);
    const voFrames = Math.ceil(sec * FPS);
    const tail = TAIL_STILL + 15 + Math.round((s.tailSec ?? 0) * FPS);
    const durationInFrames = Math.max(Math.ceil(s.minSec * FPS), voFrames ? VO_LEAD_IN + voFrames + tail : 0);
    return { key: s.key, n: s.n, durationInFrames, voFrames, audioSec: a, voKey: key };
  });

export const totalFrames = (t: SceneTiming[]) => t.reduce((a, s) => a + s.durationInFrames, 0);
