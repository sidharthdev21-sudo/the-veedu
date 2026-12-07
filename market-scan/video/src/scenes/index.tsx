import React from "react";
import { S01Hook, S02Meet, S03Roadmap, S04Pulse, SceneProps } from "./s01-04";
import { S05Season, S06Sizing, S07Pestel, S08Porter } from "./s05-08";
import { S09Customers, S10Landscape, S11Matrix, S12Features } from "./s09-12";
import { S13Positioning, S14Canvas, S15Swot, S16Tows } from "./s13-16";
import { S17Beachhead, S18Kpi, S19Risks, S20Outro, S21Sources } from "./s17-21";

// Order must match SCRIPT in src/script.ts.
export const SCENES: React.FC<SceneProps>[] = [
  S01Hook, S02Meet, S03Roadmap, S04Pulse, S05Season, S06Sizing, S07Pestel, S08Porter,
  S09Customers, S10Landscape, S11Matrix, S12Features, S13Positioning, S14Canvas, S15Swot, S16Tows,
  S17Beachhead, S18Kpi, S19Risks, S20Outro, S21Sources,
];
