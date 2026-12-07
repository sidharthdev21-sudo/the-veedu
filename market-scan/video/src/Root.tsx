import React from "react";
import { Composition } from "remotion";
import { VeeduMarketScan, calculateVeeduMetadata } from "./VeeduMarketScan";
import { buildTimeline, totalFrames } from "./timeline";
import { FPS, H, W } from "./theme";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="VeeduMarketScan"
        component={VeeduMarketScan}
        durationInFrames={totalFrames(buildTimeline())}
        fps={FPS}
        width={W}
        height={H}
        defaultProps={{ showCaptions: true }}
        calculateMetadata={calculateVeeduMetadata}
      />
    </>
  );
};
