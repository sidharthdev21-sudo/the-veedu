import React from "react";
import { AbsoluteFill, CalculateMetadataFunction, Series, getStaticFiles, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { Input, ALL_FORMATS, UrlSource } from "mediabunny";
import { SceneTiming, VO_LEAD_IN, buildTimeline } from "../timeline";
import { totalFrames } from "../timeline";
import { SCRIPT_P2 } from "../script";
import { Ctx, RouteCtx } from "../route/Shell";
import { RouteCaptions } from "../route/ui";
import { allVoCues, blockStarts, voCues } from "../vo";
import { color, STOPS_P2 } from "../design/tokens";
import { PART2_SCENES } from "./scenes";

export type Part2Props = { showCaptions: boolean; timeline?: SceneTiming[]; voFiles?: Record<number, string> };
export const voPathP2 = (n: number) => `voiceover/part2/scene-${String(n).padStart(2, "0")}.mp3`;
export const P2_ROUTE = { stops: STOPS_P2, last: 17, soWhatLabel: "What we build:" };

export const calculatePart2Metadata: CalculateMetadataFunction<Part2Props> = async ({ props }) => {
  const files = new Set(getStaticFiles().map((f) => f.name));
  const audio: Record<number, number> = {};
  const voFiles: Record<number, string> = {};
  for (let n = 1; n <= PART2_SCENES.length; n++) {
    const p = voPathP2(n);
    if (files.has(p)) {
      const input = new Input({ formats: ALL_FORMATS, source: new UrlSource(staticFile(p)) });
      audio[n] = await input.computeDuration();
      voFiles[n] = p;
    }
  }
  const timeline = buildTimeline(audio, SCRIPT_P2);
  return { durationInFrames: totalFrames(timeline), props: { ...props, timeline, voFiles } };
};

export const VeeduSolutionDesign: React.FC<Part2Props> = ({ showCaptions, timeline: tl, voFiles = {} }) => {
  const timeline = tl ?? buildTimeline({}, SCRIPT_P2);
  const cues = allVoCues(timeline);
  return (
    <RouteCtx.Provider value={P2_ROUTE}>
      <AbsoluteFill style={{ background: color.cream }}>
        <Series>
          {timeline.map((t, i) => {
            const Scene = PART2_SCENES[i];
            const sec = t.audioSec ?? t.voFrames / 30;
            const ctx = { n: t.n, dur: t.durationInFrames, lead: VO_LEAD_IN, voEnd: VO_LEAD_IN + t.voFrames, cues: voCues(t.voKey, sec), blockStarts: blockStarts(t.voKey, sec) };
            return (
              <Series.Sequence key={t.key} name={`${String(t.n).padStart(2, "0")} ${t.key}`} durationInFrames={t.durationInFrames}>
                <Ctx.Provider value={ctx}><Scene /></Ctx.Provider>
                {voFiles[t.n] ? <Audio src={staticFile(voFiles[t.n])} from={VO_LEAD_IN} /> : null}
              </Series.Sequence>
            );
          })}
        </Series>
        {showCaptions ? <RouteCaptions cues={cues} /> : null}
      </AbsoluteFill>
    </RouteCtx.Provider>
  );
};
