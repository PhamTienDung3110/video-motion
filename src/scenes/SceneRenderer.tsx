import React from "react";
import type { PlatformType, SceneConfig } from "../types/schema";
import { ClassificationScene } from "./ClassificationScene";
import { CtaOutroScene } from "./CtaOutroScene";
import { HookPlayerScene } from "./HookPlayerScene";
import { InfoCardsScene } from "./InfoCardsScene";
import { RecapSaveScene } from "./RecapSaveScene";
import { ShowcaseZoomScene } from "./ShowcaseZoomScene";
import { TerminalScene } from "./TerminalScene";
import { WarningStampScene } from "./WarningStampScene";

export const SceneRenderer: React.FC<{
  scene: SceneConfig;
  platform: PlatformType;
}> = ({ scene, platform }) => {
  switch (scene.type) {
    case "hook-player":
      return <HookPlayerScene scene={scene} />;
    case "showcase-zoom":
      return <ShowcaseZoomScene scene={scene} />;
    case "classification":
      return <ClassificationScene scene={scene} />;
    case "terminal":
      return <TerminalScene scene={scene} />;
    case "info-cards":
      return <InfoCardsScene scene={scene} />;
    case "warning-stamp":
      return <WarningStampScene scene={scene} />;
    case "recap-save":
      return <RecapSaveScene scene={scene} />;
    case "cta-outro":
      return <CtaOutroScene scene={scene} platform={platform} />;
  }
};
