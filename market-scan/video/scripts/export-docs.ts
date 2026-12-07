// Writes out/veedu-market-scan.srt, ../voiceover/script.md and ../SOURCES.md from the same
// script/timeline the video uses. Run: npx tsx scripts/export-docs.ts
import fs from "fs";
import path from "path";
import { SCRIPT, SCRIPT_P2, wordCount } from "../src/script";
import { buildTimeline, totalFrames } from "../src/timeline";
import { allVoCues as allCues } from "../src/vo";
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

// voiceover/script.md is the hand-written source now (read by scripts/sync-vo.ts); it is not overwritten here.
const total = totalFrames(timeline) / FPS;
const words = SCRIPT.reduce((a, s) => a + wordCount(s.vo), 0);

// ---- YouTube chapters (match the render) ----
const CHAPTERS: [number, string][] = [
  [1, "Intro"], [4, "Stop 1: Size the prize"], [7, "Stop 2: Big forces (PESTEL)"], [8, "Stop 3: The industry (Porter's Five Forces)"],
  [9, "Stop 4: The customers"], [10, "Stop 5: The competitors"], [15, "Stop 6: Ourselves (SWOT & TOWS)"], [17, "Stop 7: The way forward"], [21, "Sources"],
];
const startOf = (n: number) => timeline.filter((t) => t.n < n).reduce((a, t) => a + t.durationInFrames, 0) / FPS;
const mmss = (sec: number) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, "0")}`;
fs.writeFileSync(path.join(root, "out/chapters.txt"), CHAPTERS.map(([n, t]) => `${mmss(startOf(n))} ${t}`).join("\n") + "\n");

// ---- Part 2: SRT + chapters ----
const audio2: Record<number, number> = {};
for (const s of SCRIPT_P2) {
  const f = path.join(root, "public", "voiceover", "part2", `scene-${String(s.n).padStart(2, "0")}.mp3`);
  if (fs.existsSync(f)) audio2[s.n] = await new Input({ formats: ALL_FORMATS, source: new FilePathSource(f) }).computeDuration();
}
const tl2 = buildTimeline(audio2, SCRIPT_P2);
fs.writeFileSync(path.join(root, "out/veedu-solution-design.srt"), allCues(tl2).map((c, i) => `${i + 1}\n${ts(c.startFrame)} --> ${ts(c.endFrame)}\n${c.text}\n`).join("\n"));
const CH2: [number, string][] = [[1, "Intro"], [3, "Stop 1: Findings into problems"], [4, "Stop 2: Users and journeys"], [7, "Stop 3: Features"],
  [8, "Stop 4: Prioritise"], [10, "Stop 5: Design the first screens"], [15, "Measure and learn"], [17, "Credits"]];
const start2 = (n: number) => tl2.filter((t) => t.n < n).reduce((a, t) => a + t.durationInFrames, 0) / FPS;
fs.writeFileSync(path.join(root, "out/chapters-part2.txt"), CH2.map(([n, t]) => `${mmss(start2(n))} ${t}`).join("\n") + "\n");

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
src += `\n## Audio\n\n- Placeholder voiceover (main video): synthetic speech from the Piper TTS voice "en_GB southern_english_female (low)", trained on the OpenSLR 83 corpus (CC BY-SA 4.0, http://www.openslr.org/83/). Made with \`video/scripts/make-voiceover.sh\`. Script: \`voiceover/script.md\`. Replace it with Sid's recording.\n`;
fs.writeFileSync(path.join(top, "SOURCES.md"), src);

console.log(`srt cues: ${allCues(timeline).length}, words: ${words}, runtime: ${total.toFixed(1)} s`);
console.log(`voiceover files used: ${Object.keys(audio).length}`);
};

main();
