import React, { useMemo } from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Background } from "./components/Background";
import { KaraokeCaption } from "./components/KaraokeCaption";
import { SceneRenderer } from "./scenes/SceneRenderer";
import type { ReelProjectConfig } from "./types/schema";
import { buildAutoCaptions, computeTimeline } from "./utils/timeline";

export type VideoCompositionProps = {
  config: ReelProjectConfig;
};

const SceneFadeWrapper: React.FC<{
  durationInFrames: number;
  fadeFrames: number;
  isFirst: boolean;
  isLast: boolean;
  children: React.ReactNode;
}> = ({ durationInFrames, fadeFrames, isFirst, isLast, children }) => {
  const frame = useCurrentFrame();
  const half = Math.max(4, Math.round(fadeFrames * 0.6));

  const fadeIn = isFirst
    ? 1
    : interpolate(frame, [0, half], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });

  const fadeOut = isLast
    ? 1
    : interpolate(
        frame,
        [durationInFrames - half, durationInFrames],
        [1, 0],
        {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        },
      );

  return (
    <AbsoluteFill style={{ opacity: Math.min(fadeIn, fadeOut) }}>
      {children}
    </AbsoluteFill>
  );
};

export const VideoComposition: React.FC<VideoCompositionProps> = ({
  config,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const { entries } = useMemo(() => computeTimeline(config), [config]);

  // Pick active scene's accent color for the continuous background glow
  const activeEntry =
    entries.find((e) => frame >= e.startFrame && frame < e.endFrame) ??
    entries[entries.length - 1];

  const captions = useMemo(
    () => config.wordCaptions ?? buildAutoCaptions(config, entries),
    [config, entries],
  );

  const hiddenCaptionRanges = useMemo(
    () =>
      entries
        .filter((e) => e.scene.hideCaptions)
        .map((e) => ({
          startSec: e.startFrame / fps,
          endSec: e.endFrame / fps,
        })),
    [entries, fps],
  );

  const bgmBaseVol = config.audio?.bgmVolume ?? 0.16;
  const bgmFadeOutFrames = Math.round((config.audio?.bgmFadeOutSec ?? 2) * fps);

  return (
    <AbsoluteFill>
      {/* Layer 1: Continuous dark grid + floating bokeh + scene-tinted radial glow */}
      <Background accent={activeEntry.scene.accent} theme={config.theme} />

      {/* Layer 2: Sequential dip-to-background fades (zero ghosted overlapping text!) */}
      {entries.map((entry, idx) => (
        <Sequence
          key={entry.scene.id}
          from={entry.startFrame}
          durationInFrames={entry.durationFrames}
        >
          <SceneFadeWrapper
            durationInFrames={entry.durationFrames}
            fadeFrames={config.transitionFrames}
            isFirst={idx === 0}
            isLast={idx === entries.length - 1}
          >
            <SceneRenderer scene={entry.scene} platform={config.platform} />
          </SceneFadeWrapper>
        </Sequence>
      ))}

      {/* Layer 3: Karaoke word-by-word bottom subtitles */}
      <KaraokeCaption
        words={captions}
        safeMode={config.captionSafeMode}
        hiddenRanges={hiddenCaptionRanges}
      />

      {/* Layer 4: Optional Voiceover & BGM audio tracks */}
      {config.audio?.voiceoverSrc && (
        <Audio
          src={config.audio.voiceoverSrc}
          volume={config.audio.voiceoverVolume ?? 1}
        />
      )}

      {config.audio?.bgmSrc && (
        <Audio
          src={config.audio.bgmSrc}
          volume={(f) =>
            interpolate(
              f,
              [durationInFrames - bgmFadeOutFrames, durationInFrames],
              [bgmBaseVol, 0],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
            )
          }
          loop
        />
      )}
    </AbsoluteFill>
  );
};
