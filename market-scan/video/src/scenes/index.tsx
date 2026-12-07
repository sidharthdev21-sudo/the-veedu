import React from "react";
import { AbsoluteFill } from "remotion";
import { SCRIPT } from "../script";
import { C, serif } from "../theme";
import { SceneFrame } from "../components/core";
import { S01Hook, S02Meet, S03Roadmap, S04Pulse, SceneProps } from "./s01-04";
import { S05Season, S06Sizing, S07Pestel, S08Porter } from "./s05-08";
import { S09Customers, S10Landscape, S11Matrix, S12Features } from "./s09-12";

const Placeholder = (n: number): React.FC<SceneProps> => {
  const P: React.FC<SceneProps> = ({ dur }) => (
    <SceneFrame dur={dur} full>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", fontFamily: serif, fontSize: 80, color: C.mist }}>
        {n}. {SCRIPT[n - 1].title}
      </AbsoluteFill>
    </SceneFrame>
  );
  return P;
};

export const SCENES: React.FC<SceneProps>[] = [
  S01Hook, S02Meet, S03Roadmap, S04Pulse, S05Season, S06Sizing, S07Pestel, S08Porter,
  S09Customers, S10Landscape, S11Matrix, S12Features,
  ...Array.from({ length: 9 }, (_, i) => Placeholder(i + 13)),
];
