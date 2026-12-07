// Part 2: Designing the solution. 17 scenes on a 5-stop route, same design system as Part 1.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { User, Home, ClipboardCheck } from "lucide-react";
import { color, type, grid, border, radius, motion, STOPS_P2 } from "../design/tokens";
import { text, RoofMark, RouteMap, SourceTag, Veedu, Boat } from "../design/components";
import { malayalam } from "../theme";
import { facts as f } from "../data/market";
import { FrameworkScene, Header, SceneFade, Wave, useBeat, useBlock, useScene } from "../route/Shell";
import { Card, Palm, useEnter, useProg } from "../route/ui";
import { Phone, PW, ExploreScreen, ListingScreen, EnquiryScreen, PayScreen, HostScreen, PayoutScreen, VerifyScreen } from "./phone";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const WHY = "Why this step:";

// ---------- shared data ----------
type Prob = "Trust" | "Host" | "Payment" | "Supply";
type Feature = { name: string; side: "Guest" | "Host" | "Ops"; prob: Prob; p: 1 | 2 | 3; impact: number; effort: number };
export const FEATURES: Feature[] = [
  { name: "Verified badge", side: "Guest", prob: "Trust", p: 1, impact: 5, effort: 1 },
  { name: "Host-first listing", side: "Guest", prob: "Trust", p: 1, impact: 4, effort: 2 },
  { name: "Area browse", side: "Guest", prob: "Supply", p: 1, impact: 3, effort: 1 },
  { name: "WhatsApp enquiry", side: "Guest", prob: "Payment", p: 1, impact: 4, effort: 1 },
  { name: "Held payment", side: "Guest", prob: "Payment", p: 2, impact: 5, effort: 4 },
  { name: "Experience add-ons", side: "Guest", prob: "Host", p: 2, impact: 3, effort: 3 },
  { name: "Verified reviews", side: "Guest", prob: "Trust", p: 2, impact: 4, effort: 3 },
  { name: "Referrals", side: "Guest", prob: "Supply", p: 3, impact: 2, effort: 2 },
  { name: "Host onboarding", side: "Host", prob: "Supply", p: 1, impact: 4, effort: 2 },
  { name: "Host dashboard", side: "Host", prob: "Host", p: 1, impact: 4, effort: 2 },
  { name: "Payouts", side: "Host", prob: "Host", p: 2, impact: 3, effort: 3 },
  { name: "Story builder", side: "Host", prob: "Host", p: 2, impact: 2, effort: 2 },
  { name: "Verification checklist", side: "Ops", prob: "Trust", p: 1, impact: 5, effort: 2 },
  { name: "Host recruiting", side: "Ops", prob: "Supply", p: 1, impact: 4, effort: 1 },
  { name: "Metrics dashboard", side: "Ops", prob: "Supply", p: 2, impact: 3, effort: 3 },
];
const PTag: React.FC<{ p: 1 | 2 | 3 }> = ({ p }) => (
  <span style={text(type.table, { fontWeight: 800, borderRadius: radius.chip, padding: "0 10px", whiteSpace: "nowrap",
    color: p === 1 ? color.cream : p === 2 ? color.teal : color.mistText, background: p === 1 ? color.teal : p === 2 ? color.teal10 : color.surface,
    border: `${border}px ${p === 3 ? "dashed" : "solid"} ${p === 3 ? color.mist : color.teal}` })}>{["First", "Next", "Later"][p - 1]}</span>
);
const Chip: React.FC<{ children: React.ReactNode; style?: React.CSSProperties; tone?: "plain" | "teal" | "veedu" }> = ({ children, style, tone = "plain" }) => (
  <div style={{ display: "inline-flex", gap: 10, alignItems: "center", borderRadius: 12, padding: "6px 14px", boxSizing: "border-box",
    background: tone === "teal" ? color.teal10 : tone === "veedu" ? color.terra10 : color.surface,
    border: `${border}px solid ${tone === "teal" ? color.teal : tone === "veedu" ? color.terracotta : color.mist}`, ...style }}>{children}</div>
);
/** Callout card next to a phone: number, feature, release, what it solves. */
const Callout: React.FC<{ n: number; title: string; body: string; p: 1 | 2 | 3; at: number; w?: number }> = ({ n, title, body, p, at, w = 1100 }) => {
  const e = useEnter();
  return (
    <div style={{ display: "flex", gap: 18, alignItems: "flex-start", width: w, marginBottom: 22, ...e(at) }}>
      <span style={{ width: 52, height: 52, borderRadius: 26, background: color.terracotta, flexShrink: 0, display: "grid", placeItems: "center", ...text(type.h3, { color: color.cream }) }}>{n}</span>
      <div>
        <div style={{ display: "flex", gap: 14, alignItems: "center" }}><span style={text(type.h3, { color: color.ink })}>{title}</span><PTag p={p} /></div>
        <div style={text(type.table, { color: color.ink, marginTop: 4 })}>{body}</div>
      </div>
    </div>
  );
};
const SampleTag: React.FC<{ y?: number }> = ({ y = 452 }) => (
  <SourceTag style={{ position: "absolute", left: 0, top: y }}>Sample data: names and prices are illustrative</SourceTag>
);

// ---------------------------------------------------------------------------
// 1. Hook
// ---------------------------------------------------------------------------
export const P01Hook: React.FC = () => {
  const beat = useBeat();
  const block = useBlock();
  const e = useEnter();
  const p = useProg();
  const items = [["Verified homes", beat("verified homes", 60)], ["Kerala curation", beat("Kerala curation", 90)], ["Real booking", beat("real booking", 120)]] as const;
  const gap = block(1, 200);
  return (
    <SceneFade bg={color.deep}>
      <Palm x={-40} y={560} s={1.2} opacity={0.45 * p(0, 40)} />
      <Palm x={1640} y={600} s={1.05} flip opacity={0.45 * p(10, 40)} />
      <AbsoluteFill style={{ alignItems: "center" }}>
        <div style={text(type.eyebrow, { color: color.gold, marginTop: 110, ...e(0) })}>Part 2 of 2 · Designing the solution</div>
        <div style={text(type.h2, { color: color.cream, marginTop: 24, ...e(8) })}>In Part 1, nobody combined all three:</div>
        <div style={{ display: "flex", gap: 24, marginTop: 32 }}>
          {items.map(([t, at]) => (
            <div key={t} style={text(type.h3, { color: color.deep, background: color.cream, borderRadius: 999, padding: "14px 36px", ...e(at) })}>✓ {t}</div>
          ))}
        </div>
        <div style={text(type.h1, { color: color.gold, marginTop: 64, ...e(gap) })}>A gap isn't a product.</div>
        <div style={text(type.h2, { color: color.cream, marginTop: 16, ...e(beat("decide what to build", gap + 60)) })}>So what do we build first?</div>
      </AbsoluteFill>
      <Wave tone="dark" />
    </SceneFade>
  );
};

// ---------------------------------------------------------------------------
// 2. The route
// ---------------------------------------------------------------------------
const STOP_WORDS = ["findings into problems", "journeys", "features", "prioritise", "first screens"];
export const P02Route: React.FC = () => {
  const frame = useCurrentFrame();
  const beat = useBeat();
  const block = useBlock();
  const e = useEnter();
  const p = useProg();
  const beats = STOP_WORDS.map((w, i) => beat(w, 60 + i * 30));
  const lit = beats.filter((b) => frame >= b).length;
  return (
    <SceneFade bg={color.cream}>
      <Header eyebrow="Departure · Part 2 route" finding="Five stops to a first version" why="the same route idea as Part 1, now from problem to product" whyLabel={WHY} />
      <div style={{ position: "absolute", left: grid.margin, top: 320, ...e(4) }}>
        <RouteMap variant="full" stops={STOPS_P2} current={Math.min(lit, 5)} boatFrom={Math.max(0, lit - 1)} glide={lit ? p(beats[lit - 1], motion.boatGlide) : 1} lit={lit} />
      </div>
      <div style={{ position: "absolute", left: grid.margin, right: grid.margin, top: 784, height: 80, display: "flex", alignItems: "center", justifyContent: "center", gap: 16,
        background: color.terra10, borderRadius: 12, ...e(block(1, 360)) }}>
        <span style={text(type.body, { color: color.ink })}>Every stop ends with one question:</span>
        <span style={text(type.body, { color: color.terraDeep, fontWeight: 800 })}>What do we build?</span>
      </div>
      <Wave />
    </SceneFade>
  );
};

// ---------------------------------------------------------------------------
// 3. Findings → problems (+ How Might We)
// ---------------------------------------------------------------------------
const PROBS: { finding: string; problem: string; word: string; tag: Prob }[] = [
  { finding: "Hotels pose as homestays", problem: "Guests can't tell a real home from a hotel", word: "real home", tag: "Trust" },
  { finding: `OTA fees ~${f.bookingFee.value}%; hosts offline`, problem: "Hosts lose ~15% and have no online presence", word: "Hosts lose", tag: "Host" },
  { finding: "Instagram has no protection", problem: "Trust breaks at payment: nobody holds the money", word: "Trust breaks", tag: "Payment" },
  { finding: "We start with zero inventory", problem: "Supply is thin: zero homes on day one", word: "supply is thin", tag: "Supply" },
];
export const P03Problems: React.FC = () => {
  const beat = useBeat();
  const block = useBlock();
  const e = useEnter();
  const ats = PROBS.map((x, i) => beat(x.word, 60 + i * 90));
  const hmw = block(1, 500);
  return (
    <FrameworkScene framework="Problem framing + How Might We" finding="Four findings, four problems" why="design for problems, not for features" whyLabel={WHY}
      soWhat="a real Kerala home, as easy to trust as a hotel." soWhatAt={hmw + 20}>
      {PROBS.map((x, i) => (
        <div key={x.tag} style={{ position: "absolute", left: i * 438, top: 0, width: 414, height: 330, ...e(ats[i]) }}>
          <div style={{ background: color.surface, border: `${border}px solid ${color.mist}`, borderRadius: "20px 20px 0 0", padding: "14px 20px", height: 100, boxSizing: "border-box" }}>
            <div style={text(type.table, { color: color.mistText, fontWeight: 700 })}>Finding</div>
            <div style={text(type.table, { color: color.ink })}>{x.finding}</div>
          </div>
          <div style={{ background: color.teal10, border: `${border}px solid ${color.teal}`, borderTop: "none", borderRadius: "0 0 20px 20px", padding: "14px 20px", height: 230, boxSizing: "border-box" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={text(type.table, { color: color.teal, fontWeight: 800 })}>Problem ↓</span>
              <span style={text(type.table, { color: color.teal, fontWeight: 800 })}>{x.tag}</span>
            </div>
            <div style={text(type.body, { color: color.ink, fontWeight: 700, marginTop: 6, lineHeight: 1.25 })}>{x.problem}</div>
          </div>
        </div>
      ))}
      <div style={{ position: "absolute", left: 0, top: 352, width: 1728, height: 110, display: "flex", alignItems: "center", gap: 24, padding: "0 32px", boxSizing: "border-box",
        background: color.deep, borderRadius: radius.card, ...e(hmw) }}>
        <span style={text(type.h3, { color: color.gold, whiteSpace: "nowrap" })}>How might we…</span>
        <span style={text(type.h2, { color: color.cream, fontSize: 44 })}>make a real Kerala home as easy to trust as a hotel?</span>
      </div>
    </FrameworkScene>
  );
};

// ---------------------------------------------------------------------------
// 4. Three sides
// ---------------------------------------------------------------------------
const SIDES = [
  { k: "Guest", word: "guest", Icon: User, job: "Trust a stranger's home", tool: "Guest web app" },
  { k: "Host", word: "host", Icon: Home, job: "Bookings without the hassle", tool: "Host app, EN / മല" },
  { k: "Operations (us)", word: "operations team", Icon: ClipboardCheck, job: "Check every home in person", tool: "Ops checklist" },
];
export const P04Sides: React.FC = () => {
  const beat = useBeat();
  const block = useBlock();
  const e = useEnter();
  const ats = SIDES.map((x, i) => beat(x.word, 60 + i * 80));
  const tools = block(1, 380);
  return (
    <FrameworkScene framework="Users + jobs" finding="Three sides, three sets of tools" why="a marketplace fails if any one side fails" whyLabel={WHY}
      soWhat="a guest app, a host app and an ops tool." soWhatAt={tools + 20}>
      {SIDES.map((x, i) => (
        <Card key={x.k} tone={i === 2 ? "veedu" : "plain"} style={{ position: "absolute", left: i * 584, top: 0, width: 560, height: 420, ...e(ats[i]) }}>
          <x.Icon size={64} color={i === 2 ? color.terraDeep : color.teal} strokeWidth={2} />
          <div style={text(type.h2, { color: color.ink, marginTop: 12 })}>{x.k}</div>
          <div style={text(type.table, { color: color.mistText, fontWeight: 700, marginTop: 16 })}>Job to be done</div>
          <div style={text(type.body, { color: color.ink })}>{x.job}</div>
          <div style={{ marginTop: 24, ...e(tools + i * motion.stagger) }}>
            <span style={text(type.table, { color: color.teal, fontWeight: 800, background: color.teal10, borderRadius: 999, padding: "6px 18px" })}>
              {x.tool.includes("മല") ? <>Host app, EN / <span style={{ fontFamily: malayalam }}>മല</span></> : x.tool}
            </span>
          </div>
        </Card>
      ))}
    </FrameworkScene>
  );
};

// ---------------------------------------------------------------------------
// 5–6. Journey maps
// ---------------------------------------------------------------------------
const Journey: React.FC<{ stages: { s: string; word: string; mood: number; pain?: string }[]; painAt: number }> = ({ stages, painAt }) => {
  const beat = useBeat();
  const e = useEnter();
  const p = useProg();
  const W = 1728, n = stages.length, step = W / n;
  const ats = stages.map((x, i) => beat(x.word, 40 + i * 30));
  const Y = (m: number) => 200 - m * 55; // mood −2…+2
  const pts = stages.map((x, i) => [step * (i + 0.5), Y(x.mood)] as const);
  const d = pts.map(([x, y], i) => (i ? `L ${x} ${y}` : `M ${x} ${y}`)).join(" ");
  return (
    <>
      <svg width={W} height={460} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <line x1={0} x2={W} y1={Y(0)} y2={Y(0)} stroke={color.mist} strokeWidth={2} strokeDasharray="8 8" />
        <text x={0} y={Y(2) - 10} style={text(type.table)} fill={color.mistText}>↑ feels good</text>
        <path d={d} fill="none" stroke={color.teal} strokeWidth={5} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p(ats[0], Math.max(30, ats[n - 1] - ats[0]))} />
        {pts.map(([x, y], i) => {
          const pain = !!stages[i].pain;
          const on = pain ? p(painAt, 18) : 0;
          return (
            <g key={i} opacity={p(ats[i], 12)}>
              <circle cx={x} cy={y} r={16} fill={on > 0.5 ? color.terracotta : color.teal} stroke={color.cream} strokeWidth={4} />
            </g>
          );
        })}
      </svg>
      {stages.map((x, i) => (
        <div key={x.s} style={{ position: "absolute", left: step * i, top: 340, width: step, textAlign: "center", ...e(ats[i]) }}>
          <div style={text(type.table, { color: color.ink, fontWeight: 800 })}>{x.s}</div>
          {x.pain ? <div style={text(type.table, { color: color.terraDeep, fontWeight: 700, marginTop: 4, ...e(painAt) })}>▼ {x.pain}</div> : null}
        </div>
      ))}
    </>
  );
};
export const P05Guest: React.FC = () => {
  const block = useBlock();
  const painAt = block(1, 300);
  return (
    <FrameworkScene framework="Guest journey map" finding="Trust breaks at two moments" why="find where the experience breaks before designing" whyLabel={WHY}
      soWhat="put the strongest features at judging and paying." soWhatAt={painAt + 70}>
      <Journey painAt={painAt} stages={[
        { s: "Discover", word: "discover", mood: 1 }, { s: "Search", word: "search", mood: 0.3 },
        { s: "Judge if real", word: "judge", mood: -1.6, pain: "Is it real?" }, { s: "Ask the host", word: "ask the host", mood: 0 },
        { s: "Pay", word: "pay,", mood: -1.8, pain: "Paying a stranger" }, { s: "Arrive", word: "arrive", mood: 1.4 },
      ]} />
    </FrameworkScene>
  );
};
export const P06Host: React.FC = () => {
  const block = useBlock();
  const painAt = block(1, 260);
  return (
    <FrameworkScene framework="Host journey map" finding="Hosts hurt at the start and end" why="supply is the biggest risk, so the host journey matters as much" whyLabel={WHY}
      soWhat="easy onboarding and fair, clear payouts." soWhatAt={painAt + 70}>
      <Journey painAt={painAt} stages={[
        { s: "Hear about us", word: "hear about us", mood: 0.6 }, { s: "Get listed", word: "get listed", mood: -1.6, pain: "Paperwork" },
        { s: "Enquiries", word: "receive enquiries", mood: 1 }, { s: "Host", word: "host the guest", mood: 1.5 },
        { s: "Get paid", word: "get paid", mood: -1.4, pain: "Commission" },
      ]} />
    </FrameworkScene>
  );
};

// ---------------------------------------------------------------------------
// 7. Feature long list
// ---------------------------------------------------------------------------
export const P07Features: React.FC = () => {
  const beat = useBeat();
  const e = useEnter();
  const start = beat("fifteen", 120);
  const named: Record<string, number> = {
    "Verified badge": beat("verified badge", 200), "Host-first listing": beat("host-first", 240),
    "Area browse": beat("area browsing", 290), "Verification checklist": beat("verification checklist", 340),
  };
  const sides = ["Guest", "Host", "Ops"] as const;
  return (
    <FrameworkScene dense framework="Feature ideation" finding="Fifteen features, each with a reason" why="every feature must trace back to a problem" whyLabel={WHY}
      soWhat="nothing gets built without a problem behind it." soWhatAt={beat("own team", 420) + 40}>
      {sides.map((sd, ci) => (
        <div key={sd} style={{ position: "absolute", left: ci * 584, top: 0, width: 560 }}>
          <div style={text(type.h3, { color: color.teal, ...e(start - 10 + ci * 4) })}>{sd} · {FEATURES.filter((x) => x.side === sd).length}</div>
          {FEATURES.filter((x) => x.side === sd).map((x, i) => {
            const hl = named[x.name];
            return (
              <Chip key={x.name} tone={hl ? "teal" : "plain"} style={{ display: "flex", justifyContent: "space-between", width: 560, marginTop: 10, ...e(start + (ci * 8 + i) * 3) }}>
                <span style={text(type.table, { color: color.ink, fontWeight: hl ? 800 : 600 })}>{x.name}</span>
                <span style={text(type.table, { color: color.mistText })}>→ {x.prob}</span>
              </Chip>
            );
          })}
        </div>
      ))}
    </FrameworkScene>
  );
};

// ---------------------------------------------------------------------------
// 8. Impact vs effort
// ---------------------------------------------------------------------------
const QUADS = [
  { k: "Do first", sub: "high impact · low effort", test: (x: Feature) => x.impact >= 4 && x.effort <= 2, x: 0, y: 0, tone: "teal" as const },
  { k: "Plan next", sub: "high impact · high effort", test: (x: Feature) => x.impact >= 4 && x.effort > 2, x: 876, y: 0, tone: "plain" as const },
  { k: "Nice to have", sub: "lower impact · low effort", test: (x: Feature) => x.impact < 4 && x.effort <= 2, x: 0, y: 236, tone: "plain" as const },
  { k: "Later", sub: "lower impact · high effort", test: (x: Feature) => x.impact < 4 && x.effort > 2, x: 876, y: 236, tone: "plain" as const },
];
export const P08Priority: React.FC = () => {
  const beat = useBeat();
  const e = useEnter();
  const grid0 = beat("impact and effort", 60);
  const first = beat("goes first", 150);
  const held = beat("Held payments", 280);
  return (
    <FrameworkScene dense framework="Impact vs effort" finding="Quick wins first, payments second" why="fifteen is too many for a first version" whyLabel={WHY}
      soWhat="ship the quick wins; plan held payments next." soWhatAt={held + 60}>
      {QUADS.map((q, qi) => (
        <div key={q.k} style={{ position: "absolute", left: q.x, top: q.y, width: 852, height: 220, boxSizing: "border-box", borderRadius: radius.card, padding: "14px 20px",
          background: q.tone === "teal" ? color.teal10 : color.surface, border: `${border}px ${qi === 3 ? "dashed" : "solid"} ${q.tone === "teal" ? color.teal : color.mist}`, ...e(grid0 + qi * 4) }}>
          <div style={{ display: "flex", gap: 14, alignItems: "baseline" }}>
            <span style={text(type.h3, { color: q.tone === "teal" ? color.teal : color.ink })}>{q.k}</span>
            <span style={text(type.table, { color: color.mistText })}>{q.sub}</span>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 12 }}>
            {FEATURES.filter(q.test).map((x, i) => (
              <Chip key={x.name} tone={x.name === "Held payment" ? "veedu" : "plain"} style={{ padding: "2px 12px", ...e((qi === 0 ? first : qi === 1 ? held : grid0 + 40) + i * 3) }}>
                <span style={text(type.table, { color: color.ink, fontWeight: 600 })}>{x.name}</span>
              </Chip>
            ))}
          </div>
        </div>
      ))}
      <SourceTag style={{ position: "absolute", left: 0, top: 458 }}>Scores 1–5: author's judgement</SourceTag>
    </FrameworkScene>
  );
};

// ---------------------------------------------------------------------------
// 9. Release plan
// ---------------------------------------------------------------------------
export const P09Releases: React.FC = () => {
  const beat = useBeat();
  const block = useBlock();
  const e = useEnter();
  const cols = [beat("First:", 60), beat("Next:", 260), beat("Later:", 380)];
  const not = block(1, 450);
  return (
    <FrameworkScene dense framework="Release plan" finding="Three releases, and a not-yet list" why="saying no is part of the design" whyLabel={WHY}
      soWhat="release one is trust and supply; payments follow." soWhatAt={beat("outside Ernakulam", 620) + 40}>
      {([1, 2, 3] as const).map((p, i) => (
        <div key={p} style={{ position: "absolute", left: i * 584, top: 0, width: 560, ...e(cols[i]) }}>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}><PTag p={p} /><span style={text(type.table, { color: color.mistText })}>{["Release 1", "Release 2", "Release 3"][i]}</span></div>
          {FEATURES.filter((x) => x.p === p).map((x) => (
            <div key={x.name} style={text(type.table, { color: color.ink, marginTop: 8 })}>• {x.name}</div>
          ))}
        </div>
      ))}
      <div style={{ position: "absolute", left: 0, top: 420, width: 1728, display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap", ...e(not) }}>
        <span style={text(type.h3, { color: color.terraDeep })}>✗ Not yet:</span>
        {["Hotels", "Instant booking", "A native app", "Outside Ernakulam"].map((t) => (
          <span key={t} style={text(type.table, { color: color.ink, textDecoration: "line-through", border: `${border}px dashed ${color.terraDeep}`, borderRadius: 999, padding: "2px 16px" })}>{t}</span>
        ))}
      </div>
    </FrameworkScene>
  );
};

// ---------------------------------------------------------------------------
// 10–14. Screens
// ---------------------------------------------------------------------------
export const P10Explore: React.FC = () => {
  const beat = useBeat();
  const areas = beat("browsed by area", 120);
  const badge = beat("verified", 220);
  return (
    <FrameworkScene dense framework="Guest app · Explore" finding="Trust shows before the price" why="the first screen must answer: is this real?" whyLabel={WHY}
      soWhat="verified badge and state grade on every card." soWhatAt={beat("before the price", 300) + 30}>
      <Phone x={0} h={440} at={10}><ExploreScreen areasAt={areas} badgeAt={badge} /></Phone>
      <div style={{ position: "absolute", left: PW + 80, top: 20 }}>
        <Callout n={1} title="Area browse" p={1} at={areas} body="Fort Kochi, Cherai, Kadamakudy: the Ernakulam cluster only" />
        <Callout n={2} title="Verified badge + state grade" p={1} at={badge} body="Answers the trust problem before the guest even taps" />
        <Callout n={3} title="Host-first cards" p={1} at={badge + 30} body="The host's name leads, not the room type" />
      </div>
      <SampleTag />
    </FrameworkScene>
  );
};
export const P11Listing: React.FC = () => {
  const beat = useBeat();
  const host = beat("host", 30);
  const doAt = beat("what you'll do", 90);
  const proof = beat("proof", 130);
  return (
    <FrameworkScene dense framework="Guest app · Listing" finding="Sell the host, not the room" why="a homestay's value is the people" whyLabel={WHY}
      soWhat="the host's story, experiences and visit proof." soWhatAt={beat("what we checked", 190) + 30}>
      <Phone x={0} h={440} at={6}><ListingScreen hostAt={host} doAt={doAt} proofAt={proof} /></Phone>
      <div style={{ position: "absolute", left: PW + 80, top: 20 }}>
        <Callout n={1} title="Host story first" p={1} at={host} body="Who you'll stay with, in their own words" />
        <Callout n={2} title="What you'll do here" p={2} at={doAt} body="Experience add-ons: canoe trips, cooking" />
        <Callout n={3} title="Proof of the visit" p={1} at={proof} body="The date we checked in person, and what we checked" />
      </div>
      <SampleTag />
    </FrameworkScene>
  );
};
export const P12Booking: React.FC = () => {
  const beat = useBeat();
  const block = useBlock();
  const wa = beat("WhatsApp", 90);
  const hold = beat("hold the money", 220);
  return (
    <FrameworkScene dense framework="Guest app · Enquiry + payment" finding="We hold the money" why="payment is where trust breaks" whyLabel={WHY}
      soWhat="enquiry first; payment held until check-in." soWhatAt={block(1, 330) + 20}>
      <Phone x={0} h={440} at={6}><EnquiryScreen at={wa} /></Phone>
      <Phone x={PW + 32} h={440} at={beat("When the guest pays", 160)}><PayScreen stepsAt={hold - 16} /></Phone>
      <div style={{ position: "absolute", left: 2 * PW + 100, top: 20 }}>
        <Callout w={660} n={1} title="Enquiry, then confirm" p={1} at={wa} body="No payment yet; host replies on WhatsApp" />
        <Callout w={660} n={2} title="Held payment" p={2} at={hold} body="Released to the host only after check-in" />
      </div>
      <SampleTag />
    </FrameworkScene>
  );
};
export const P13HostApp: React.FC = () => {
  const beat = useBeat();
  const dash = beat("one simple dashboard", 30);
  const lang = beat("Malayalam", 140);
  const pay = beat("Payouts", 200);
  return (
    <FrameworkScene dense framework="Host app" finding="Simple, bilingual, fair" why="hosts are the scarce side" whyLabel={WHY}
      soWhat="the first five bookings are commission-free." soWhatAt={beat("commission-free", 300) + 30}>
      <Phone x={0} h={440} at={dash}><HostScreen at={lang} /></Phone>
      <Phone x={PW + 32} h={440} at={pay}><PayoutScreen at={beat("first five", 280)} /></Phone>
      <div style={{ position: "absolute", left: 2 * PW + 100, top: 20 }}>
        <Callout w={660} n={1} title="Dashboard" p={1} at={dash + 20} body="Enquiries, calendar, accept or decline" />
        <Callout w={660} n={2} title="English or Malayalam" p={1} at={lang} body="One tap to switch language" />
        <Callout w={660} n={3} title="Payouts" p={2} at={pay} body="Every booking and its commission" />
      </div>
      <SampleTag />
    </FrameworkScene>
  );
};
export const P14Verify: React.FC = () => {
  const beat = useBeat();
  const ats = [beat("certificate", 60), beat("owner living", 100), beat("match the photos", 140), beat("basic safety", 180)];
  const grant = beat("verified", 260);
  return (
    <FrameworkScene dense framework="Ops tool · Verification visit" finding="No badge without a visit" why="the badge is only as good as the check behind it" whyLabel={WHY}
      soWhat="a visit checklist that grants the badge." soWhatAt={grant + 40}>
      <Phone x={0} h={440} at={6}><VerifyScreen ats={ats} grantAt={grant} /></Phone>
      <div style={{ position: "absolute", left: PW + 80, top: 20 }}>
        <Callout n={1} title="State certificate" p={1} at={ats[0]} body="Silver, Gold or Diamond grade, still valid" />
        <Callout n={2} title={`Owner on site, ≤ ${f.homestayMaxRooms.value} rooms`} p={1} at={ats[1]} body="The state's own homestay rules, checked" />
        <Callout n={3} title="All boxes ticked → badge" p={1} at={grant} body="The badge switches on only after the visit" />
      </div>
      <SourceTag style={{ position: "absolute", left: 0, top: 452 }}>Rules: Kerala Tourism homestay guidelines · screen data illustrative</SourceTag>
    </FrameworkScene>
  );
};

// ---------------------------------------------------------------------------
// 15. Measure and learn
// ---------------------------------------------------------------------------
export const P15Measure: React.FC = () => {
  const frame = useCurrentFrame();
  const beat = useBeat();
  const block = useBlock();
  const e = useEnter();
  const go = beat("50 hosts", 90);
  const along = beat("Alongside", 200);
  const loop = block(1, 300);
  const steps = ["Release", "Measure", "Learn", "Next release"];
  const spin = interpolate(frame, [loop, loop + 120], [0, 1], clamp);
  return (
    <FrameworkScene framework="Success metrics" finding="Each release is a test" why="design is a bet until the numbers say otherwise" whyLabel={WHY}
      soWhat="build the next release only if guests trust this one." soWhatAt={loop + 60}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 760, boxSizing: "border-box", border: `${border * 2}px solid ${color.greenDeep}`, background: color.green10, borderRadius: radius.card, padding: "20px 28px", ...e(go) }}>
        <div style={text(type.h3, { color: color.greenDeep })}>✓ GO, same rule as Part 1</div>
        <div style={text(type.body, { color: color.ink, marginTop: 8 })}>50 hosts and 200 bookings within 3 months of beta</div>
      </div>
      <Card style={{ position: "absolute", left: 0, top: 210, width: 760, ...e(along) }}>
        <div style={text(type.table, { color: color.ink, fontWeight: 800 })}>Alongside</div>
        <div style={text(type.table, { color: color.ink })}>• Enquiry → booking rate</div>
        <div style={text(type.table, { color: color.ink })}>• Guest rating above 4.5</div>
      </Card>
      <SourceTag style={{ position: "absolute", left: 0, top: 410 }}>Targets: Sid's decision rules (Part 1, Scene 18)</SourceTag>
      <svg width={900} height={440} style={{ position: "absolute", left: 828, top: 0 }}>
        <circle cx={450} cy={220} r={160} fill="none" stroke={color.mist} strokeWidth={4} />
        <circle cx={450} cy={220} r={160} fill="none" stroke={color.teal} strokeWidth={8} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - spin} transform="rotate(-90 450 220)" />
      </svg>
      {steps.map((s, i) => {
        const a = (i / 4) * Math.PI * 2 - Math.PI / 2;
        return (
          <div key={s} style={{ position: "absolute", left: 828 + 450 + Math.cos(a) * 190 - 130, top: 220 + Math.sin(a) * 190 - 24, width: 260, textAlign: "center", ...e(loop + i * 20) }}>
            <span style={text(type.table, { color: color.ink, fontWeight: 800, background: color.surface, border: `${border}px solid ${color.teal}`, borderRadius: 999, padding: "4px 18px" })}>{s}</span>
          </div>
        );
      })}
    </FrameworkScene>
  );
};

// ---------------------------------------------------------------------------
// 16. Outro
// ---------------------------------------------------------------------------
export const P16Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const beat = useBeat();
  const block = useBlock();
  const e = useEnter();
  const p = useProg();
  const { dur } = useScene();
  const boatX = interpolate(frame, [0, dur - 40], [-80, 900], clamp);
  return (
    <SceneFade bg={color.deep}>
      <Palm x={-40} y={560} s={1.2} opacity={0.45 * p(0, 40)} />
      <Palm x={1640} y={600} s={1.05} flip opacity={0.45 * p(0, 40)} />
      <AbsoluteFill style={{ alignItems: "center" }}>
        <div style={text(type.h2, { color: color.cream, marginTop: 120, ...e(10) })}>The market scan found the gap.</div>
        <div style={text(type.h1, { color: color.gold, marginTop: 16, ...e(beat("design fills", 60)) })}>The design fills it, one verified home at a time.</div>
        <div style={{ display: "flex", alignItems: "center", gap: 24, marginTop: 56, ...e(block(1, 160)) }}>
          <RoofMark size={96} />
          <span style={text({ ...type.display, family: "serif", weight: 600, size: 112 }, { color: color.terracotta })}>The Veedu</span>
          <span style={{ fontFamily: malayalam, fontSize: 56, color: color.gold }}>വീട്</span>
        </div>
        <div style={text(type.h3, { color: color.cream, marginTop: 16, ...e(beat("Your home", 200)) })}>Your home in Kerala.</div>
        <div style={text(type.h3, { color: color.gold, marginTop: 32, ...e(beat("Your home", 200) + 20) })}>sidharthdev21-sudo.github.io/the-veedu</div>
        <div style={text(type.table, { color: color.mist, marginTop: 12, ...e(beat("Your home", 200) + 30) })}>Product case study by Sid · Part 2 of 2</div>
      </AbsoluteFill>
      <div style={{ position: "absolute", left: boatX, top: 990 }}><Boat size={64} /></div>
      <Wave tone="dark" />
    </SceneFade>
  );
};

// ---------------------------------------------------------------------------
// 17. Credits (no voiceover)
// ---------------------------------------------------------------------------
export const P17Credits: React.FC = () => {
  const e = useEnter();
  const rows = [
    ["Market numbers", "Part 1 sources: Kerala Tourism Statistics 2025, homestay guidelines, OTA fee guides"],
    ["Features and priorities", "Author's analysis of the Part 1 findings; impact and effort scored by the author"],
    ["Phone screens", "Designed for this case study and redrawn as vector UI; names and prices are sample data"],
    ["Go / no-go targets", "Sid's decision rules: 50 hosts and 200 bookings in 3 months"],
    ["Voice", "Synthetic placeholder voice (Piper TTS, CC BY-SA 4.0)"],
  ];
  return (
    <SceneFade bg={color.cream}>
      <Header eyebrow="Arrival · Credits" finding="What's sourced, what's designed" why="sample data is labelled, market numbers come from Part 1" whyLabel="Note:" />
      <div style={{ position: "absolute", left: grid.margin, top: 300, width: 1728 }}>
        {rows.map(([k, v], i) => (
          <div key={k} style={{ display: "flex", gap: 24, padding: "14px 0", borderTop: i ? `1px solid ${color.mist}` : "none", ...e(6 + i * 4) }}>
            <span style={text(type.table, { color: color.teal, fontWeight: 800, width: 380 })}>{k}</span>
            <span style={text(type.table, { color: color.ink })}>{v}</span>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: grid.margin, top: 790, ...text(type.table, { color: color.mistText }), ...e(30) }}>
        <Veedu size={28} /> · Product case study by Sid · Part 2 of 2
      </div>
      <Wave />
    </SceneFade>
  );
};

export const PART2_SCENES: React.FC[] = [
  P01Hook, P02Route, P03Problems, P04Sides, P05Guest, P06Host, P07Features, P08Priority, P09Releases,
  P10Explore, P11Listing, P12Booking, P13HostApp, P14Verify, P15Measure, P16Outro, P17Credits,
];
