# Design process: The Veedu market-scan video

Steps 1–4 of the Module 2 process, copied as written from `veedu-video-design-prompt.md`. Steps 5–9 are implemented in the code, `design/STYLE_GUIDE.md` and `design/usability-test.md`.

---

## Step 1 · Empathize: who watches, and in what situation

**Persona 1: Priya, hiring manager** (primary)
- 34, Group PM at a Bengaluru travel-tech company. Watches on her phone between meetings, in the LinkedIn feed, **sound off**.
- Goal: in 2 minutes, decide whether this candidate thinks like a PM.
- Pain: case-study videos that are all slides and no insight; numbers with no source.
- Fear (hidden): being impressed by polish, then finding the analysis is shallow.
- Dream: "Show me structured thinking, real data and a clear decision."
- Design implication: a hook in 3 seconds, captions always on, sources visible, one clear "so what" per scene.

**Persona 2: Arjun, PM peer / BITSoM classmate** (secondary)
- 28, APM. Watches on a laptop with sound, often twice, to learn the frameworks.
- Goal: see how each framework is applied to a real idea.
- Pain: frameworks shown as empty templates.
- Design implication: name every framework on screen, give a one-line "why this framework", and keep a consistent layout so the pattern is easy to follow.

**Viewer journey map (Priya)**

| Stage | Action | Thought | Emotion | Pain point | Design opportunity |
|---|---|---|---|---|---|
| Discover | Scrolls LinkedIn, sees thumbnail | "Another case study?" | Skeptical | Generic thumbnails | Bold number + Kerala visual in the thumbnail |
| Hook (0–5 s) | Watches muted | "Is this worth it?" | Curious | Silent videos with no text | Big count-up + captions from frame 1 |
| Orient (5–30 s) | Learns what The Veedu is | "Where is this going?" | Engaged | Getting lost | Backwater Route map shows all 7 stops |
| Scan (30 s–6 min) | Skims frameworks | "Is this rigorous?" | Evaluating | Dense tables, tiny text | One idea per beat, large type, a "So what" band every scene |
| Judge | Checks numbers | "Can I trust this?" | Critical | Unsourced claims | Source tag on every number; "est." on every estimate |
| Act | Visits portfolio or DMs | "Let's talk to him." | Convinced | No clear next step | Clean CTA with URL and name |

## Step 2 · Define: the problem we're designing for

**How Might We:**
> *How might we help a busy hiring manager grasp The Veedu's market opportunity, and Sid's PM thinking, in one viewing, **despite** watching muted on a phone in a crowded feed?*

**5 Whys (why would she drop off?)**
1. She stops watching → the opening doesn't earn attention.
2. Why? → It looks like a slide deck.
3. Why does that matter? → Slide decks signal "theory, not insight".
4. Why? → Frameworks are shown before findings.
5. Root need: **show the finding first, then name the framework that produced it.**

**Design principles (use these to settle every decision):**
1. **Finding first.** The headline is the insight; the framework name is the label.
2. **Readable muted, on a phone.** Captions always on, large type, at most ~30 words on screen per beat.
3. **Always know where you are.** A route map with 7 stops; the current stop is highlighted.
4. **Earn trust visibly.** Source on every number; estimates look different from facts.
5. **Calm, not flashy.** Brand voice is safe, caring and peaceful, so motion is slow and soft.

## Step 3 · Ideate: three concepts, one chosen

| Concept | Idea | Impact | Feasibility | Differentiation | Brand fit | Total |
|---|---|---|---|---|---|---|
| **A. Backwater Route** | The video is a boat trip along a Kerala backwater. Each chapter is a jetty stop on a route map (like the metro-map idea in the Module 2 course). A small boat shows progress. | 5 | 4 | 4 | 5 | **18** |
| B. Rooms of a Kerala house | Each framework is a room in a nalukettu courtyard house; the camera moves room to room. | 4 | 2 | 5 | 4 | 15 |
| C. Field notebook | Paper texture, handwritten notes, sticky notes: a PM workshop feel. | 3 | 5 | 2 | 3 | 13 |

**Decision: Concept A, Backwater Route.** From B, keep the sloped tile-roof house as the brand mark. From C, keep only the idea of a highlighted "So what" note (as the So-what band). This **replaces the concentric rings** in the main brief.

**The 7 route stops** (in the storyboard's actual scene order):

| Stop | Chapter name | Scenes |
|---|---|---|
| 1 | Size the prize | 4, 5, 6 |
| 2 | Big forces | 7 |
| 3 | The industry | 8 |
| 4 | The customers | 9 |
| 5 | The competitors | 10–14 |
| 6 | Ourselves | 15, 16 |
| 7 | The way forward | 17, 18, 19 |

Intro scenes 1–3 sit before Stop 1 ("Departure"); scenes 20–21 come after Stop 7 ("Arrival").

## Step 4 · Prioritise: MoSCoW for the design

| Must have | Should have | Could have | Won't have (this time) |
|---|---|---|---|
| All 21 scenes; layout zones; Backwater Route progress; captions; source tags + "est." chips; WCAG AA contrast; The Veedu always terracotta | Water-wipe chapter transitions; number count-ups; moving boat marker; thumbnail; Hook A/B variants | 9:16 reel cut; background music; palm silhouettes; YouTube chapters file | Photos; 3D; competitor logos; character animation; AI-generated images; Malayalam subtitle track |

Build the Musts first. If time runs short, cut from the right-hand columns first.
