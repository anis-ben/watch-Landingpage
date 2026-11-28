import { CALIBRE_LAYERS } from "@/core/horologyCatalog";
import { setFocusedLayer, setUserLayerOverride } from "@/core/stageScrollTelemetry";
import { useMaisonState } from "@/core/useMaisonState";

export const CalibrePage = () => {
  const { selectedLayerId, setSelectedLayerId } = useMaisonState();

  const activeLayer =
    CALIBRE_LAYERS.find((layer) => layer.id === selectedLayerId) ?? CALIBRE_LAYERS[2]!;

  const handleSelectLayer = (layerId: string) => {
    setUserLayerOverride(true);
    setFocusedLayer(layerId);
    setSelectedLayerId(layerId);
  };

  return (
    <section
      id="calibre"
      className="relative min-h-[160dvh] pointer-events-none"
      aria-labelledby="calibre-heading"
    >
      {/* Sticky Viewport Stage keeping middle 55%+ clear exclusively for the exploded watch */}
      <div className="sticky top-[4.5rem] h-[calc(100dvh-7.5rem)] horology-container flex flex-col justify-between py-4 lg:py-6">
        {/* Top-Left Ultra-Concise Heading (zero paragraph, zero colliding right card) */}
        <div className="max-w-[420px] space-y-1.5 pointer-events-auto" data-scroll-reveal>
          <p className="type-micro-label text-[0.6875rem]" style={{ color: "var(--color-accent-gold)" }}>
            02 · Calibre Architecture
          </p>
          <h2 id="calibre-heading" className="type-editorial-title">
            Six planes of <span className="italic">mechanical</span> depth.
          </h2>
        </div>

        {/* Middle 55%+ Exclusive 3D Exploded Safe-Zone */}
        <div className="flex-1" aria-hidden="true" />

        {/* Slim Bottom Bar + Single 1-Line Caption */}
        <div className="space-y-2 pointer-events-auto">
          <div
            className="flex items-center justify-between gap-4 px-1"
            aria-live="polite"
          >
            <p className="min-w-0 flex-1 text-xs sm:text-sm truncate" style={{ color: "var(--color-text-secondary)" }}>
              <span className="type-horology-spec mr-2" style={{ color: "var(--color-accent-gold)" }}>
                {activeLayer.index} · {activeLayer.name.toUpperCase()}
              </span>
              <span>{activeLayer.caption}</span>
            </p>
            <span
              className="type-horology-spec text-[0.6875rem] shrink-0"
              style={{ color: "var(--color-text-muted)" }}
            >
              {activeLayer.frenchTerm} · {activeLayer.thickness}
            </span>
          </div>

          <div
            className="grid grid-cols-3 sm:grid-cols-6 border-t"
            style={{ borderColor: "var(--color-border-hairline)" }}
          >
            {CALIBRE_LAYERS.map((layer) => {
              const isSelected = layer.id === activeLayer.id;
              return (
                <button
                  key={layer.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleSelectLayer(layer.id)}
                  className="relative flex flex-col items-start gap-0.5 pt-2.5 pb-2 px-2.5 text-left border-r last:border-r-0 transition-colors"
                  style={{
                    borderColor: "var(--color-border-hairline)",
                    backgroundColor: isSelected ? "var(--color-bg-glass)" : "transparent",
                  }}
                >
                  <span
                    className="absolute top-0 left-2.5 h-1 w-4 transition-colors"
                    style={{
                      backgroundColor: isSelected ? "var(--color-accent-gold)" : "transparent",
                    }}
                    aria-hidden="true"
                  />
                  <span
                    className="type-horology-spec text-[0.625rem]"
                    style={{
                      color: isSelected ? "var(--color-accent-gold)" : "var(--color-text-muted)",
                    }}
                  >
                    {layer.index}
                  </span>
                  <span
                    className="text-xs font-medium truncate w-full"
                    style={{
                      color: isSelected ? "var(--color-text-primary)" : "var(--color-text-secondary)",
                    }}
                  >
                    {layer.shortName}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
