import { useState } from "react";
import { Menu, X } from "lucide-react";
import { CHAPTERS, getChapterById, getFinishById, type ChapterId } from "@/core/horologyCatalog";
import { useMaisonState } from "@/core/useMaisonState";

export const MaisonHeader = () => {
  const { activeChapterId, activeFinish, scrollToChapter } = useMaisonState();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const currentChapter = getChapterById(activeChapterId);
  const finish = getFinishById(activeFinish);

  const handleNavigate = (chapterId: ChapterId) => {
    setMobileMenuOpen(false);
    scrollToChapter(chapterId);
  };

  return (
    <header
      className="fixed inset-x-0 top-0 z-40 h-[4.5rem] border-b backdrop-blur-md theme-transition-surface"
      style={{
        backgroundColor: "var(--color-bg-glass)",
        borderColor: "var(--color-border-hairline)",
      }}
    >
      <div className="horology-container flex h-full items-center justify-between gap-4">
        {/* Framed Maison Wordmark */}
        <button
          type="button"
          onClick={() => handleNavigate("showcase")}
          className="group relative inline-flex items-center gap-2.5 px-2.5 py-2 text-xs tracking-[0.2em] uppercase transition-colors"
          style={{ color: "var(--color-text-primary)" }}
        >
          <span
            className="inline-block h-1.5 w-1.5 rounded-full transition-colors"
            style={{ backgroundColor: "var(--color-accent-gold)" }}
            aria-hidden="true"
          />
          <span className="font-medium whitespace-nowrap">VALENCOURT GENÈVE</span>
        </button>

        {/* Desktop Chapter Navigation */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Primary chapters">
          {CHAPTERS.map((chapter) => {
            const isActive = chapter.id === activeChapterId;
            return (
              <button
                key={chapter.id}
                type="button"
                aria-current={isActive ? "location" : undefined}
                onClick={() => handleNavigate(chapter.id)}
                className={`relative inline-flex items-center gap-2 px-4 py-2.5 text-xs tracking-[0.16em] uppercase transition-colors ${
                  isActive ? "font-medium" : "opacity-75 hover:opacity-100"
                }`}
                style={{
                  color: isActive ? "var(--color-text-primary)" : "var(--color-text-secondary)",
                }}
              >
                <span
                  className="type-horology-spec text-[0.6875rem]"
                  style={{
                    color: isActive ? "var(--color-accent-gold)" : "var(--color-text-muted)",
                  }}
                >
                  {chapter.index}
                </span>
                <span>{chapter.label}</span>
                {isActive && (
                  <span
                    className="absolute inset-x-4 bottom-1 h-px"
                    style={{ backgroundColor: "var(--color-accent-gold)" }}
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Chapter Index & Finish Pill */}
        <div className="flex items-center gap-3">
          <div
            className="hidden sm:flex items-center gap-2.5 px-3 py-1.5 border text-[0.75rem]"
            style={{
              borderColor: "var(--color-border-hairline)",
              color: "var(--color-text-secondary)",
            }}
            title={`Active finish: ${finish.name}`}
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{
                backgroundColor: finish.swatchHex,
                border: "1px solid var(--color-border-strong)",
              }}
              aria-hidden="true"
            />
            <span
              className="type-horology-spec text-[0.75rem]"
              style={{ color: "var(--color-text-primary)" }}
            >
              {currentChapter.index} / 04
            </span>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="inline-flex md:hidden items-center justify-center w-11 h-11 border transition-colors"
            style={{
              borderColor: "var(--color-border-hairline)",
              color: "var(--color-text-primary)",
            }}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-chapter-nav"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? (
              <X size={18} strokeWidth={1.5} />
            ) : (
              <Menu size={18} strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-chapter-nav"
          aria-label="Mobile chapters"
          className="md:hidden border-b px-5 py-4 glass-panel-horology"
          style={{ borderColor: "var(--color-border-hairline)" }}
        >
          <ul className="flex flex-col gap-1">
            {CHAPTERS.map((chapter) => {
              const isActive = chapter.id === activeChapterId;
              return (
                <li key={chapter.id}>
                  <button
                    type="button"
                    aria-current={isActive ? "location" : undefined}
                    onClick={() => handleNavigate(chapter.id)}
                    className="w-full flex items-center justify-between py-3 px-2 border-b text-xs uppercase tracking-[0.16em]"
                    style={{
                      borderColor: "var(--color-border-hairline)",
                      color: isActive ? "var(--color-accent-gold)" : "var(--color-text-primary)",
                    }}
                  >
                    <span>{chapter.label}</span>
                    <span className="type-horology-spec">{chapter.index}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
};
