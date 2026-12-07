// The 21 Backwater Route scenes, in order. Each receives its timing and voiceover beats through Ctx.
import React from "react";
import { S01Hook, S02Meet, S03Route, S04Pulse, S05Season, S06Sizing } from "./scenes-a";
import { S07Pestel, S08Porter, S09Customers, S10Landscape, S11Matrix, S12Features } from "./scenes-b";
import { S13Positioning, S14Canvas, S15Swot, S16Tows, S17Beachhead, S18Kpi, S19Risks, S20Outro, S21Sources } from "./scenes-c";
import type { HookVariant } from "../vo";

export const ROUTE_SCENES: React.FC<{ hook: HookVariant }>[] = [
  S01Hook, S02Meet, S03Route, S04Pulse, S05Season, S06Sizing, S07Pestel, S08Porter, S09Customers, S10Landscape, S11Matrix,
  S12Features, S13Positioning, S14Canvas, S15Swot, S16Tows, S17Beachhead, S18Kpi, S19Risks, S20Outro, S21Sources,
];
