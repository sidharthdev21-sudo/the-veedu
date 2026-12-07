import React from "react";
import { Composition, Still } from "remotion";
import { VeeduMarketScan, calculateVeeduMetadata } from "./VeeduMarketScan";
import { VeeduMarketScanReel, calculateReelMetadata, reelDefaultFrames, RW, RH } from "./reel/Reel";
import { Thumbnail } from "./Thumbnail";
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
      <Composition
        id="VeeduMarketScanReel"
        component={VeeduMarketScanReel}
        durationInFrames={reelDefaultFrames()}
        fps={FPS}
        width={RW}
        height={RH}
        defaultProps={{ showCaptions: true }}
        calculateMetadata={calculateReelMetadata}
      />
      <Still id="VeeduThumbnail" component={Thumbnail} width={W} height={H} />
    </>
  );
};
