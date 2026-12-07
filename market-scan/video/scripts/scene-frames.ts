// Prints each scene's start frame and duration (no voiceover audio).
// Usage: npx tsx scripts/scene-frames.ts            → table
//        npx tsx scripts/scene-frames.ts 7 0.3 0.9  → absolute frames at fractions of scene 7
import { buildTimeline } from "../src/timeline";
import { SCRIPT } from "../src/script";
const t = buildTimeline();
let acc = 0;
const starts = t.map((s) => { const a = acc; acc += s.durationInFrames; return a; });
const [n, ...fr] = process.argv.slice(2).map(Number);
if (n) {
  console.log(fr.map((x) => starts[n - 1] + Math.round(x * t[n - 1].durationInFrames)).join(" "));
} else {
  t.forEach((s, i) => console.log(`${String(s.n).padStart(2)}  ${SCRIPT[i].title.padEnd(28)} start ${String(starts[i]).padStart(5)}  dur ${s.durationInFrames}`));
  console.log(`total ${acc} frames = ${(acc / 30).toFixed(1)} s`);
}
