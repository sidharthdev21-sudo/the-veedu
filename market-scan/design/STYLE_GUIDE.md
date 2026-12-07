# Style guide: The Veedu market-scan video

Generated from `video/src/design/tokens.ts` by `npx tsx scripts/style-guide.ts`. Edit the tokens, not this file.

## Colour

| Token | Hex | Contrast on cream |
|---|---|---|
| `cream` | `#F7F1E3` | — |
| `surface` | `#FFFDF7` | 1.11 |
| `deep` | `#0B3B39` | 10.98 |
| `ink` | `#1E2A2A` | 13.13 |
| `teal` | `#0E5E5A` | 6.74 |
| `teal10` | `#E3EEEC` | 1.05 |
| `green` | `#2F7D4F` | 4.47 |
| `greenDeep` | `#276B44` | 5.70 |
| `green10` | `#E6F0EA` | 1.03 |
| `terracotta` | `#C8643B` | 3.49 |
| `terraDeep` | `#A4492A` | 5.23 |
| `terra10` | `#F6E4DB` | 1.09 |
| `gold` | `#C9A227` | 2.15 |
| `goldDeep` | `#8A6D12` | 4.36 |
| `mist` | `#9AA9A6` | 2.17 |
| `mistText` | `#5B6B68` | 4.98 |

### Text pairs (WCAG 2.x)

| Text | On | Ratio | Needs | Use | Result |
|---|---|---|---|---|---|
| `ink` | `cream` | 13.13 | 7 | Body text | ✓ |
| `ink` | `surface` | 14.54 | 7 | Card and table text | ✓ |
| `teal` | `cream` | 6.74 | 4.5 | Titles, labels | ✓ |
| `teal` | `teal10` | 6.40 | 4.5 | Teal panel text | ✓ |
| `greenDeep` | `cream` | 5.70 | 4.5 | Opportunity text | ✓ |
| `greenDeep` | `green10` | 5.50 | 4.5 | O ▲ tag | ✓ |
| `terraDeep` | `cream` | 5.23 | 4.5 | Veedu / threat text | ✓ |
| `terraDeep` | `terra10` | 4.78 | 4.5 | T ▼ tag, So-what label | ✓ |
| `ink` | `terra10` | 12.00 | 7 | So-what text, Veedu row | ✓ |
| `terracotta` | `cream` | 3.49 | 3 | The Veedu wordmark (≥ 40px only) | ✓ |
| `goldDeep` | `cream` | 4.36 | 3 | "est." chip (24px 600, large-text rule) | ✓ |
| `mistText` | `cream` | 4.98 | 4.5 | Source tags, secondary text | ✓ |
| `mistText` | `surface` | 5.51 | 4.5 | Source tags on cards | ✓ |
| `cream` | `deep` | 10.98 | 7 | Hook / outro text | ✓ |
| `gold` | `deep` | 5.11 | 4.5 | Gold text on deep | ✓ |
| `cream` | `teal` | 6.74 | 4.5 | Verdict badge | ✓ |
| `cream` | `ink` | 13.13 | 7 | Captions | ✓ |
| `gold` | `ink` | 6.11 | 4.5 | Key numbers in captions | ✓ |

Rules: never use colour alone (O ▲ / T ▼, dashed outline + "est.", The Veedu always named). Terracotta is only for The Veedu and labelled threat tags. Competitors use teal or mist, never brand colours.

## Typography (px at 1080p)

| Style | Font | Weight | Size / line height | Notes |
|---|---|---|---|---|
| display | Manrope | 800 | 160 / 1 | tabular numbers |
| h1 | Fraunces | 600 | 72 / 1.1 |  |
| h2 | Fraunces | 600 | 56 / 1.15 |  |
| h3 | Manrope | 700 | 40 / 1.2 |  |
| body | Manrope | 500 | 36 / 1.35 |  |
| table | Manrope | 500 | 28 / 1.3 |  |
| eyebrow | Manrope | 700 | 28 / 1.2 | uppercase, tracking 0.08em |
| meta | Manrope | 500 | 24 / 1.2 | source tags and est. chips only |
| caption | Manrope | 600 | 40 / 1.25 |  |

Minimum text size: 28px (meta 24px only for source tags and "est." chips). Malayalam: Manjari 700. Numbers: visits in millions (25.9M); money in ₹ crore / lakh (₹50,702 Cr, ₹36 L), `en-IN` grouping.

## Layout (1920 × 1080)

- 12 columns, 96px margins, 24px gutters, column 122px.
- Spacing: 8 · 16 · 24 · 32 · 48 · 64 · 96. Radius: chip 12, card 20, caption 16. Borders 2px.
- Zones: header y 96–276 · content y 300–760 · So-what y 784–864 · captions y 888–984 · wave y 1000–1060.
- Dense scenes (11, 12, 14): content may run to y 864; the So-what band comes in its own beat after the content dims to 35%.
- Mini route: 480×80, top right of the header.

## Motion (30 fps)

| Motion | Spec |
|---|---|
| Enter | fade + 24px rise, 18 frames, bezier(0.22, 1, 0.36, 1) |
| Stagger | 5 frames |
| Count-up | 36 frames, ease-out |
| Emphasis | terracotta underline, 12 frames |
| Exit | fade, 10 frames |
| Within a chapter | 15-frame crossfade |
| Chapter change | water wipe 24 frames; boat glides 30 frames |
| Hold | ≥ 30 still frames at scene end |
| Never | bounce, overshoot, shake, flashes |

## Captions

Manrope 600 40px, cream on ink pill at 88%, radius 16, padding 12/24. Max 2 lines × ~42 characters, each ≥ 36 frames. Key numbers in gold.

## Backwater Route

| Stop | Chapter | Scenes |
|---|---|---|
| 1 | Size the prize | 4, 5, 6 |
| 2 | Big forces | 7 |
| 3 | The industry | 8 |
| 4 | The customers | 9 |
| 5 | The competitors | 10, 11, 12, 13, 14 |
| 6 | Ourselves | 15, 16 |
| 7 | The way forward | 17, 18, 19 |

Scenes 1–3 = Departure; 20–21 = Arrival. Done stops: filled teal. Current: terracotta with a soft pulse. Upcoming: mist outline.
