import { ChevronRight } from "lucide-react";
import type { ShowcaseHotspot } from "@/core/horologyCatalog";

interface GlassHotspotAnchorProps {
  hotspot: ShowcaseHotspot;
  isExpanded: boolean;
  onToggle: (id: string) => void;
  onFocusChange: (id: string | null) => void;
  onInspectInCalibre: (layerTargetId: string) => void;
}

export const GlassHotspotAnchor = ({
  hotspot,
  isExpanded,
  onToggle,
  onFocusChange,
  onInspectInCalibre,
}: GlassHotspotAnchorProps) => {
  return (
    <div
      className="pointer-events-auto"
      onMouseEnter={() => onFocusChange(hotspot.id)}
      onMouseLeave={() => onFocusChange(null)}
    >
      <div className="glass-panel-horology w-full transition-[background-color,border-color,opacity] duration-200">
        <button
          type="button"
          onClick={() => onToggle(hotspot.id)}
          onFocus={() => onFocusChange(hotspot.id)}
          onBlur={() => onFocusChange(null)}
          aria-expanded={isExpanded}
          className="w-full flex items-center justify-between gap-2.5 px-3 py-2 text-left transition-transform duration-150 active:scale-[0.985]"
        >
          <span className="flex items-center gap-2.5 min-w-0">
            <span
              className="h-1.5 w-1.5 shrink-0 rounded-full"
              style={{ backgroundColor: "var(--color-accent-gold)" }}
              aria-hidden="true"
            />
            <span className="min-w-0">
              <span
                className="block type-micro-label text-[0.625rem] tracking-[0.15em]"
                style={{ color: "var(--color-accent-gold)" }}
              >
                {hotspot.index} · {hotspot.spec}
              </span>
              <span
                className="block text-xs font-medium truncate"
                style={{ color: "var(--color-text-primary)" }}
              >
                {hotspot.title}
              </span>
            </span>
          </span>
          <ChevronRight
            size={14}
            strokeWidth={1.5}
            className={`shrink-0 transition-transform duration-200 ${isExpanded ? "rotate-90" : ""}`}
            style={{ color: "var(--color-text-secondary)" }}
            aria-hidden="true"
          />
        </button>

        {isExpanded && (
          <div
            className="border-t px-3 py-2.5 space-y-2"
            style={{ borderColor: "var(--color-border-hairline)" }}
          >
            <p className="text-xs leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
              {hotspot.detail}
            </p>
            <button
              type="button"
              onClick={() => onInspectInCalibre(hotspot.layerTargetId)}
              className="inline-flex items-center gap-1 text-[0.6875rem] uppercase tracking-[0.14em] py-0.5 transition-colors"
              style={{ color: "var(--color-accent-gold)" }}
            >
              <span>Inspect Plane</span>
              <ChevronRight size={12} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
