import type { ChapterId } from "./horologyCatalog";

export interface StageScrollTelemetry {
  totalProgress: number;
  showcaseProgress: number;
  calibreProgress: number;
  materialsProgress: number;
  atelierProgress: number;
  activeChapterId: ChapterId;
  userSelectedLayerOverride: boolean;
  focusedHotspotId: string | null;
  focusedLayerId: string | null;
  atelierCasebackFlip: boolean;
  atelierExploded: boolean;
}

export const stageScrollTelemetry: StageScrollTelemetry = {
  totalProgress: 0,
  showcaseProgress: 0,
  calibreProgress: 0,
  materialsProgress: 0,
  atelierProgress: 0,
  activeChapterId: "showcase",
  userSelectedLayerOverride: false,
  focusedHotspotId: null,
  focusedLayerId: null,
  atelierCasebackFlip: false,
  atelierExploded: false,
};

export const setUserLayerOverride = (active: boolean) => {
  stageScrollTelemetry.userSelectedLayerOverride = active;
};

export const setFocusedHotspot = (hotspotId: string | null) => {
  stageScrollTelemetry.focusedHotspotId = hotspotId;
};

export const setFocusedLayer = (layerId: string | null) => {
  stageScrollTelemetry.focusedLayerId = layerId;
};

export const setTelemetryAtelierControls = (flipped: boolean, exploded: boolean) => {
  stageScrollTelemetry.atelierCasebackFlip = flipped;
  stageScrollTelemetry.atelierExploded = exploded;
};
