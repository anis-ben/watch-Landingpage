import { useEffect, useState } from "react";
import { useMaisonState } from "@/core/useMaisonState";

/**
 * Restrained Swiss haute horlogerie preloader curtain that waits for the
 * real classic-watch.glb geometry, poly_haven_studio_1k.hdr studio map,
 * and gl.compile shader compilation before lifting cleanly off #showcase.
 */
export const MaisonPreloader = () => {
  const { modelReady, hdrReady, sceneCompiled } = useMaisonState();
  const [timedOut, setTimedOut] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [unmounted, setUnmounted] = useState(false);

  const readyCount = (modelReady ? 1 : 0) + (hdrReady ? 1 : 0) + (sceneCompiled ? 1 : 0);
  const targetRatio = timedOut ? 1 : readyCount === 0 ? 0.14 : readyCount === 1 ? 0.48 : readyCount === 2 ? 0.82 : 1.0;
  const isAllReady = timedOut || (modelReady && hdrReady && sceneCompiled);

  useEffect(() => {
    const guardTimer = window.setTimeout(() => {
      setTimedOut(true);
    }, 6500);
    return () => window.clearTimeout(guardTimer);
  }, []);

  useEffect(() => {
    if (!isAllReady) return;
    let exitTimer: number | null = null;
    const rafId = window.requestAnimationFrame(() => {
      setExiting(true);
      exitTimer = window.setTimeout(() => {
        setUnmounted(true);
      }, 620);
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      if (exitTimer !== null) {
        window.clearTimeout(exitTimer);
      }
    };
  }, [isAllReady]);

  if (unmounted) return null;

  const statusText = !modelReady
    ? "Decoding Calibre GLB…"
    : !hdrReady
      ? "Calibrating Studio HDRI…"
      : !sceneCompiled && !timedOut
        ? "Compiling Optics…"
        : "Atelier Ready";

  const pctLabel = `${Math.round(targetRatio * 100)}%`;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading Calibre V-01 interactive showcase"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center px-6 select-none transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-opacity motion-reduce:duration-150"
      style={{
        backgroundColor: "#07080a",
        color: "#f2ede4",
        opacity: exiting ? 0 : 1,
        transform: exiting ? "translateY(-12px)" : "translateY(0)",
        pointerEvents: exiting ? "none" : "auto",
      }}
    >
      <div className="w-full max-w-[320px] space-y-5">
        <div className="flex items-center justify-between gap-4">
          <span
            className="type-micro-label text-[0.6875rem] tracking-[0.26em]"
            style={{ color: "#d6b48c" }}
          >
            VALENCOURT GENÈVE
          </span>
          <span
            className="type-horology-spec text-[0.6875rem] tabular-nums"
            style={{ color: "#a6aab3" }}
          >
            {pctLabel}
          </span>
        </div>

        {/* GPU-composited transform-only progress hairline */}
        <div
          className="relative h-px w-full overflow-hidden"
          style={{ backgroundColor: "rgba(242, 237, 228, 0.14)" }}
        >
          <div
            className="h-full w-full origin-left transition-transform duration-300 ease-out"
            style={{
              backgroundColor: "#d6b48c",
              transform: `scaleX(${targetRatio})`,
            }}
          />
        </div>

        <div className="flex items-center justify-between gap-4">
          <p className="type-horology-spec text-[0.625rem]" style={{ color: "#7c808a" }}>
            {statusText}
          </p>
          <p className="type-horology-spec text-[0.625rem]" style={{ color: "#7c808a" }}>
            CALIBRE V–01
          </p>
        </div>
      </div>
    </div>
  );
};
