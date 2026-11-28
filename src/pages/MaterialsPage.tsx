import { MATERIAL_STUDIES } from "@/core/horologyCatalog";

export const MaterialsPage = () => {
  return (
    <section
      id="materials"
      className="relative horology-container pt-28 pb-20 pointer-events-none"
      aria-labelledby="materials-heading"
    >
      {/* Left 40-42% Editorial Column Only — Right 50% Strictly Reserved as 3D Safe-Zone */}
      <div className="w-full lg:w-[42%] max-w-[440px]">
        <div
          className="pb-12 border-b space-y-3 pointer-events-auto"
          style={{ borderColor: "var(--color-border-hairline)" }}
          data-scroll-reveal
        >
          <p className="type-micro-label text-[0.6875rem]" style={{ color: "var(--color-accent-gold)" }}>
            03 · Metallurgy & Crystal
          </p>
          <h2 id="materials-heading" className="type-editorial-display">
            Material <span className="italic">permanence</span>.
          </h2>
        </div>

        {/* Dedicated Vertical Scroll Beats (generous whitespace per material) */}
        <div className="divide-y" style={{ borderColor: "var(--color-border-hairline)" }}>
          {MATERIAL_STUDIES.map((material) => (
            <article
              key={material.id}
              className="min-h-[50dvh] flex flex-col justify-center py-8 space-y-5 pointer-events-auto"
              style={{ borderColor: "var(--color-border-hairline)" }}
              data-scroll-reveal
            >
              <span
                className="type-horology-spec text-xs"
                style={{ color: "var(--color-accent-gold)" }}
              >
                {material.index}
              </span>

              <h3 className="type-editorial-title">
                {material.title} <span className="italic">{material.italicWord}</span>
              </h3>

              <p
                className="text-sm sm:text-base leading-relaxed"
                style={{ color: "var(--color-text-secondary)" }}
              >
                {material.description}
              </p>

              <dl
                className="pt-4 border-t grid grid-cols-2 gap-6"
                style={{ borderColor: "var(--color-border-hairline)" }}
              >
                {material.metrics.map((metric) => (
                  <div key={metric.label} className="space-y-1">
                    <dt
                      className="type-micro-label text-[0.625rem]"
                      style={{ color: "var(--color-text-muted)" }}
                    >
                      {metric.label}
                    </dt>
                    <dd
                      className="type-horology-spec text-sm font-medium"
                      style={{ color: "var(--color-text-primary)" }}
                    >
                      {metric.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
