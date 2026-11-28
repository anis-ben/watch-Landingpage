import { getChapterById } from "@/core/horologyCatalog";
import { useMaisonState } from "@/core/useMaisonState";

export const BackgroundDisplayStage = () => {
  const { activeChapterId } = useMaisonState();
  const chapter = getChapterById(activeChapterId);

  return (
    <div
      className="fixed inset-0 z-10 pointer-events-none flex items-center justify-center overflow-hidden select-none"
      aria-hidden="true"
    >
      {activeChapterId === "showcase" && (
        <div className="relative flex flex-col items-center justify-center text-center px-4 transition-opacity duration-500">
          <span
            className="type-micro-label mb-3 tracking-[0.28em]"
            style={{ color: "var(--color-text-muted)", opacity: 0.5 }}
          >
            {chapter.backdropSub}
          </span>
          <p
            className="type-monumental whitespace-nowrap uppercase"
            style={{
              fontSize: "clamp(3.75rem, 13vw, 11.75rem)",
              color: "var(--color-text-display-ghost)",
              WebkitTextStroke: "1px var(--color-text-display-stroke)",
            }}
          >
            Calibre <span className="italic font-normal">V–01</span>
          </p>
        </div>
      )}

      {activeChapterId === "calibre" && (
        <div className="relative flex flex-col items-center justify-center px-6 transition-opacity duration-500">
          <p
            className="type-monumental whitespace-nowrap uppercase tracking-[-0.03em]"
            style={{
              fontSize: "clamp(3.5rem, 12vw, 10.5rem)",
              color: "var(--color-text-display-ghost)",
              opacity: 0.45,
            }}
          >
            MVT <span className="italic font-normal">01</span>
          </p>
        </div>
      )}

      {activeChapterId === "materials" && (
        <div className="horology-container flex justify-end items-center transition-opacity duration-500">
          <p
            className="type-monumental italic whitespace-nowrap uppercase pr-4"
            style={{
              fontSize: "clamp(4rem, 10.5vw, 9.25rem)",
              color: "rgba(17, 18, 20, 0.045)",
            }}
          >
            Matière
          </p>
        </div>
      )}

      {activeChapterId === "atelier" && (
        <div className="relative flex items-center justify-center transition-opacity duration-500">
          <div
            className="w-[min(64vw,430px)] aspect-square rounded-full border transition-colors duration-700"
            style={{ borderColor: "var(--color-border-hairline)" }}
          />
          <div
            className="absolute w-[min(48vw,310px)] aspect-square rounded-full border border-dashed transition-colors duration-700"
            style={{ borderColor: "var(--color-border-hairline)", opacity: 0.6 }}
          />
          <span
            className="absolute -top-5 -left-5 w-4 h-4 border-t border-l"
            style={{ borderColor: "var(--color-border-strong)" }}
          />
          <span
            className="absolute -top-5 -right-5 w-4 h-4 border-t border-r"
            style={{ borderColor: "var(--color-border-strong)" }}
          />
          <span
            className="absolute -bottom-5 -left-5 w-4 h-4 border-b border-l"
            style={{ borderColor: "var(--color-border-strong)" }}
          />
          <span
            className="absolute -bottom-5 -right-5 w-4 h-4 border-b border-r"
            style={{ borderColor: "var(--color-border-strong)" }}
          />
        </div>
      )}
    </div>
  );
};
