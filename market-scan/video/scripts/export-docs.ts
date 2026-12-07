// Writes out/veedu-market-scan.srt, ../voiceover/script.md and ../SOURCES.md from the same
// script/timeline the video uses. Run: npx tsx scripts/export-docs.ts
import fs from "fs";
import path from "path";
import { SCRIPT, wordCount } from "../src/script";
import { buildTimeline, totalFrames } from "../src/timeline";
import { allCues } from "../src/captions";
import { SOURCES } from "../src/scenes/s17-21";
import { FPS } from "../src/theme";
import { ALL_FORMATS, FilePathSource, Input } from "mediabunny";

const root = path.resolve(__dirname, "..");
const top = path.resolve(root, "..");
// Voiceover files in public/voiceover/ set scene lengths, exactly as in the video.
const voDurations = async () => {
  const audio: Record<number, number> = {};
  for (const s of SCRIPT) {
    const f = path.join(root, "public", "voiceover", `scene-${String(s.n).padStart(2, "0")}.mp3`);
    if (fs.existsSync(f)) audio[s.n] = await new Input({ formats: ALL_FORMATS, source: new FilePathSource(f) }).computeDuration();
  }
  return audio;
};

const main = async () => {
const audio = await voDurations();
const timeline = buildTimeline(audio);

// ---- SRT ----
const ts = (frame: number) => {
  const ms = Math.round((frame / FPS) * 1000);
  const h = Math.floor(ms / 3600000), m = Math.floor((ms % 3600000) / 60000), s = Math.floor((ms % 60000) / 1000), r = ms % 1000;
  const p = (n: number, w = 2) => String(n).padStart(w, "0");
  return `${p(h)}:${p(m)}:${p(s)},${p(r, 3)}`;
};
const srt = allCues(timeline).map((c, i) => `${i + 1}\n${ts(c.startFrame)} --> ${ts(c.endFrame)}\n${c.text}\n`).join("\n");
fs.mkdirSync(path.join(root, "out"), { recursive: true });
fs.writeFileSync(path.join(root, "out/veedu-market-scan.srt"), srt);

// ---- Voiceover script ----
const total = totalFrames(timeline) / FPS;
const words = SCRIPT.reduce((a, s) => a + wordCount(s.vo), 0);
let md = `# The Veedu: Kerala Homestay Market Scan · Voiceover script\n\n`;
md += `Plain spoken English, ~150 words/min. ${words} words in total; runtime ${Math.floor(total / 60)}:${String(Math.round(total % 60)).padStart(2, "0")} without recorded audio.\n\n`;
md += `**Recording tips:** record one file per scene as \`video/public/voiceover/scene-NN.mp3\` (e.g. \`scene-01.mp3\`). `;
md += `Scene lengths then follow your audio automatically. No need to pad with silence: the video adds a short lead-in before each file and ~1.5 s of stillness after it. Reel files: reel-01.mp3 … reel-07.mp3.\n\n`;
md += `Edit the text in \`video/src/script.ts\` (this file is generated from it by \`npx tsx scripts/export-docs.ts\`).\n\n`;
SCRIPT.forEach((s, i) => {
  md += `## Scene ${s.n}: ${s.title}\n\n`;
  md += `Target: ${(timeline[i].durationInFrames / FPS).toFixed(1)} s · ${wordCount(s.vo)} words\n\n`;
  md += s.vo ? `> ${s.vo}\n\n` : `> (no voiceover)\n\n`;
});
fs.mkdirSync(path.join(top, "voiceover"), { recursive: true });
fs.writeFileSync(path.join(top, "voiceover/script.md"), md);

// ---- Sources ----
let src = `# Sources\n\nShown on screen in Scene 21. Status of every number is in \`video/src/data/market.ts\`.\n\n`;
src += SOURCES.map((s, i) => `${i + 1}. ${s}`).join("\n") + "\n\n";
src += `## Links\n\n`;
src += [
  "- Kerala Tourism Statistics 2025 (PDF): https://www.keralatourism.org/tourismstatistics/tourists_statistics_202520260507114657.pdf",
  "- Homestay classification guidelines: https://www.keralatourism.org/cls/homestays/guidelines.php",
  "- Responsible Tourism Mission: https://keralatourism.org/responsible-tourism/objectives/3",
  "- Onmanorama, Feb 2026: https://www.onmanorama.com/news/kerala/2026/02/16/kerala-tourism-2025-record-tourists.html",
  "- Onmanorama, Dec 2025 (homestay totals): https://www.onmanorama.com/travel/travel-news/2025/12/13/kerala-gets-more-homestays-tourism.html",
  "- AirROI Kerala: https://airroi.com/airbnb-data/india/kerala",
  "- Airbnb host-only fee (Hostfully): https://www.hostfully.com/blog/airbnb-host-fees/",
  "- Booking.com fees (SiteMinder): https://www.siteminder.com/r/booking-com-fees/",
  "- Booking.com Kerala homestays: https://sp.booking.com/homestay/region/in/kerala.html",
  "- OYO Home Kochi: https://www.oyorooms.com/homestays-in-kochi/",
  "- StayVista Kochi: https://www.stayvista.com/kerala/villas-in-kochi",
  "- SaffronStays Wayanad: https://saffronstays.com/villas/villas-in-Wayanad",
].join("\n");
src += `\n\n## Notes\n\n- Gulf News figures (receipts, GCC visitors) were given in the brief as verified; not re-fetched in this pass.\n`;
src += `- AirROI, Onmanorama (Dec 2025) and Kerala HATS figures came from search-result summaries; the pages could not be opened from the build environment.\n`;
src += `- "Secondary research" = a ChatGPT-compiled market overview (Dec 2026); its unconfirmed figures are tagged on screen.\n`;
src += `\n## Audio\n\n- Placeholder voiceover (main video): synthetic speech from the Piper TTS voice "en_GB southern_english_female (low)", trained on the OpenSLR 83 corpus (CC BY-SA 4.0, http://www.openslr.org/83/). Made with \`video/scripts/make-voiceover.sh\`. Replace it with your own recording.\n`;
fs.writeFileSync(path.join(top, "SOURCES.md"), src);

console.log(`srt cues: ${allCues(timeline).length}, words: ${words}, runtime: ${total.toFixed(1)} s`);
console.log(`voiceover files used: ${Object.keys(audio).length}`);
};

main();
