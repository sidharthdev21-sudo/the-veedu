import React from "react";
import { AbsoluteFill, CalculateMetadataFunction, Series, getStaticFiles, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { Input, ALL_FORMATS, UrlSource } from "mediabunny";
import { KeralaBackdrop } from "./components/Backdrop";
import { Captions } from "./components/Captions";
import { allCues } from "./captions";
import { SceneTiming, VO_LEAD_IN, buildTimeline, totalFrames } from "./timeline";
import { SCENES } from "./scenes";
import { SAFE } from "./theme";
import { WireframeScene, wireframeFor } from "./design/Wireframe";

export type VeeduProps = {
  showCaptions: boolean;
  /** Gate 1: render every scene as a grey low-fidelity wireframe (no colour, no motion). */
  wireframe?: boolean;
  timeline?: SceneTiming[];
  voFiles?: Record<number, string>;
  music?: string | null;
};

export const voPath = (n: number) => `voiceover/scene-${String(n).padStart(2, "0")}.mp3`;

const audioDuration = async (src: string) => {
  const input = new Input({ formats: ALL_FORMATS, source: new UrlSource(src) });
  return input.computeDuration();
};

// If Sid's voiceover files exist in public/voiceover/, scene durations follow the audio.
export const calculateVeeduMetadata: CalculateMetadataFunction<VeeduProps> = async ({ props }) => {
  const files = new Set(getStaticFiles().map((f) => f.name));
  const audio: Record<number, number> = {};
  const voFiles: Record<number, string> = {};
  for (let n = 1; n <= SCENES.length; n++) {
    const p = voPath(n);
    if (files.has(p)) {
      audio[n] = await audioDuration(staticFile(p));
      voFiles[n] = p;
    }
  }
  const timeline = buildTimeline(audio);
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

export const VeeduMarketScan: React.FC<VeeduProps> = ({ showCaptions, wireframe = false, timeline: tl, voFiles = {}, music }) => {
  const timeline = tl ?? buildTimeline();
  const cues = allCues(timeline);
  let acc = 0;
  const voWindows: [number, number][] = timeline.map((t) => {
    const w: [number, number] = [acc + VO_LEAD_IN, acc + VO_LEAD_IN + t.voFrames];
    acc += t.durationInFrames;
    return w;
  });
  return (
    <AbsoluteFill>
      <KeralaBackdrop />
      <Series>
        {timeline.map((t, i) => {
          const Scene = SCENES[i];
          return (
            <Series.Sequence key={t.key} name={`${String(t.n).padStart(2, "0")} ${t.key}`} durationInFrames={t.durationInFrames}>
              {wireframe ? <WireframeScene w={wireframeFor(t.n)} /> : <Scene dur={t.durationInFrames} />}
              {voFiles[t.n] ? <Audio src={staticFile(voFiles[t.n])} from={VO_LEAD_IN} /> : null}
            </Series.Sequence>
          );
        })}
      </Series>
      {music ? <Music src={music} voWindows={Object.keys(voFiles).length ? voWindows : []} /> : null}
      {showCaptions && !wireframe ? <Captions cues={cues} bottom={SAFE} /> : null}
    </AbsoluteFill>
  );
};
