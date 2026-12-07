// A/B thumbnails (design brief Step 9): A leads with the number, B with the question.
import React from "react";
import { AbsoluteFill } from "remotion";
import { color, type } from "../design/tokens";
import { text, RoofMark } from "../design/components";
import { malayalam } from "../theme";
import { Palm } from "./ui";

const Brand: React.FC = () => (
  <div style={{ position: "absolute", left: 96, bottom: 84, display: "flex", alignItems: "center", gap: 18 }}>
    <RoofMark size={64} />
    <span style={text({ ...type.h1, size: 64 }, { color: color.terracotta })}>The Veedu</span>
    <span style={text(type.h3, { color: color.cream, marginLeft: 16 })}>Kerala homestay market scan</span>
  </div>
);

export const ThumbnailA: React.FC = () => (
  <AbsoluteFill style={{ background: color.deep }}>
    <Palm x={1480} y={420} s={1.6} flip opacity={0.5} />
    <div style={{ position: "absolute", left: 96, top: 120 }}>
      <div style={text({ ...type.display, size: 300 }, { color: color.cream })}>25.9M</div>
      <div style={text({ ...type.h1, size: 84 }, { color: color.gold, marginTop: 16 })}>visits. A record year.</div>
      <div style={text({ ...type.h1, size: 84 }, { color: color.cream, marginTop: 8 })}>So where's the real homestay?</div>
    </div>
    <Brand />
  </AbsoluteFill>
);

export const ThumbnailB: React.FC = () => (
  <AbsoluteFill style={{ background: color.deep, alignItems: "center" }}>
    <Palm x={-30} y={420} s={1.5} opacity={0.5} />
    <Palm x={1560} y={460} s={1.4} flip opacity={0.5} />
    <div style={{ marginTop: 120, display: "flex", alignItems: "center", gap: 24 }}>
      <RoofMark size={180} />
      <span style={{ fontFamily: malayalam, fontSize: 120, color: color.gold }}>വീട്</span>
    </div>
    <div style={text({ ...type.h1, size: 120 }, { color: color.cream, textAlign: "center", width: 1500, marginTop: 40 })}>
      Where's the <span style={{ color: color.gold }}>real</span> Kerala homestay?
    </div>
    <Brand />
  </AbsoluteFill>
);
