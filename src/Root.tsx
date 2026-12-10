import React from "react";
import { Composition } from "remotion";
import { AWS_S3_REEL_CONFIG } from "./config/awsS3Reel";
import { SAMPLE_REEL_CONFIG } from "./config/sampleReel";
import { LAYOUT } from "./theme/tokens";
import { computeTimeline } from "./utils/timeline";
import { VideoComposition, type VideoCompositionProps } from "./VideoComposition";

const defaultTimeline = computeTimeline(SAMPLE_REEL_CONFIG);
const awsS3Timeline = computeTimeline(AWS_S3_REEL_CONFIG);

const facebookConfig = {
  ...SAMPLE_REEL_CONFIG,
  platform: "facebook" as const,
  captionSafeMode: "reel-safe" as const,
};

const youtubeConfig = {
  ...SAMPLE_REEL_CONFIG,
  platform: "youtube" as const,
  captionSafeMode: "classic" as const,
};

const awsS3YoutubeConfig = {
  ...AWS_S3_REEL_CONFIG,
  platform: "youtube" as const,
  captionSafeMode: "classic" as const,
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Studio app: config (scenes + audio + captions) is passed in via inputProps */}
      <Composition
        id="DynamicReel"
        component={VideoComposition}
        durationInFrames={defaultTimeline.totalFrames}
        fps={SAMPLE_REEL_CONFIG.fps}
        width={LAYOUT.width}
        height={LAYOUT.height}
        defaultProps={{ config: SAMPLE_REEL_CONFIG } as VideoCompositionProps}
        calculateMetadata={({ props }) => ({
          durationInFrames: computeTimeline(props.config).totalFrames,
          fps: props.config.fps,
        })}
      />

      {/* AWS SAA-C03 Chuyên đề 01: Amazon S3 & S3 Glacier (2026) */}
      <Composition
        id="AwsS3Reel"
        component={VideoComposition}
        durationInFrames={awsS3Timeline.totalFrames}
        fps={AWS_S3_REEL_CONFIG.fps}
        width={LAYOUT.width}
        height={LAYOUT.height}
        defaultProps={{ config: AWS_S3_REEL_CONFIG }}
      />

      <Composition
        id="AwsS3Reel-YouTube"
        component={VideoComposition}
        durationInFrames={awsS3Timeline.totalFrames}
        fps={awsS3YoutubeConfig.fps}
        width={LAYOUT.width}
        height={LAYOUT.height}
        defaultProps={{ config: awsS3YoutubeConfig }}
      />

      {/* Original template demo compositions */}
      <Composition
        id="TechReel"
        component={VideoComposition}
        durationInFrames={defaultTimeline.totalFrames}
        fps={SAMPLE_REEL_CONFIG.fps}
        width={LAYOUT.width}
        height={LAYOUT.height}
        defaultProps={{ config: SAMPLE_REEL_CONFIG }}
      />

      <Composition
        id="TechReel-Facebook"
        component={VideoComposition}
        durationInFrames={defaultTimeline.totalFrames}
        fps={facebookConfig.fps}
        width={LAYOUT.width}
        height={LAYOUT.height}
        defaultProps={{ config: facebookConfig }}
      />

      <Composition
        id="TechReel-YouTube"
        component={VideoComposition}
        durationInFrames={defaultTimeline.totalFrames}
        fps={youtubeConfig.fps}
        width={LAYOUT.width}
        height={LAYOUT.height}
        defaultProps={{ config: youtubeConfig }}
      />
    </>
  );
};
