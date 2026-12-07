import React from "react";
import { AbsoluteFill } from "remotion";
import { C, T, alpha, sans, serif } from "./theme";
import { KeralaBackdrop } from "./components/Backdrop";
import { KasavuRule, Wordmark } from "./components/core";
import { TwoByTwoMap } from "./components/charts";
import { COMPACT_POSITIONS } from "./scenes/s13-16";

// Thumbnail: the positioning map (Scene 13) with the title.
// A Still renders frame 0, so the map timings are set in the past: fully drawn.
export const Thumbnail: React.FC = () => (
  <AbsoluteFill>
    <KeralaBackdrop />
    <div style={{ position: "absolute", left: 96, top: 150, width: 720 }}>
      <Wordmark scale={0.9} />
      <div style={{ marginTop: 40 }}><KasavuRule width={520} /></div>
      <div style={{ fontFamily: serif, fontSize: 92, fontWeight: 600, lineHeight: 1.02, color: C.ink, marginTop: 40 }}>
        Kerala Homestay Market Scan
      </div>
      <div style={{ fontFamily: sans, fontSize: T.body, color: alpha(C.ink, 0.72), marginTop: 26, lineHeight: 1.35 }}>
        PESTEL · Five Forces · TAM/SAM/SOM · competitor map · strategy canvas · beachhead
      </div>
      <div style={{ fontFamily: sans, fontSize: T.small, fontWeight: 700, color: C.teal, marginTop: 30 }}>Product case study by Sid</div>
    </div>
    <div style={{ position: "absolute", left: 880, top: 170, padding: 28, background: "#FFFFFF", borderRadius: 24, boxShadow: `0 10px 40px ${alpha(C.ink, 0.08)}` }}>
        <TwoByTwoMap width={880} height={640} points={COMPACT_POSITIONS} start={-400} glowAt={-300} glowRect={[7.5, 7.9, 10, 10]}
          xAxis={["Generic", "Kerala-specialised"]} yAxis={["Transactional", "Authentic home"]} />
    </div>
  </AbsoluteFill>
);
