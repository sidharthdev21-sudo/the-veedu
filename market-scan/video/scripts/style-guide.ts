// Generates design/STYLE_GUIDE.md from src/design/tokens.ts and checks WCAG contrast.
// Run: npx tsx scripts/style-guide.ts   (exits with code 1 if any pair misses its minimum)
import fs from "fs";
import path from "path";
import { color, contrastPairs, type, grid, zone, space, radius, motion, captionStyle, STOPS, MIN_TEXT, DENSE_SCENES } from "../src/design/tokens";

const lum = (hex: string) => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
export const contrast = (a: string, b: string) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

let md = `# Style guide: The Veedu market-scan video\n\nGenerated from \`video/src/design/tokens.ts\` by \`npx tsx scripts/style-guide.ts\`. Edit the tokens, not this file.\n\n`;

md += `## Colour\n\n| Token | Hex | Contrast on cream |\n|---|---|---|\n`;
for (const [k, v] of Object.entries(color)) md += `| \`${k}\` | \`${v}\` | ${k === "cream" ? "—" : contrast(v, color.cream).toFixed(2)} |\n`;

md += `\n### Text pairs (WCAG 2.x)\n\n| Text | On | Ratio | Needs | Use | Result |\n|---|---|---|---|---|---|\n`;
let fails = 0;
for (const p of contrastPairs) {
  const r = contrast(color[p.fg], color[p.bg]);
  const ok = r >= p.min;
  if (!ok) fails++;
  md += `| \`${p.fg}\` | \`${p.bg}\` | ${r.toFixed(2)} | ${p.min} | ${p.use} | ${ok ? "✓" : "✗"} |\n`;
}
md += `\nRules: never use colour alone (O ▲ / T ▼, dashed outline + "est.", The Veedu always named). Terracotta is only for The Veedu and labelled threat tags. Competitors use teal or mist, never brand colours.\n`;

md += `\n## Typography (px at 1080p)\n\n| Style | Font | Weight | Size / line height | Notes |\n|---|---|---|---|---|\n`;
for (const [k, s] of Object.entries(type)) {
  const t = s as { family: string; weight: number; size: number; lineHeight: number; tracking?: string; upper?: boolean; tabular?: boolean };
  const notes = [t.upper ? "uppercase" : "", t.tracking ? `tracking ${t.tracking}` : "", t.tabular ? "tabular numbers" : "", k === "meta" ? "source tags and est. chips only" : ""].filter(Boolean).join(", ");
  md += `| ${k} | ${t.family === "serif" ? "Fraunces" : "Manrope"} | ${t.weight} | ${t.size} / ${t.lineHeight} | ${notes} |\n`;
}
md += `\nMinimum text size: ${MIN_TEXT}px (meta 24px only for source tags and "est." chips). Malayalam: Manjari 700. Numbers: visits in millions (25.9M); money in ₹ crore / lakh (₹50,702 Cr, ₹36 L), \`en-IN\` grouping.\n`;

md += `\n## Layout (1920 × 1080)\n\n- ${grid.columns} columns, ${grid.margin}px margins, ${grid.gutter}px gutters, column ${grid.col}px.\n- Spacing: ${space.join(" · ")}. Radius: chip ${radius.chip}, card ${radius.card}, caption ${radius.caption}. Borders 2px.\n`;
md += `- Zones: header y ${zone.header.top}–${zone.header.bottom} · content y ${zone.content.top}–${zone.content.bottom} · So-what y ${zone.soWhat.top}–${zone.soWhat.bottom} · captions y ${zone.caption.top}–${zone.caption.bottom} · wave y ${zone.wave.top}–${zone.wave.bottom}.\n`;
md += `- Dense scenes (${DENSE_SCENES.join(", ")}): content may run to y ${zone.contentDense.bottom}; the So-what band comes in its own beat after the content dims to ${motion.dimTo * 100}%.\n`;
md += `- Mini route: ${zone.miniRoute.w}×${zone.miniRoute.h}, top right of the header.\n`;

md += `\n## Motion (30 fps)\n\n| Motion | Spec |\n|---|---|\n| Enter | fade + ${motion.enter.rise}px rise, ${motion.enter.frames} frames, bezier(${motion.ease.join(", ")}) |\n| Stagger | ${motion.stagger} frames |\n| Count-up | ${motion.countUp} frames, ease-out |\n| Emphasis | terracotta underline, ${motion.emphasis} frames |\n| Exit | fade, ${motion.exit} frames |\n| Within a chapter | ${motion.crossfade}-frame crossfade |\n| Chapter change | water wipe ${motion.waterWipe} frames; boat glides ${motion.boatGlide} frames |\n| Hold | ≥ ${motion.holdEnd} still frames at scene end |\n| Never | bounce, overshoot, shake, flashes |\n`;

md += `\n## Captions\n\nManrope 600 40px, cream on ink pill at ${captionStyle.pillOpacity * 100}%, radius 16, padding ${captionStyle.padY}/${captionStyle.padX}. Max ${captionStyle.maxLines} lines × ~${captionStyle.maxCharsPerLine} characters, each ≥ ${captionStyle.minFrames} frames. Key numbers in gold.\n`;

md += `\n## Backwater Route\n\n| Stop | Chapter | Scenes |\n|---|---|---|\n`;
for (const s of STOPS) md += `| ${s.n} | ${s.name} | ${s.scenes.join(", ")} |\n`;
md += `\nScenes 1–3 = Departure; 20–21 = Arrival. Done stops: filled teal. Current: terracotta with a soft pulse. Upcoming: mist outline.\n`;

const out = path.resolve(__dirname, "..", "..", "design", "STYLE_GUIDE.md");
fs.writeFileSync(out, md);
console.log(`wrote ${out}; contrast failures: ${fails}`);
if (fails) process.exit(1);
