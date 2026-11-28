import { useEffect } from "react";
import { AllocationDrawer } from "@/components/AllocationDrawer";
import { BackgroundDisplayStage } from "@/components/BackgroundDisplayStage";
import { ContainerGridOverlay } from "@/components/ContainerGridOverlay";
import { MaisonFooterChrome } from "@/components/MaisonFooterChrome";
import { MaisonHeader } from "@/components/MaisonHeader";
import { MaisonPreloader } from "@/components/MaisonPreloader";
import { getChapterById } from "@/core/horologyCatalog";
import { MaisonStateProvider } from "@/core/MaisonStateProvider";
import { useMaisonState } from "@/core/useMaisonState";
import { useScrollChoreography } from "@/core/useScrollChoreography";
import { AtelierPage } from "@/pages/AtelierPage";
import { CalibrePage } from "@/pages/CalibrePage";
import { MaterialsPage } from "@/pages/MaterialsPage";
import { ShowcasePage } from "@/pages/ShowcasePage";
import { PersistentWatchStage } from "@/scene/PersistentWatchStage";

const MaisonShell = () => {
  const { activeChapterId, activeTheme } = useMaisonState();
  const chapter = getChapterById(activeChapterId);

  useScrollChoreography();

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", activeTheme);
    document.title = `VALENCOURT GENÈVE — ${chapter.title}`;
  }, [activeTheme, chapter.title]);

  return (
    <div className="horology-grid-shell theme-transition-surface" data-theme={activeTheme}>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:text-xs focus:uppercase focus:tracking-widest"
        style={{
          backgroundColor: "var(--color-bg-elevated)",
          color: "var(--color-text-primary)",
          border: "1px solid var(--color-border-strong)",
        }}
      >
        Skip to content
      </a>

      {/* Layer z-0: Structural architectural grid & chiaroscuro backdrop */}
      <ContainerGridOverlay />

      {/* Layer z-10: Subtle editorial display typography behind the 3D stage */}
      <BackgroundDisplayStage />

      {/* Layer z-20: Single persistent WebGL <canvas> responding continuously to scroll */}
      <PersistentWatchStage />

      {/* Layer z-40: Fixed architectural header */}
      <MaisonHeader />

      {/* Layer z-30: Continuous 4-chapter vertical scroll experience */}
      <main id="main-content" tabIndex={-1} className="relative z-30 pointer-events-none outline-none">
        <ShowcasePage />
        <CalibrePage />
        <MaterialsPage />
        <AtelierPage />
      </main>

      {/* Layer z-40: Fixed bottom coordinates & chapter progression */}
      <MaisonFooterChrome />

      {/* Layer z-50: Restrained HDRI + GLB preloader & private allocation drawer */}
      <AllocationDrawer />
      <MaisonPreloader />
    </div>
  );
};

export function App() {
  return (
    <MaisonStateProvider>
      <MaisonShell />
    </MaisonStateProvider>
  );
}

export default App;
