import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, CONTENT_W, CONTENT_H, L, SAFE, T, W, alpha, malayalam, sans, serif } from "../theme";
import { countUp, prog, reveal } from "../anim";
import type { Fact } from "../data/market";
import type { Ring } from "../script";

const MUTED = alpha(C.ink, 0.68); // secondary text: Ink at reduced opacity for contrast on cream

// ---------------------------------------------------------------------------
// Brand mark: Kerala sloped, tiered tile-roof house outline (always terracotta)
// ---------------------------------------------------------------------------
export const HouseMark: React.FC<{ size?: number; draw?: number; color?: string }> = ({
  size = 120,
  draw = 1,
  color = C.terracotta,
}) => {
  const len = 600;
  return (
    <svg width={size} height={size * 0.86} viewBox="0 0 140 120" style={{ overflow: "visible" }}>
      <g fill="none" stroke={color} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round"
        strokeDasharray={len} strokeDashoffset={len * (1 - draw)}>
        {/* upper roof (gable) */}
        <path d="M44 40 L70 12 L96 40" />
        {/* lower sweeping roof with upturned eaves */}
        <path d="M8 66 Q20 60 30 52 L44 40 L96 40 L110 52 Q120 60 132 66" />
        {/* walls */}
        <path d="M28 60 L28 110 L112 110 L112 60" />
        {/* door */}
        <path d="M60 110 L60 80 L80 80 L80 110" />
      </g>
      <circle cx={70} cy={30} r={4} fill={color} opacity={draw} />
    </svg>
  );
};

export const Wordmark: React.FC<{ scale?: number; draw?: number }> = ({ scale = 1, draw = 1 }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 28 * scale }}>
    <HouseMark size={130 * scale} draw={draw} />
    <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
      <span style={{ fontFamily: serif, fontWeight: 600, fontSize: 96 * scale, color: C.terracotta }}>The Veedu</span>
      <span style={{ fontFamily: malayalam, fontWeight: 700, fontSize: 56 * scale, color: C.terracotta, marginTop: 10 * scale }}>
        വീട്
      </span>
    </div>
  </div>
);

/** Wrap every "The Veedu" in a string in terracotta. */
export const veeduify = (text: React.ReactNode, weight = 700): React.ReactNode => {
  if (typeof text !== "string" || !text.includes("The Veedu")) return text;
  const parts = text.split("The Veedu");
  return parts.flatMap((p, i) => (i === 0 ? [p] : [<span key={i} style={{ color: C.terracotta, fontWeight: weight }}>The Veedu</span>, p]));
};

/** Inline "The Veedu" text — always terracotta. */
export const Veedu: React.FC<{ weight?: number }> = ({ weight = 700 }) => (
  <span style={{ color: C.terracotta, fontWeight: weight }}>The Veedu</span>
);

// ---------------------------------------------------------------------------
// Kasavu gold rule
// ---------------------------------------------------------------------------
export const KasavuRule: React.FC<{ width: number; p?: number }> = ({ width, p = 1 }) => (
  <div style={{ width: width * p, height: 6, display: "flex", flexDirection: "column", gap: 2 }}>
    <div style={{ height: 3, background: C.gold }} />
    <div style={{ height: 1, background: C.gold, opacity: 0.7 }} />
  </div>
);

// ---------------------------------------------------------------------------
// Source tag + estimate chip
// ---------------------------------------------------------------------------
export const EstimateChip: React.FC = () => (
  <span style={{
    fontFamily: sans, fontSize: T.small, fontWeight: 700, color: C.ink, border: `2px solid ${C.gold}`,
    background: alpha(C.gold, 0.18), borderRadius: 999, padding: "0 12px", lineHeight: "36px", whiteSpace: "nowrap",
  }}>est.</span>
);

export const sourceText = (f: Fact) => {
  if (f.source === "secondary research") return "secondary research";
  if (f.status === "secondary") return `${f.source} · secondary research`;
  return f.source;
};

export const SourceTag: React.FC<{ text?: string; fact?: Fact; style?: React.CSSProperties }> = ({ text, fact, style }) => {
  const t = text ?? (fact ? sourceText(fact) : "");
  const est = fact?.status === "estimate";
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: sans, fontSize: T.small, color: MUTED, ...style }}>
      {est ? <EstimateChip /> : null}
      <span>{t}</span>
    </div>
  );
};

// ---------------------------------------------------------------------------
// Count-up number
// ---------------------------------------------------------------------------
export const StatCounter: React.FC<{
  to: number; start: number; dur?: number; format: (n: number) => string; style?: React.CSSProperties;
}> = ({ to, start, dur = 40, format, style }) => {
  const frame = useCurrentFrame();
  return <span style={{ fontVariantNumeric: "tabular-nums", ...style }}>{format(countUp(frame, start, dur, to))}</span>;
};

// ---------------------------------------------------------------------------
// Chip (competitor names: plain text only)
// ---------------------------------------------------------------------------
export const Chip: React.FC<{ children: React.ReactNode; tone?: "teal" | "veedu" | "plain" | "gold"; style?: React.CSSProperties }> = ({
  children, tone = "plain", style,
}) => {
  const tones = {
    plain: { bg: "#FFFFFF", fg: C.ink, bd: alpha(C.mist, 0.9) },
    teal: { bg: C.teal, fg: C.cream, bd: C.teal },
    veedu: { bg: C.terracotta, fg: C.cream, bd: C.terracotta },
    gold: { bg: alpha(C.gold, 0.16), fg: C.ink, bd: C.gold },
  }[tone];
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", fontFamily: sans, fontWeight: 600, fontSize: T.small,
      background: tones.bg, color: tones.fg, border: `2px solid ${tones.bd}`, borderRadius: 999,
      padding: "4px 18px", whiteSpace: "nowrap", ...style,
    }}>{children}</span>
  );
};

// ---------------------------------------------------------------------------
// Ring progress indicator (top-right)
// ---------------------------------------------------------------------------
export const RINGS: Ring[] = ["Macro", "Industry", "Market", "Customer", "Competitors", "Internal", "So what"];

export const RingProgress: React.FC<{ ring: Ring }> = ({ ring }) => {
  const frame = useCurrentFrame();
  const idx = RINGS.indexOf(ring);
  const size = 132;
  const p = prog(frame, 6, 20);
  return (
    <div style={{ position: "absolute", right: SAFE, top: SAFE - 8, display: "flex", alignItems: "center", gap: 18, opacity: p }}>
      <div style={{ textAlign: "right", fontFamily: sans }}>
        <div style={{ fontSize: T.small, color: MUTED, fontWeight: 600, letterSpacing: 1 }}>SCAN · {idx + 1}/7</div>
        <div style={{ fontSize: T.body, color: C.teal, fontWeight: 800 }}>{ring}</div>
      </div>
      <svg width={size} height={size} viewBox="0 0 132 132">
        {RINGS.map((r, i) => {
          const rad = 62 - i * 8.5;
          const active = i === idx;
          return (
            <circle key={r} cx={66} cy={66} r={rad} fill="none"
              stroke={active ? C.teal : i < idx ? C.gold : alpha(C.mist, 0.7)}
              strokeWidth={active ? 7 : 2.5} />
          );
        })}
      </svg>
    </div>
  );
};

// ---------------------------------------------------------------------------
// Framework header (top-left): name + "why this framework"
// ---------------------------------------------------------------------------
export const FrameworkHeader: React.FC<{ title: string; why?: string; kicker?: string }> = ({ title, why, kicker }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: SAFE, top: SAFE - 8, width: W - SAFE * 2 - 420 }}>
      {kicker ? (
        <div style={{ fontFamily: sans, fontSize: T.small, fontWeight: 700, letterSpacing: 2, color: C.teal, ...reveal(frame, 0, 16) }}>
          {kicker.toUpperCase()}
        </div>
      ) : null}
      <div style={{ fontFamily: serif, fontWeight: 600, fontSize: T.heading, color: C.ink, lineHeight: 1.08, ...reveal(frame, 2, 18) }}>{veeduify(title)}</div>
      {why ? (
        <div style={{ fontFamily: sans, fontSize: T.body, color: MUTED, marginTop: 6, ...reveal(frame, 8, 18) }}>
          <span style={{ color: C.teal, fontWeight: 700 }}>Why: </span>{veeduify(why)}
        </div>
      ) : null}
    </div>
  );
};

// ---------------------------------------------------------------------------
// So-what band (bottom)
// ---------------------------------------------------------------------------
export const SoWhatBand: React.FC<{ text: React.ReactNode; at: number }> = ({ text, at }) => {
  const frame = useCurrentFrame();
  const p = prog(frame, at, 20);
  return (
    <div style={{
      position: "absolute", left: SAFE, top: L.soWhatTop, width: CONTENT_W, boxSizing: "border-box",
      borderLeft: `10px solid ${C.terracotta}`, background: "#FFFFFF", borderRadius: "0 14px 14px 0",
      padding: "14px 28px", fontFamily: sans, fontSize: T.body, lineHeight: 1.25, color: C.ink,
      boxShadow: `0 6px 24px ${alpha(C.ink, 0.06)}`,
      opacity: p, translate: `${(1 - p) * -30}px 0px`,
    }}>
      <span style={{ fontWeight: 800, color: C.terracotta }}>So what for The Veedu: </span>
      {veeduify(text)}
    </div>
  );
};

// ---------------------------------------------------------------------------
// Scene frame: fade in/out, header, ring indicator, content box, so-what band
// ---------------------------------------------------------------------------
export const SceneFrame: React.FC<{
  dur: number;
  ring?: Ring;
  title?: string;
  why?: string;
  kicker?: string;
  soWhat?: React.ReactNode;
  soWhatAt?: number; // frame; default ~62% of the scene
  footnote?: React.ReactNode;
  children?: React.ReactNode;
  contentTop?: number;
  contentBottom?: number;
  full?: boolean; // render children full-frame instead of in the content box
}> = ({ dur, ring, title, why, kicker, soWhat, soWhatAt, footnote, children, contentTop, contentBottom, full }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 14, dur - 8, dur], [0, 1, 1, 0], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  const top = contentTop ?? L.contentTop;
  const bottom = contentBottom ?? (soWhat ? L.contentBottom : L.soWhatTop + 110);
  return (
    <AbsoluteFill style={{ opacity }}>
      {title ? <FrameworkHeader title={title} why={why} kicker={kicker} /> : null}
      {ring ? <RingProgress ring={ring} /> : null}
      {full ? <AbsoluteFill>{children}</AbsoluteFill> : (
        <div style={{ position: "absolute", left: SAFE, top, width: CONTENT_W, height: bottom - top }}>{children}</div>
      )}
      {footnote ? (
        <div style={{ position: "absolute", right: SAFE, top: bottom - 34, fontFamily: sans, fontSize: T.small, color: MUTED, textAlign: "right" }}>
          {footnote}
        </div>
      ) : null}
      {soWhat ? <SoWhatBand text={soWhat} at={soWhatAt ?? Math.round(dur * 0.62)} /> : null}
    </AbsoluteFill>
  );
};

export { CONTENT_H, MUTED };
