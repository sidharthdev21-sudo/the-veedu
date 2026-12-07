# The Veedu: Kerala Homestay Market Scan (explainer video)

A ~6½-minute, data-driven explainer built with [Remotion](https://www.remotion.dev) (React → MP4). It walks through a full outside-in environment scan for **The Veedu**, a homestay platform made only for Kerala: market pulse, seasonality, TAM/SAM/SOM, PESTEL with ETOP scoring, Porter's Five Forces, customers and jobs-to-be-done, the competitive landscape, matrix, feature grid, positioning map, strategy canvas + ERRC, SWOT → TOWS, beachhead, KPI tree with Go/No-Go, and risks.

It works muted: captions are burned in, and every number carries a source tag.

## What's here

| Path | What it is |
|---|---|
| `video/` | The Remotion project (all code) |
| `video/out/veedu-market-scan.mp4` | Full video, 1920×1080, 30 fps |
| `video/out/veedu-market-scan-reel.mp4` | 9:16 reel cut, 1080×1920 |
| `video/out/thumbnail.png` | Thumbnail (positioning map + title) |
| `video/out/veedu-market-scan.srt` | Captions file |
| `storyboard.md` | Scene-by-scene plan: duration, on-screen text, VO, visual |
| `voiceover/script.md` | Final voiceover script with markup: the source for narration, captions and the SRT |
| `voiceover/CHANGES.md` | Lines changed after fact-checking (read before recording) |
| `SOURCES.md` | Every source, with links and caveats (generated) |

## Preview it

You need Node.js (LTS).

```bash
cd video
```

```bash
npm install
```

```bash
npm run dev
```

Remotion Studio opens in your browser. Pick **VeeduMarketScan** (full video), **VeeduMarketScanReel** (reel) or **VeeduThumbnail**. Toggle `showCaptions` in the props panel to preview without captions.

## Where to edit

| To change… | Edit |
|---|---|
| Any number (visits, fees, occupancy, model inputs) | `video/src/data/market.ts`. TAM/SAM/SOM are recomputed from these inputs automatically. Each entry has `source`, `asOf` and `status` (`verified` / `secondary` / `estimate`). |
| Voiceover / caption text | `voiceover/script.md`, then `npm run vo:sync` (main video); `video/src/script.ts` (reel) |
| Scene minimum lengths | `video/src/script.ts` |
| Timing rules | `video/src/timeline.ts` (duration = words ÷ 2.5 + 1.5 s, never below the scene minimum) |
| Colours, fonts, sizes, safe area | `video/src/theme.ts` |
| A scene's layout or wording | `video/src/scenes/sNN-NN.tsx` (reel: `video/src/reel/Reel.tsx`) |
| Tagline, CTA URL, credit line | top of `video/src/scenes/s17-21.tsx` |

After editing the script or sources, regenerate the docs and captions file:

```bash
npm run docs
```

## Add your voiceover

The main video ships with a **synthetic placeholder voiceover** in `video/public/voiceover/` (Piper TTS, a CC BY-SA 4.0 British voice; credited in `SOURCES.md`). To regenerate it after editing `voiceover/script.md`, run `npm run vo:tts` from `video/` (needs Python 3, ffmpeg and internet access to GitHub). To use your own voice, replace those files:

1. Record one file per scene, named `scene-01.mp3` … `scene-20.mp3` (Scene 21 has no voice; Hook B is `scene-01b.mp3`; reel: `reel-01.mp3` … `reel-07.mp3`). Read from `voiceover/script.md`.
2. Put them in `video/public/voiceover/`.
3. Reopen Studio or render. Each scene's length now follows its audio (via `calculateMetadata`), and the captions stretch to match.

Optional background music: put a file you have the rights to at `video/public/music.mp3`. It plays at ~0.12 volume and ducks under the voiceover.

Note: the captions are timed from the script's word counts. With your recorded audio they follow each scene's length but won't match word-for-word, so keep your reading close to the script, or re-time the `.srt` with a transcription tool.

## Render

```bash
npm run render
```

```bash
npm run render:reel
```

```bash
npm run render:thumb
```

Other handy commands: `npm run frames` prints each scene's start frame; `npm run stills -- "7:0.3,0.9"` renders check stills of scene 7 at 30% and 90%.

If you render on a locked-down machine that can't download Remotion's browser, point it at an installed Chrome: `REMOTION_BROWSER_EXECUTABLE=/path/to/chrome npm run render`.

## Data notes

- Market sizing uses **27% occupancy and ₹5,860/night** (AirROI's Kerala average, 12 months to Oct 2026) instead of the 37% / ₹6,272 in the original research doc. That gives a TAM of ≈ ₹550–710 Cr instead of ₹800–1,000 Cr.
- Figures tagged "secondary research" are unconfirmed. Estimates show an "est." chip and their formula on screen.
- Competitors appear as plain-text names only. Feature-grid cells, positions and canvas scores are the author's qualitative assessment (Dec 2026).
