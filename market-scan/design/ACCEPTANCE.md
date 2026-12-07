# Gate 3 acceptance tests

Checked against the final render `video/out/veedu-market-scan.mp4` (Hook A, synthetic placeholder voice).

| Test | Result | How it was checked |
|---|---|---|
| Every colour in the code comes from `tokens.ts` | ✓ Pass | No hex value appears in `video/src` outside `src/design/tokens.ts`. The legacy palette (`theme.ts`, used by the reel) and the wireframe greys both read from tokens. |
| Text/background pairs meet the 6.1 contrast ratios | ✓ Pass | `npx tsx scripts/style-guide.ts` reports 0 failures (see `design/STYLE_GUIDE.md`). |
| Every framework scene (4–19) has an eyebrow with stop number, an H1 finding, a mini route at the correct stop, and a So-what band | ✓ Pass | All 16 scenes render through `FrameworkScene`, which draws all four elements. The stop comes from `stopOf(scene)`. |
| Nothing relies on colour alone | ✓ Pass | Threats and opportunities carry O ▲ / T ▼ labels. Impact uses ●●○ plus a word. Feature marks use ✓ / ◐ / ✗ shapes with a legend. Estimates use a dashed border and an "est." chip. Map bubbles are solid, hollow or dashed. Canvas lines differ in weight and dash. Go/Pivot cards carry ✓ / ✗ and solid or dashed borders. |
| No text under the minimum sizes | ✓ Pass | Text is 28px or larger everywhere. The 24px meta size is used only for source tags, "est." chips and the matching "indicative" chip. |
| Nothing overlaps the caption zone | ✓ Pass | Content ends at 760, or 864 in the dense scenes 11, 12 and 14. The So-what band sits at 784–864. Two-line captions sit at 882–990. Checked on stills of every scene. |
| Nothing outside the margins | ✓ Pass | Everything sits on the 96px margin grid. Checked on stills. |
| Chapter changes use the water wipe, and the boat moves | ✓ Pass | At each change of stop, a teal band with wavy edges sweeps left to right, carrying a boat and the new chapter's name. The mini-route boat glides from the previous stop at the start of each new stop. The boat in Scene 3 sails stop to stop as each stop is named. The boat in Scene 20 sails across the wave. |
| No bounce or flashes | ✓ Pass | All motion uses the ease-out curve from `tokens.ts`. Nothing overshoots, shakes or flashes. Only one wipe plays per chapter change. |
| Captions match the voiceover word for word, without markup, and never cover content | ✓ Pass | A script compares every scene's joined caption cues with the markup-free `voiceover/script.md`: 0 mismatches. Cues are at most 2 lines (84 characters) and at least 36 frames long. |
| `chapters.txt` matches the render | ✓ Pass | Written by `npm run docs` from the same timeline (with audio) that the render uses. |
| The final video has a voiceover | ✓ Pass | The MP4 has an AAC audio track: one synthetic voiceover file per scene, Scenes 1–20. |

## Known limits

- The voice is a **synthetic placeholder** (Piper TTS). When Sid records `scene-01.mp3` … `scene-20.mp3`, the scenes retime themselves. Re-render after recording.
- The reel (`VeeduMarketScanReel`) still uses the older layout and script. It is a Could-have and was not redesigned.
- The usability test was not run before this gate. The results table in `design/usability-test.md` is still empty.
