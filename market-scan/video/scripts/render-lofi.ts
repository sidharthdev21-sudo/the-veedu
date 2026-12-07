// Gate 1: render every wireframe to design/lofi/<id>.png, the component sheet to design/components.png,
// and a contact sheet to design/lofi-contact-sheet.png (composed in Remotion; the bundled ffmpeg has no tile filter).
// Run from video/: npx tsx scripts/render-lofi.ts
import path from "path";
import fs from "fs";
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import { WIREFRAMES } from "../src/design/wireframes";

const main = async () => {
  const design = path.resolve(__dirname, "..", "..", "design");
  const lofi = path.join(design, "lofi");
  fs.mkdirSync(lofi, { recursive: true });
  const serveUrl = await bundle({ entryPoint: path.resolve(__dirname, "..", "src/index.ts") });
  const browserExecutable = process.env.REMOTION_BROWSER_EXECUTABLE ?? null;
  const chromeMode = browserExecutable ? "chrome-for-testing" : "headless-shell";

  const sheet = await selectComposition({ serveUrl, id: "DesignComponents", browserExecutable, chromeMode });
  await renderStill({ composition: sheet, serveUrl, output: path.join(design, "components.png"), browserExecutable, chromeMode });

  for (const w of WIREFRAMES) {
    const inputProps = { id: w.id };
    const composition = await selectComposition({ serveUrl, id: "DesignWireframe", inputProps, browserExecutable, chromeMode });
    await renderStill({ composition, serveUrl, inputProps, output: path.join(lofi, `${w.id}.png`), browserExecutable, chromeMode });
    console.log(w.id);
  }

  // Contact sheet, composed in Remotion (the bundled ffmpeg has no tile filter)
  const cs = await selectComposition({ serveUrl, id: "DesignLofiSheet", browserExecutable, chromeMode });
  await renderStill({ composition: cs, serveUrl, output: path.join(design, "lofi-contact-sheet.png"), browserExecutable, chromeMode });
  console.log("contact sheet written");
};
main();
