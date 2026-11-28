import { useMaisonState } from "@/core/useMaisonState";

export const ContainerGridOverlay = () => {
  const { activeChapterId, activeTheme } = useMaisonState();

  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden theme-transition-surface"
      data-grid-theme={activeTheme}
      aria-hidden="true"
    >
      {/* Chiaroscuro ambient vignette + restrained sapphire edge refraction */}
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{
          background:
            "radial-gradient(circle at 50% 44%, var(--color-ambient-warm) 0%, transparent 56%), radial-gradient(circle at 72% 24%, var(--color-ambient-radial) 0%, transparent 48%)",
        }}
      />

      {/* Left and right architectural container guide rails */}
      <div className="container-guide-rail container-guide-rail--left" />
      <div className="container-guide-rail container-guide-rail--right" />

      {/* Center vertical datum on Showcase & Atelier */}
      {(activeChapterId === "showcase" || activeChapterId === "atelier") && (
        <div
          className="fixed top-[4.5rem] bottom-12 left-1/2 w-px -translate-x-1/2 hidden lg:block transition-colors duration-700"
          style={{ backgroundColor: "var(--color-border-hairline)", opacity: 0.4 }}
        />
      )}

      {/* Horizontal structural perimeter intersections */}
      <div className="fixed inset-x-0 top-[4.5rem] bottom-12 pointer-events-none">
        <div className="horology-container relative h-full">
          <span className="corner-square-mark corner-square-mark--tl" />
          <span className="corner-square-mark corner-square-mark--tr" />
          <span className="corner-square-mark corner-square-mark--bl" />
          <span className="corner-square-mark corner-square-mark--br" />
        </div>
      </div>
    </div>
  );
};
