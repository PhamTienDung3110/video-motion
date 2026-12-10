import React from "react";
import type { PlatformType, SceneConfig } from "../types/schema";
import { ClassificationScene } from "./ClassificationScene";
import {
  BigStatScene,
  ChecklistScene,
  ListItemScene,
  QuizScene,
  QuoteScene,
  SplitCompareScene,
  TitleHookScene,
} from "./FormatScenes";
import {
  BarChartScene,
  CarouselScene,
  ChatScene,
  ProductSaleScene,
  StageScene,
  TextStoryScene,
  ThisOrThatScene,
  TierListScene,
  TimelineScene,
} from "./FormatScenes2";
import { ArchiveFactScene, FigureProfileScene, MapStoryScene, OnThisDayScene } from "./HistoryScenes";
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
    case "on-this-day":
      return <OnThisDayScene scene={scene} />;
    case "map-story":
      return <MapStoryScene scene={scene} />;
    case "figure-profile":
      return <FigureProfileScene scene={scene} />;
    case "archive-fact":
      return <ArchiveFactScene scene={scene} />;
    case "chat":
      return <ChatScene scene={scene} />;
    case "tier-list":
      return <TierListScene scene={scene} />;
    case "this-or-that":
      return <ThisOrThatScene scene={scene} />;
    case "timeline":
      return <TimelineScene scene={scene} />;
    case "stage":
      return <StageScene scene={scene} />;
    case "text-story":
      return <TextStoryScene scene={scene} />;
    case "bar-chart":
      return <BarChartScene scene={scene} />;
    case "carousel":
      return <CarouselScene scene={scene} />;
    case "product-sale":
      return <ProductSaleScene scene={scene} />;
    case "title-hook":
      return <TitleHookScene scene={scene} />;
    case "list-item":
      return <ListItemScene scene={scene} />;
    case "quote":
      return <QuoteScene scene={scene} />;
    case "split-compare":
      return <SplitCompareScene scene={scene} />;
    case "quiz":
      return <QuizScene scene={scene} />;
    case "big-stat":
      return <BigStatScene scene={scene} />;
    case "checklist":
      return <ChecklistScene scene={scene} />;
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
