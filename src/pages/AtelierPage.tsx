import { Layers, RotateCcw, RotateCw } from "lucide-react";
import { ATELIER_SPECS, getFinishById, WATCH_FINISHES } from "@/core/horologyCatalog";
import { useMaisonState } from "@/core/useMaisonState";

export const AtelierPage = () => {
  const {
    activeFinish,
    setActiveFinish,
    atelierCasebackFlip,
    setAtelierCasebackFlip,
    atelierExploded,
    setAtelierExploded,
    triggerOrbitReset,
    setAllocationDrawerOpen,
  } = useMaisonState();

  const leftSpecs = ATELIER_SPECS.filter((item) => item.side === "left");
  const rightSpecs = ATELIER_SPECS.filter((item) => item.side === "right");
  const currentFinish = getFinishById(activeFinish);
  const hasActiveInspectionState = atelierCasebackFlip || atelierExploded;

  return (
    <section
      id="atelier"
      className="relative min-h-dvh pt-[4.5rem] pb-14 flex flex-col justify-between pointer-events-none"
      aria-labelledby="atelier-heading"
    >
      <div className="flex-1 horology-container flex flex-col justify-between py-5 lg:py-8">
        {/* Top Compact Title & Quick Inspect Controls (strictly outside center safe-zone) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div className="space-y-1 pointer-events-auto" data-scroll-reveal>
            <p
              className="type-micro-label text-[0.6875rem]"
              style={{ color: "var(--color-accent-gold)" }}
            >
              04 · Atelier & Specification
            </p>
            <h2 id="atelier-heading" className="type-editorial-title">
              Technical <span className="italic">Specification</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 pointer-events-auto">
            <button
              type="button"
              aria-pressed={atelierCasebackFlip}
              onClick={() => setAtelierCasebackFlip(!atelierCasebackFlip)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border glass-panel-horology text-[0.6875rem] uppercase tracking-[0.14em] transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.97]"
              style={{
                backgroundColor: atelierCasebackFlip ? "var(--color-bg-elevated)" : "var(--color-bg-glass)",
                borderColor: atelierCasebackFlip
                  ? "var(--color-border-strong)"
                  : "var(--color-border-hairline)",
                color: atelierCasebackFlip
                  ? "var(--color-accent-gold)"
                  : "var(--color-text-secondary)",
              }}
            >
              <RotateCw size={12} strokeWidth={1.5} aria-hidden="true" />
              <span>180° Caseback</span>
            </button>

            <button
              type="button"
              aria-pressed={atelierExploded}
              onClick={() => setAtelierExploded(!atelierExploded)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border glass-panel-horology text-[0.6875rem] uppercase tracking-[0.14em] transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.97]"
              style={{
                backgroundColor: atelierExploded ? "var(--color-bg-elevated)" : "var(--color-bg-glass)",
                borderColor: atelierExploded
                  ? "var(--color-border-strong)"
                  : "var(--color-border-hairline)",
                color: atelierExploded
                  ? "var(--color-accent-gold)"
                  : "var(--color-text-secondary)",
              }}
            >
              <Layers size={12} strokeWidth={1.5} aria-hidden="true" />
              <span>Explode Layers</span>
            </button>

            {hasActiveInspectionState ? (
              <button
                type="button"
                onClick={triggerOrbitReset}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border glass-panel-horology text-[0.6875rem] uppercase tracking-[0.14em] transition-[color,border-color,transform] duration-150 active:scale-[0.97]"
                style={{
                  borderColor: "var(--color-border-hairline)",
                  color: "var(--color-text-secondary)",
                }}
              >
                <RotateCcw size={12} strokeWidth={1.5} aria-hidden="true" />
                <span>Reset</span>
              </button>
            ) : (
              <div
                className="inline-flex items-center gap-2 px-3 py-1.5 border glass-panel-horology"
                style={{ borderColor: "var(--color-border-hairline)" }}
              >
                <RotateCw
                  size={12}
                  strokeWidth={1.5}
                  style={{ color: "var(--color-accent-gold)" }}
                  aria-hidden="true"
                />
                <span
                  className="type-horology-spec text-[0.6875rem]"
                  style={{ color: "var(--color-text-secondary)" }}
                >
                  360° DRAG STAGE
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Symmetrical Tight 2-Line Readouts Flanking Generous Center Safe-Zone */}
        <div className="my-6 lg:my-0 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-3 space-y-5 pointer-events-auto" data-scroll-reveal>
            {leftSpecs.map((spec) => (
              <div
                key={spec.id}
                className="pl-3.5 border-l space-y-0.5"
                style={{ borderColor: "var(--color-border-strong)" }}
              >
                <p
                  className="type-micro-label text-[0.625rem]"
                  style={{ color: "var(--color-accent-gold)" }}
                >
                  {spec.label}
                </p>
                <p className="text-sm font-medium" style={{ color: "var(--color-text-primary)" }}>
                  {spec.value}
                </p>
              </div>
            ))}
          </div>

          {/* Open Center Stage for 0.82-scale 360° Orbit Watch */}
          <div className="hidden lg:block lg:col-span-6 h-64" aria-hidden="true" />

          <div className="lg:col-span-3 space-y-5 pointer-events-auto" data-scroll-reveal>
            {rightSpecs.map((spec) => (
              <div
                key={spec.id}
                className="lg:text-right lg:pr-3.5 lg:border-r pl-3.5 lg:pl-0 border-l lg:border-l-0 space-y-0.5"
                style={{ borderColor: "var(--color-border-strong)" }}
              >
                <p
                  className="type-micro-label text-[0.625rem]"
                  style={{ color: "var(--color-accent-gold)" }}
                >
                  {spec.label}
                </p>
                <p className="text-sm font-medium" style={{ color: "var(--color-text-primary)" }}>
                  {spec.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Minimal Floating Finish Selector + Private Allocation CTA */}
        <div className="flex flex-col items-center gap-2.5 pointer-events-auto">
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <div
              className="glass-panel-horology p-1 flex flex-wrap items-center justify-center gap-1"
              role="group"
              aria-label="Case edition finish"
            >
              {WATCH_FINISHES.map((finish) => {
                const isActive = finish.id === activeFinish;
                return (
                  <button
                    key={finish.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveFinish(finish.id)}
                    className="inline-flex items-center gap-2 px-3.5 py-2 text-xs uppercase tracking-[0.14em] transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.97]"
                    style={{
                      backgroundColor: isActive ? "var(--color-bg-elevated)" : "transparent",
                      border: isActive
                        ? "1px solid var(--color-border-strong)"
                        : "1px solid transparent",
                      color: isActive ? "var(--color-text-primary)" : "var(--color-text-secondary)",
                    }}
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-full shrink-0"
                      style={{
                        backgroundColor: finish.swatchHex,
                        boxShadow: `0 0 0 1px ${finish.accentHex}`,
                      }}
                      aria-hidden="true"
                    />
                    <span>{finish.name}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setAllocationDrawerOpen(true)}
              className="px-4 py-2.5 border glass-panel-horology text-xs uppercase tracking-[0.16em] transition-[border-color,background-color,transform] duration-150 active:scale-[0.97]"
              style={{
                borderColor: "var(--color-border-strong)",
                backgroundColor: "var(--color-bg-elevated)",
                color: "var(--color-accent-gold)",
              }}
            >
              Request Private Allocation
            </button>
          </div>

          <p
            className="type-horology-spec text-[0.6875rem] text-center"
            style={{ color: "var(--color-text-muted)" }}
          >
            {currentFinish.code} · {currentFinish.caseMaterial}
          </p>
        </div>
      </div>
    </section>
  );
};
