// Bundle once, render many check stills.
// Usage: npx tsx scripts/render-stills.ts "4:0.5" "7:0.2,0.9" ...   (scene:fractions)
import path from "path";
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import { buildTimeline } from "../src/timeline";
import { REEL_SCRIPT } from "../src/script";

const main = async () => {
  const id = process.env.COMP ?? "VeeduMarketScan";
  const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
  const browserExecutable = process.env.REMOTION_BROWSER_EXECUTABLE ?? null;
  const chromeMode = browserExecutable ? "chrome-for-testing" : "headless-shell";
  const inputProps = { showCaptions: true, hookVariant: process.env.HOOK ?? "A" };
  const composition = await selectComposition({ serveUrl, id, inputProps, browserExecutable, chromeMode });
  const t = (composition.props.timeline as ReturnType<typeof buildTimeline> | undefined) ?? (id === "VeeduMarketScanReel" ? buildTimeline({}, REEL_SCRIPT) : buildTimeline());
  let acc = 0;
  const starts = t.map((s) => { const a = acc; acc += s.durationInFrames; return a; });
  const jobs: { n: number; frame: number }[] = [];
  for (const arg of process.argv.slice(2)) {
    const [n, fr] = arg.split(":");
    for (const x of fr.split(",")) jobs.push({ n: +n, frame: starts[+n - 1] + Math.round(+x * t[+n - 1].durationInFrames) });
  }
  for (const j of jobs) {
    const output = `out/stills/${id === "VeeduMarketScanReel" ? "reel-" : id === "VeeduSolutionDesign" ? "p2-" : ""}s${String(j.n).padStart(2, "0")}-f${j.frame}.png`;
    await renderStill({ composition, serveUrl, frame: j.frame, output, scale: +(process.env.SCALE ?? 0.5), browserExecutable, chromeMode, inputProps });
    console.log(output);
  }
};
main();
