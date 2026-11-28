import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { Check, X } from "lucide-react";
import { getFinishById } from "@/core/horologyCatalog";
import { useMaisonState } from "@/core/useMaisonState";

interface AllocationFormState {
  fullName: string;
  email: string;
  boutiqueCity: string;
  notes: string;
}

const INITIAL_FORM_STATE: AllocationFormState = {
  fullName: "",
  email: "",
  boutiqueCity: "Genève · Rue du Rhône",
  notes: "",
};

const BOUTIQUE_OPTIONS = [
  "Genève · Rue du Rhône",
  "Zürich · Bahnhofstrasse",
  "London · New Bond Street",
  "Tokyo · Ginza",
  "New York · Madison Avenue",
] as const;

export const AllocationDrawer = () => {
  const { allocationDrawerOpen, setAllocationDrawerOpen, activeFinish } = useMaisonState();
  const finish = getFinishById(activeFinish);

  const [form, setForm] = useState<AllocationFormState>(INITIAL_FORM_STATE);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedDossier, setSubmittedDossier] = useState<string | null>(null);

  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);
  const titleId = useId();
  const nameId = useId();
  const emailId = useId();
  const cityId = useId();
  const notesId = useId();

  useEffect(() => {
    if (!allocationDrawerOpen) return;

    const timer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 60);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setAllocationDrawerOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [allocationDrawerOpen, setAllocationDrawerOpen]);

  const handleClose = () => {
    setErrorMsg(null);
    setAllocationDrawerOpen(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = form.fullName.trim();
    const trimmedEmail = form.email.trim();

    if (trimmedName.length < 2) {
      setErrorMsg("Enter your full name to register a private viewing request.");
      nameInputRef.current?.focus();
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg("Enter a valid email address so the Geneva concierge can reply.");
      emailInputRef.current?.focus();
      return;
    }

    setErrorMsg(null);
    const editionTag = finish.code.replace("REF. ", "").replace("-", "");
    const suffix = String((trimmedName.length * 137 + trimmedEmail.length * 41) % 900 + 100);
    setSubmittedDossier(`VG-2026-${editionTag}-${suffix}`);
  };

  const handleResetInquiry = () => {
    setSubmittedDossier(null);
    setErrorMsg(null);
    setForm(INITIAL_FORM_STATE);
  };

  return (
    <div
      className="fixed inset-0 z-50 transition-opacity duration-300 motion-reduce:transition-none"
      style={{
        opacity: allocationDrawerOpen ? 1 : 0,
        pointerEvents: allocationDrawerOpen ? "auto" : "none",
      }}
      aria-hidden={!allocationDrawerOpen}
    >
      {/* Dimming Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-xs"
        aria-hidden="true"
        onClick={handleClose}
      />

      {/* Slide-Over Panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="absolute inset-y-0 right-0 w-full max-w-[430px] border-l backdrop-blur-xl flex flex-col justify-between overflow-y-auto overscroll-contain transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
        style={{
          backgroundColor: "var(--color-bg-surface)",
          borderColor: "var(--color-border-strong)",
          transform: allocationDrawerOpen ? "translateX(0)" : "translateX(100%)",
          color: "var(--color-text-primary)",
        }}
      >
        <div className="p-6 sm:p-8 space-y-6">
          {/* Header */}
          <div
            className="flex items-start justify-between gap-4 pb-5 border-b"
            style={{ borderColor: "var(--color-border-hairline)" }}
          >
            <div className="space-y-1">
              <p className="type-micro-label text-[0.625rem]" style={{ color: "var(--color-accent-gold)" }}>
                PRIVATE CLIENTELE · GENÈVE
              </p>
              <h2 id={titleId} className="type-editorial-title text-2xl">
                Allocation <span className="italic">Dossier</span>
              </h2>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={handleClose}
              aria-label="Close private allocation drawer"
              className="inline-flex items-center justify-center w-9 h-9 border transition-colors hover:opacity-100 active:scale-95"
              style={{
                borderColor: "var(--color-border-hairline)",
                color: "var(--color-text-secondary)",
              }}
            >
              <X size={16} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          {/* Pre-filled Edition & Reference Summary */}
          <div
            className="p-4 border space-y-2.5"
            style={{
              backgroundColor: "var(--color-bg-elevated)",
              borderColor: "var(--color-border-strong)",
            }}
          >
            <div className="flex items-center justify-between gap-3">
              <span className="type-horology-spec text-[0.6875rem]" style={{ color: "var(--color-accent-gold)" }}>
                {finish.code}
              </span>
              <span className="type-horology-spec text-[0.625rem]" style={{ color: "var(--color-text-muted)" }}>
                EDITION OF 25
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span
                className="h-3.5 w-3.5 rounded-full shrink-0"
                style={{
                  backgroundColor: finish.swatchHex,
                  boxShadow: `0 0 0 1px ${finish.accentHex}`,
                }}
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-medium">{finish.name}</p>
                <p className="text-xs" style={{ color: "var(--color-text-secondary)" }}>
                  {finish.caseMaterial} · 41.5 MM
                </p>
              </div>
            </div>
          </div>

          {submittedDossier ? (
            <div className="py-6 space-y-5" aria-live="polite">
              <div
                className="inline-flex items-center justify-center w-10 h-10 border"
                style={{ borderColor: "var(--color-accent-gold)", color: "var(--color-accent-gold)" }}
              >
                <Check size={18} strokeWidth={1.6} aria-hidden="true" />
              </div>

              <div className="space-y-2">
                <p className="type-horology-spec text-xs" style={{ color: "var(--color-accent-gold)" }}>
                  DOSSIER REGISTERED · {submittedDossier}
                </p>
                <p className="text-sm leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
                  Your private viewing request for{" "}
                  <strong style={{ color: "var(--color-text-primary)" }}>{finish.name}</strong> ({finish.code}) at{" "}
                  <strong style={{ color: "var(--color-text-primary)" }}>{form.boutiqueCity}</strong> has been logged for{" "}
                  {form.fullName}.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-4 py-2.5 border text-xs uppercase tracking-[0.16em] transition-colors active:scale-[0.98]"
                  style={{
                    borderColor: "var(--color-accent-gold)",
                    color: "var(--color-text-primary)",
                  }}
                >
                  Return to Atelier
                </button>
                <button
                  type="button"
                  onClick={handleResetInquiry}
                  className="px-4 py-2.5 border text-xs uppercase tracking-[0.16em] transition-colors"
                  style={{
                    borderColor: "var(--color-border-hairline)",
                    color: "var(--color-text-secondary)",
                  }}
                >
                  New Request
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="space-y-1.5">
                <label htmlFor={nameId} className="block type-micro-label text-[0.625rem]">
                  Collector Name
                </label>
                <input
                  ref={nameInputRef}
                  id={nameId}
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  placeholder="Henrik Lindqvist…"
                  value={form.fullName}
                  onChange={(e) => setForm((prev) => ({ ...prev, fullName: e.target.value }))}
                  className="w-full px-3.5 py-2.5 text-sm border bg-transparent transition-colors focus-visible:outline-2"
                  style={{ borderColor: "var(--color-border-hairline)" }}
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor={emailId} className="block type-micro-label text-[0.625rem]">
                  Email Address
                </label>
                <input
                  ref={emailInputRef}
                  id={emailId}
                  name="email"
                  type="email"
                  autoComplete="email"
                  spellCheck={false}
                  placeholder="collector@domain.ch…"
                  value={form.email}
                  onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                  className="w-full px-3.5 py-2.5 text-sm border bg-transparent transition-colors"
                  style={{ borderColor: "var(--color-border-hairline)" }}
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor={cityId} className="block type-micro-label text-[0.625rem]">
                  Preferred Salon
                </label>
                <select
                  id={cityId}
                  name="boutiqueCity"
                  value={form.boutiqueCity}
                  onChange={(e) => setForm((prev) => ({ ...prev, boutiqueCity: e.target.value }))}
                  className="w-full px-3.5 py-2.5 text-sm border transition-colors"
                  style={{
                    backgroundColor: "var(--color-bg-elevated)",
                    borderColor: "var(--color-border-hairline)",
                    color: "var(--color-text-primary)",
                  }}
                >
                  {BOUTIQUE_OPTIONS.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor={notesId} className="block type-micro-label text-[0.625rem]">
                  Viewing Note (Optional)
                </label>
                <textarea
                  id={notesId}
                  name="notes"
                  rows={2}
                  placeholder="Strap sizing or engraving inquiry…"
                  value={form.notes}
                  onChange={(e) => setForm((prev) => ({ ...prev, notes: e.target.value }))}
                  className="w-full px-3.5 py-2.5 text-sm border bg-transparent resize-none transition-colors"
                  style={{ borderColor: "var(--color-border-hairline)" }}
                />
              </div>

              {errorMsg && (
                <p
                  role="alert"
                  aria-live="polite"
                  className="text-xs leading-relaxed"
                  style={{ color: "var(--color-accent-gold)" }}
                >
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                className="w-full py-3 px-4 border text-xs uppercase tracking-[0.18em] transition-[background-color,border-color,transform] duration-150 active:scale-[0.985]"
                style={{
                  backgroundColor: "var(--color-bg-elevated)",
                  borderColor: "var(--color-border-strong)",
                  color: "var(--color-text-primary)",
                }}
              >
                Submit Private Allocation
              </button>
            </form>
          )}
        </div>

        <div
          className="px-6 sm:px-8 py-4 border-t type-horology-spec text-[0.625rem]"
          style={{
            borderColor: "var(--color-border-hairline)",
            color: "var(--color-text-muted)",
          }}
        >
          BY PRIVATE APPOINTMENT · GENÈVE SALON
        </div>
      </aside>
    </div>
  );
};
