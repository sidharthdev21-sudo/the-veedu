import React from "react";
import { Composition, Still } from "remotion";
import { VeeduMarketScan, calculateVeeduMetadata } from "./VeeduMarketScan";
import { VeeduMarketScanReel, calculateReelMetadata, reelDefaultFrames, RW, RH } from "./reel/Reel";
import { Thumbnail } from "./Thumbnail";
import { WireframeStill, LofiContactSheet, sheetSize } from "./design/Wireframe";
import { ComponentSheet } from "./design/ComponentSheet";
import { ThumbnailA, ThumbnailB } from "./route/Thumbnails";
import { buildTimeline, totalFrames } from "./timeline";
import { scriptFor } from "./script";
import { FPS, H, W } from "./theme";
import { VeeduSolutionDesign, calculatePart2Metadata } from "./part2/Part2";
import { SCRIPT_P2 } from "./script";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="VeeduMarketScan"
        component={VeeduMarketScan}
        durationInFrames={totalFrames(buildTimeline({}, scriptFor("A")))}
        fps={FPS}
        width={W}
        height={H}
        defaultProps={{ showCaptions: true, hookVariant: "A" as const, wireframe: false }}
        calculateMetadata={calculateVeeduMetadata}
      />
      <Composition
        id="VeeduSolutionDesign"
        component={VeeduSolutionDesign}
        durationInFrames={totalFrames(buildTimeline({}, SCRIPT_P2))}
        fps={FPS}
        width={W}
        height={H}
        defaultProps={{ showCaptions: true }}
        calculateMetadata={calculatePart2Metadata}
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
      <Still id="ThumbnailA" component={ThumbnailA} width={W} height={H} />
      <Still id="ThumbnailB" component={ThumbnailB} width={W} height={H} />
      <Still id="DesignWireframe" component={WireframeStill} width={W} height={H} defaultProps={{ id: "s01" }} />
      <Still id="DesignLofiSheet" component={LofiContactSheet} width={sheetSize().width} height={sheetSize().height} />
      <Still id="DesignComponents" component={ComponentSheet} width={W} height={1860} />
    </>
  );
};
