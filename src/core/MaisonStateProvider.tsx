import { useCallback, useMemo, useRef, useState, type ReactNode } from "react";
import { CALIBRE_LAYERS, type ChapterId, type MaisonTheme, type WatchFinishId } from "./horologyCatalog";
import { MaisonStateContext, type MaisonStateContextValue } from "./maisonContext";
import {
  setFocusedLayer,
  setTelemetryAtelierControls,
  setUserLayerOverride,
} from "./stageScrollTelemetry";

export const MaisonStateProvider = ({ children }: { children: ReactNode }) => {
  const [activeChapterId, setActiveChapterIdState] = useState<ChapterId>("showcase");
  const [activeTheme, setActiveTheme] = useState<MaisonTheme>("obsidian");
  const [scrollPercent, setScrollPercent] = useState<number>(0);
  const [activeFinish, setActiveFinish] = useState<WatchFinishId>("obsidian-titanium");
  const [selectedLayerId, setSelectedLayerId] = useState<string>(
    CALIBRE_LAYERS[4]?.id ?? "dial",
  );
  const [activeHotspotId, setActiveHotspotId] = useState<string | null>(null);

  const [atelierCasebackFlip, setAtelierCasebackFlipState] = useState(false);
  const [atelierExploded, setAtelierExplodedState] = useState(false);
  const [orbitResetToken, setOrbitResetToken] = useState(0);
  const [allocationDrawerOpen, setAllocationDrawerOpen] = useState(false);

  const [modelReady, setModelReady] = useState(false);
  const [hdrReady, setHdrReady] = useState(false);
  const [sceneCompiled, setSceneCompiled] = useState(false);

  const scrollHandlerRef = useRef<((chapterId: ChapterId) => void) | null>(null);

  const setActiveChapterId = useCallback((chapterId: ChapterId) => {
    setActiveChapterIdState(chapterId);
    if (chapterId !== "atelier") {
      setAtelierCasebackFlipState(false);
      setAtelierExplodedState(false);
      setTelemetryAtelierControls(false, false);
    }
  }, []);

  const setAtelierCasebackFlip = useCallback(
    (flipped: boolean) => {
      setAtelierCasebackFlipState(flipped);
      setTelemetryAtelierControls(flipped, atelierExploded);
    },
    [atelierExploded],
  );

  const setAtelierExploded = useCallback(
    (exploded: boolean) => {
      setAtelierExplodedState(exploded);
      setTelemetryAtelierControls(atelierCasebackFlip, exploded);
    },
    [atelierCasebackFlip],
  );

  const triggerOrbitReset = useCallback(() => {
    setAtelierCasebackFlipState(false);
    setAtelierExplodedState(false);
    setTelemetryAtelierControls(false, false);
    setOrbitResetToken((prev) => prev + 1);
  }, []);

  const registerScrollHandler = useCallback((handler: (chapterId: ChapterId) => void) => {
    scrollHandlerRef.current = handler;
  }, []);

  const scrollToChapter = useCallback(
    (chapterId: ChapterId, options?: { layerId?: string }) => {
      if (options?.layerId) {
        setUserLayerOverride(true);
        setFocusedLayer(options.layerId);
        setSelectedLayerId(options.layerId);
      }
      if (scrollHandlerRef.current) {
        scrollHandlerRef.current(chapterId);
        return;
      }
      const target = document.getElementById(chapterId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    },
    [],
  );

  const value = useMemo<MaisonStateContextValue>(
    () => ({
      activeChapterId,
      setActiveChapterId,
      activeTheme,
      setActiveTheme,
      scrollPercent,
      setScrollPercent,
      activeFinish,
      setActiveFinish,
      selectedLayerId,
      setSelectedLayerId,
      activeHotspotId,
      setActiveHotspotId,
      atelierCasebackFlip,
      setAtelierCasebackFlip,
      atelierExploded,
      setAtelierExploded,
      orbitResetToken,
      triggerOrbitReset,
      allocationDrawerOpen,
      setAllocationDrawerOpen,
      modelReady,
      setModelReady,
      hdrReady,
      setHdrReady,
      sceneCompiled,
      setSceneCompiled,
      scrollToChapter,
      registerScrollHandler,
    }),
    [
      activeChapterId,
      setActiveChapterId,
      activeTheme,
      scrollPercent,
      activeFinish,
      selectedLayerId,
      activeHotspotId,
      atelierCasebackFlip,
      setAtelierCasebackFlip,
      atelierExploded,
      setAtelierExploded,
      orbitResetToken,
      triggerOrbitReset,
      allocationDrawerOpen,
      modelReady,
      hdrReady,
      sceneCompiled,
      scrollToChapter,
      registerScrollHandler,
    ],
  );

  return <MaisonStateContext.Provider value={value}>{children}</MaisonStateContext.Provider>;
};
