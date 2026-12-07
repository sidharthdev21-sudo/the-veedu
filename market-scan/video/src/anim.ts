import { Easing, interpolate } from "remotion";

// Calm motion: ease-out curves, no bounce.
export const EASE = Easing.bezier(0.16, 1, 0.3, 1);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** 0→1 progress between start and start+dur (frames), eased. */
export const prog = (frame: number, start: number, dur = 18) =>
  interpolate(frame, [start, start + dur], [0, 1], { ...clamp, easing: EASE });

/** Opacity + small upward drift for reveals. */
export const reveal = (frame: number, start: number, dur = 18, dist = 24) => {
  const p = prog(frame, start, dur);
  return { opacity: p, translate: `0px ${(1 - p) * dist}px` };
};

/** Linear count-up value. */
export const countUp = (frame: number, start: number, dur: number, to: number) =>
  interpolate(frame, [start, start + dur], [0, to], { ...clamp, easing: Easing.out(Easing.cubic) });

export const STAGGER = 5; // frames between list items
