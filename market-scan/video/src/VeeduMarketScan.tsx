import React from "react";
import { AbsoluteFill, CalculateMetadataFunction, Series, getStaticFiles, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { Input, ALL_FORMATS, UrlSource } from "mediabunny";
import { SceneTiming, VO_LEAD_IN, buildTimeline, totalFrames } from "./timeline";
import { scriptFor } from "./script";
import { ROUTE_SCENES } from "./route";
import { Ctx } from "./route/Shell";
import { RouteCaptions } from "./route/ui";
import { HookVariant, allVoCues, blockStarts, voCues } from "./vo";
import { color } from "./design/tokens";
import { WireframeScene, wireframeFor } from "./design/Wireframe";

export type VeeduProps = {
  showCaptions: boolean;
  /** A/B test of the opening: "A" leads with the 25.9M number, "B" with the question. */
  hookVariant: HookVariant;
  /** Gate 1: render every scene as a grey low-fidelity wireframe (no colour, no motion). */
  wireframe?: boolean;
  timeline?: SceneTiming[];
  voFiles?: Record<number, string>;
  music?: string | null;
};

export const voPath = (n: number, hook: HookVariant = "A") =>
  `voiceover/scene-${String(n).padStart(2, "0")}${n === 1 && hook === "B" ? "b" : ""}.mp3`;

const audioDuration = async (src: string) => {
  const input = new Input({ formats: ALL_FORMATS, source: new UrlSource(src) });
  return input.computeDuration();
};

// The voiceover sets the runtime: scene lengths follow public/voiceover/scene-NN.mp3 (scene-01b.mp3 for Hook B).
export const calculateVeeduMetadata: CalculateMetadataFunction<VeeduProps> = async ({ props }) => {
  const hook = props.hookVariant ?? "A";
  const files = new Set(getStaticFiles().map((f) => f.name));
  const audio: Record<number, number> = {};
  const voFiles: Record<number, string> = {};
  for (let n = 1; n <= ROUTE_SCENES.length; n++) {
    const p = voPath(n, hook);
    if (files.has(p)) {
      audio[n] = await audioDuration(staticFile(p));
      voFiles[n] = p;
    }
  }
  const timeline = buildTimeline(audio, scriptFor(hook));
  return {
    durationInFrames: totalFrames(timeline),
    props: { ...props, timeline, voFiles, music: files.has("music.mp3") ? "music.mp3" : null },
  };
};

// Background music at ~0.12, ducked under the voiceover windows.
const Music: React.FC<{ src: string; voWindows: [number, number][] }> = ({ src, voWindows }) => {
  const frame = useCurrentFrame();
  const duck = voWindows.some(([a, b]) => frame >= a - 10 && frame <= b + 10);
  const fade = interpolate(frame, [0, 30], [0, 1], { extrapolateRight: "clamp" });
  return <Audio src={staticFile(src)} loop volume={(duck ? 0.05 : 0.12) * fade} />;
};

export const VeeduMarketScan: React.FC<VeeduProps> = ({ showCaptions, hookVariant = "A", wireframe = false, timeline: tl, voFiles = {}, music }) => {
  const timeline = tl ?? buildTimeline({}, scriptFor(hookVariant));
  const cues = allVoCues(timeline);
  let acc = 0;
  const voWindows: [number, number][] = timeline.map((t) => {
    const w: [number, number] = [acc + VO_LEAD_IN, acc + VO_LEAD_IN + t.voFrames];
    acc += t.durationInFrames;
    return w;
  });
  return (
    <AbsoluteFill style={{ background: color.cream }}>
      <Series>
        {timeline.map((t, i) => {
          const Scene = ROUTE_SCENES[i];
          const sec = t.audioSec ?? t.voFrames / 30;
          const ctx = { n: t.n, dur: t.durationInFrames, lead: VO_LEAD_IN, voEnd: VO_LEAD_IN + t.voFrames, cues: voCues(t.voKey, sec), blockStarts: blockStarts(t.voKey, sec) };
          return (
            <Series.Sequence key={t.key} name={`${String(t.n).padStart(2, "0")} ${t.key}`} durationInFrames={t.durationInFrames}>
              <Ctx.Provider value={ctx}>{wireframe ? <WireframeScene w={wireframeFor(t.n)} /> : <Scene hook={hookVariant} />}</Ctx.Provider>
              {voFiles[t.n] ? <Audio src={staticFile(voFiles[t.n])} from={VO_LEAD_IN} /> : null}
            </Series.Sequence>
          );
        })}
      </Series>
      {music ? <Music src={music} voWindows={Object.keys(voFiles).length ? voWindows : []} /> : null}
      {showCaptions && !wireframe ? <RouteCaptions cues={cues} /> : null}
    </AbsoluteFill>
  );
};
