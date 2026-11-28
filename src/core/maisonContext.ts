import { createContext } from "react";
import type { ChapterId, MaisonTheme, WatchFinishId } from "./horologyCatalog";

export interface MaisonStateContextValue {
  activeChapterId: ChapterId;
  setActiveChapterId: (chapterId: ChapterId) => void;
  activeTheme: MaisonTheme;
  setActiveTheme: (theme: MaisonTheme) => void;
  scrollPercent: number;
  setScrollPercent: (pct: number) => void;
  activeFinish: WatchFinishId;
  setActiveFinish: (finish: WatchFinishId) => void;
  selectedLayerId: string;
  setSelectedLayerId: (layerId: string) => void;
  activeHotspotId: string | null;
  setActiveHotspotId: (hotspotId: string | null) => void;
  atelierCasebackFlip: boolean;
  setAtelierCasebackFlip: (flipped: boolean) => void;
  atelierExploded: boolean;
  setAtelierExploded: (exploded: boolean) => void;
  orbitResetToken: number;
  triggerOrbitReset: () => void;
  allocationDrawerOpen: boolean;
  setAllocationDrawerOpen: (open: boolean) => void;
  modelReady: boolean;
  setModelReady: (ready: boolean) => void;
  hdrReady: boolean;
  setHdrReady: (ready: boolean) => void;
  sceneCompiled: boolean;
  setSceneCompiled: (compiled: boolean) => void;
  scrollToChapter: (chapterId: ChapterId, options?: { layerId?: string }) => void;
  registerScrollHandler: (handler: (chapterId: ChapterId) => void) => void;
}

export const MaisonStateContext = createContext<MaisonStateContextValue | null>(null);
