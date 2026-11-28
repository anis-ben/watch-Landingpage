import { ArrowDown, ArrowUp } from "lucide-react";
import { CHAPTERS, getChapterById } from "@/core/horologyCatalog";
import { useMaisonState } from "@/core/useMaisonState";

export const MaisonFooterChrome = () => {
  const { activeChapterId, scrollPercent, scrollToChapter } = useMaisonState();

  const currentChapter = getChapterById(activeChapterId);
  const currentIdx = CHAPTERS.findIndex((item) => item.id === currentChapter.id);
  const isFinalChapter = currentIdx === CHAPTERS.length - 1;
  const nextChapter = isFinalChapter
    ? CHAPTERS[0]!
    : (CHAPTERS[currentIdx + 1] ?? CHAPTERS[0]!);

  return (
    <footer
      className="fixed inset-x-0 bottom-0 z-40 h-12 border-t backdrop-blur-md theme-transition-surface"
      style={{
        backgroundColor: "var(--color-bg-glass)",
        borderColor: "var(--color-border-hairline)",
      }}
    >
      <div className="horology-container flex h-full items-center justify-between gap-4">
        <span
          className="type-horology-spec text-[0.75rem] truncate"
          style={{ color: "var(--color-text-secondary)" }}
        >
          46°12′N 06°08′E · GENÈVE
        </span>

        <div className="flex items-center gap-5">
          <span
            className="hidden sm:inline type-horology-spec text-[0.75rem]"
            style={{ color: "var(--color-text-muted)" }}
          >
            {String(scrollPercent).padStart(2, "0")}%
          </span>

          <button
            type="button"
            onClick={() => scrollToChapter(nextChapter.id)}
            className="inline-flex items-center gap-2 py-2 px-1 text-xs uppercase tracking-[0.16em] transition-colors"
            style={{ color: "var(--color-text-primary)" }}
          >
            <span className="type-horology-spec" style={{ color: "var(--color-accent-gold)" }}>
              {nextChapter.index}
            </span>
            <span>{isFinalChapter ? "Return to Top" : nextChapter.label}</span>
            {isFinalChapter ? (
              <ArrowUp size={13} strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <ArrowDown size={13} strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </footer>
  );
};
