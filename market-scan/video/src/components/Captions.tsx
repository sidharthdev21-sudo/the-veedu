import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, T, W, alpha, sans } from "../theme";
import type { Cue } from "../captions";

// "The Veedu" is always terracotta (~3.7:1 on the dark caption box; fine for large bold text).
const withVeedu = (t: string) =>
  t.split("The Veedu").flatMap((p, i) => (i === 0 ? [p] : [<span key={i} style={{ color: C.terracotta, fontWeight: 800 }}>The Veedu</span>, p]));

// Burned-in captions, one cue at a time, anchored to the bottom of the safe area.
export const Captions: React.FC<{ cues: Cue[]; bottom: number; width?: number; fontSize?: number }> = ({
  cues, bottom, width = 1560, fontSize = T.body + 2,
}) => {
  const frame = useCurrentFrame();
  const cue = cues.find((c) => frame >= c.startFrame && frame < c.endFrame);
  if (!cue) return null;
  const o = interpolate(frame, [cue.startFrame, cue.startFrame + 4, cue.endFrame - 3, cue.endFrame], [0, 1, 1, 0], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  return (
    <div style={{ position: "absolute", left: 0, width: "100%", bottom, display: "flex", justifyContent: "center", opacity: o }}>
      <div style={{
        maxWidth: Math.min(width, W - 192), background: alpha(C.ink, 0.86), color: C.cream, fontFamily: sans,
        fontWeight: 600, fontSize, lineHeight: 1.3, padding: "10px 26px", borderRadius: 12, textAlign: "center",
      }}>
        {withVeedu(cue.text)}
      </div>
    </div>
  );
};
