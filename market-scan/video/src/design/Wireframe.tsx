// Gate 1: low-fidelity wireframe renderer. Grey boxes with labels in the final zones; no colour, no motion.
import React from "react";
import { AbsoluteFill } from "remotion";
import { WIREFRAMES, WireScene, Box } from "./wireframes";
import { zone } from "./tokens";
import { sans } from "../theme";

const G = { bg: "#EDEDEA", deepBg: "#3B3D3C", box: "#D3D4D0", boxDeep: "#5A5D5B", line: "#8E918D", text: "#3A3C3B", textDeep: "#E4E5E2" };

const BoxView: React.FC<{ b: Box; deep?: boolean }> = ({ b, deep }) => {
  const kind = b.kind ?? "box";
  const fill = kind === "text" ? "transparent" : kind === "note" ? "transparent" : kind === "dim" ? (deep ? G.boxDeep : G.box) : deep ? G.boxDeep : G.box;
  const dashed = kind === "text" || kind === "note" || kind === "route" || kind === "veedu";
  return (
    <div style={{ position: "absolute", left: b.x, top: b.y, width: b.w, height: b.h, background: fill, opacity: kind === "dim" ? 0.35 : 1,
      border: `2px ${dashed ? "dashed" : "solid"} ${G.line}`, borderLeft: kind === "band" ? `10px solid ${G.line}` : undefined,
      borderRadius: kind === "band" ? 0 : 8, display: "flex", alignItems: "center", justifyContent: kind === "text" || kind === "band" ? "flex-start" : "center",
      padding: "0 16px", overflow: "hidden" }}>
      <div style={{ fontFamily: sans, fontWeight: 700, fontSize: b.h < 40 ? 20 : 24, color: deep ? G.textDeep : G.text, textAlign: kind === "text" || kind === "band" ? "left" : "center", lineHeight: 1.2 }}>
        {kind === "veedu" ? "◆ " : ""}{b.label}
      </div>
    </div>
  );
};

/** One scene as a wireframe. */
export const WireframeScene: React.FC<{ w: WireScene }> = ({ w }) => {
  const deep = !!w.deep;
  const captions = w.n !== 21;
  const guides = [zone.header.bottom, zone.content.top, w.dense ? zone.contentDense.bottom : zone.content.bottom, zone.soWhat.top, zone.soWhat.bottom, zone.caption.top, zone.caption.bottom];
  return (
    <AbsoluteFill style={{ background: deep ? G.deepBg : G.bg }}>
      {/* zone guides and safe margins */}
      {guides.map((y, i) => <div key={i} style={{ position: "absolute", left: 0, right: 0, top: y, borderTop: `1px dashed ${deep ? "#6b6e6c" : "#c2c4bf"}` }} />)}
      {[96, 1824].map((x) => <div key={x} style={{ position: "absolute", top: 0, bottom: 0, left: x, borderLeft: `1px dashed ${deep ? "#6b6e6c" : "#c2c4bf"}` }} />)}
      <div style={{ position: "absolute", left: 96, top: 34, fontFamily: sans, fontWeight: 800, fontSize: 24, color: deep ? G.textDeep : G.text }}>
        {w.id.toUpperCase()} · {w.template} · {w.name}
      </div>
      {w.boxes.map((b, i) => <BoxView key={i} b={b} deep={deep} />)}
      {captions ? <BoxView deep={deep} b={{ x: 410, y: zone.caption.top, w: 1100, h: zone.caption.bottom - zone.caption.top, label: "CAPTION PILL · max 2 lines · ~42 chars per line" }} /> : null}
      <BoxView deep={deep} b={{ x: 0, y: zone.wave.top, w: 1920, h: zone.wave.bottom - zone.wave.top, label: "BACKWATER WAVE LINE", kind: "note" }} />
    </AbsoluteFill>
  );
};

/** Still composition: render any wireframe by id (e.g. "s07", "s11a"). */
export const WireframeStill: React.FC<{ id: string }> = ({ id }) => {
  const w = WIREFRAMES.find((x) => x.id === id) ?? WIREFRAMES[0];
  return <WireframeScene w={w} />;
};

/** Wireframe for a scene number, used by VeeduMarketScan when wireframe = true (first beat). */
export const wireframeFor = (n: number) => WIREFRAMES.find((x) => x.n === n)!;

/** Gate 1 contact sheet: all wireframes in a 4-column grid (replaces an ffmpeg tile; the bundled ffmpeg has no tile filter). */
export const SHEET = { cols: 4, scale: 0.3, gap: 16, label: 36 } as const;
const tileW = 1920 * SHEET.scale;
const tileH = 1080 * SHEET.scale;
export const sheetSize = () => {
  const rows = Math.ceil(WIREFRAMES.length / SHEET.cols);
  return { width: Math.round(SHEET.cols * tileW + (SHEET.cols + 1) * SHEET.gap), height: Math.round(rows * (tileH + SHEET.label) + (rows + 1) * SHEET.gap) };
};
export const LofiContactSheet: React.FC = () => (
  <AbsoluteFill style={{ background: "#F7F1E3" }}>
    {WIREFRAMES.map((w, i) => {
      const c = i % SHEET.cols;
      const r = Math.floor(i / SHEET.cols);
      const x = SHEET.gap + c * (tileW + SHEET.gap);
      const y = SHEET.gap + r * (tileH + SHEET.label + SHEET.gap);
      return (
        <div key={w.id} style={{ position: "absolute", left: x, top: y, width: tileW }}>
          <div style={{ height: SHEET.label, fontFamily: sans, fontWeight: 800, fontSize: 22, color: "#1E2A2A" }}>{w.id.toUpperCase()} · {w.name}</div>
          <div style={{ width: tileW, height: tileH, overflow: "hidden", position: "relative", border: "1px solid #c2c4bf" }}>
            <div style={{ width: 1920, height: 1080, transform: `scale(${SHEET.scale})`, transformOrigin: "0 0", position: "absolute" }}><WireframeScene w={w} /></div>
          </div>
        </div>
      );
    })}
  </AbsoluteFill>
);
