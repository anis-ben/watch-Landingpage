import { ArrowDown } from "lucide-react";
import { GlassHotspotAnchor } from "@/components/GlassHotspotAnchor";
import { SHOWCASE_HOTSPOTS, SHOWCASE_METRICS } from "@/core/horologyCatalog";
import { setFocusedHotspot } from "@/core/stageScrollTelemetry";
import { useMaisonState } from "@/core/useMaisonState";

export const ShowcasePage = () => {
  const { activeHotspotId, setActiveHotspotId, scrollToChapter } = useMaisonState();

  const handleToggleHotspot = (id: string) => {
    const next = activeHotspotId === id ? null : id;
    setActiveHotspotId(next);
    setFocusedHotspot(next);
  };

  const handleFocusChange = (id: string | null) => {
    setFocusedHotspot(id ?? activeHotspotId);
  };

  const handleInspectLayer = (layerId: string) => {
    setFocusedHotspot(null);
    scrollToChapter("calibre", { layerId });
  };

  return (
    <section
      id="showcase"
      className="relative min-h-dvh pt-[4.5rem] pb-12 flex flex-col justify-between pointer-events-none"
      aria-labelledby="showcase-heading"
    >
      <div className="relative flex-1 horology-container flex flex-col justify-between py-6 lg:py-8">
        {/* Top-Left Minimal Editorial Lead */}
        <div className="max-w-[350px] space-y-4 pointer-events-auto">
          <p className="type-micro-label" style={{ color: "var(--color-accent-gold)" }}>
            01 · Calibre V–01
          </p>
          <h1 id="showcase-heading" className="type-editorial-display">
            Sculpted in <span className="italic">Geneva</span>.
          </h1>
          <p className="text-sm leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
            Cantilevered 60s flying tourbillon in brushed titanium and 18K rose gold.
          </p>
          <div className="pt-1">
            <button
              type="button"
              onClick={() => scrollToChapter("calibre")}
              className="inline-flex items-center gap-2.5 px-4 py-2.5 border text-xs uppercase tracking-[0.16em] transition-colors glass-panel-horology"
              style={{
                borderColor: "var(--color-border-strong)",
                color: "var(--color-text-primary)",
              }}
            >
              <span>Explore Calibre</span>
              <ArrowDown size={14} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Right Safe-Zone Floating Glass Hotspots (stacked vertically so expansions never overlap) */}
        <div className="my-6 lg:my-0 grid grid-cols-1 sm:grid-cols-3 lg:flex lg:flex-col gap-2.5 lg:absolute lg:top-1/2 lg:-translate-y-1/2 lg:right-0 lg:w-[15.25rem] z-30">
          {SHOWCASE_HOTSPOTS.map((hotspot) => (
            <GlassHotspotAnchor
              key={hotspot.id}
              hotspot={hotspot}
              isExpanded={activeHotspotId === hotspot.id}
              onToggle={handleToggleHotspot}
              onFocusChange={handleFocusChange}
              onInspectInCalibre={handleInspectLayer}
            />
          ))}
        </div>

        {/* Bottom Minimal Horological Metrics */}
        <div
          className="pt-4 border-t flex flex-col sm:flex-row sm:items-end justify-between gap-4 pointer-events-auto"
          style={{ borderColor: "var(--color-border-hairline)" }}
        >
          <dl className="grid grid-cols-3 gap-6 sm:gap-10">
            {SHOWCASE_METRICS.map((metric) => (
              <div key={metric.label} className="space-y-0.5">
                <dt
                  className="type-micro-label text-[0.625rem]"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  {metric.label}
                </dt>
                <dd className="type-horology-spec text-sm font-medium">{metric.value}</dd>
              </div>
            ))}
          </dl>

          <span
            className="type-horology-spec text-[0.6875rem]"
            style={{ color: "var(--color-text-muted)" }}
          >
            EDITION OF 25
          </span>
        </div>
      </div>
    </section>
  );
};
