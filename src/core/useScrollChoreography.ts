import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { CALIBRE_LAYERS, CHAPTERS, type ChapterId } from "./horologyCatalog";
import { setFocusedLayer, stageScrollTelemetry } from "./stageScrollTelemetry";
import { useMaisonState } from "./useMaisonState";

gsap.registerPlugin(ScrollTrigger);

export const useScrollChoreography = () => {
  const {
    setActiveChapterId,
    setActiveTheme,
    setScrollPercent,
    setSelectedLayerId,
    registerScrollHandler,
  } = useMaisonState();

  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.defaults({ ease: "power3.out", duration: 0.85 });

    let lenis: Lenis | null = null;
    let tickerCallback: ((time: number) => void) | null = null;

    if (!prefersReducedMotion) {
      lenis = new Lenis({
        lerp: 0.19,
        smoothWheel: true,
        wheelMultiplier: 1.45,
      });
      lenisRef.current = lenis;

      lenis.on("scroll", ScrollTrigger.update);

      tickerCallback = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(tickerCallback);
      gsap.ticker.lagSmoothing(0);
    }

    registerScrollHandler((chapterId: ChapterId) => {
      const target = document.getElementById(chapterId);
      if (!target) return;

      if (lenis && !prefersReducedMotion) {
        lenis.scrollTo(target, {
          offset: 0,
          duration: 0.55,
          easing: (t: number) => 1 - Math.pow(1 - t, 3),
        });
      } else {
        target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
      }
    });

    const ctx = gsap.context(() => {
      // Master page progress (0.0 -> 1.0)
      ScrollTrigger.create({
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          stageScrollTelemetry.totalProgress = self.progress;
          setScrollPercent(Math.round(self.progress * 100));
        },
      });

      // Chapter 01..04 activation + theme switches
      CHAPTERS.forEach((chapter) => {
        const sectionEl = document.getElementById(chapter.id);
        if (!sectionEl) return;

        // Transition back out of Alabaster Ivory earlier so #atelier heading enters on Obsidian Dark
        const startTrigger = chapter.id === "atelier" ? "top 86%" : "top 52%";
        const endTrigger = chapter.id === "materials" ? "bottom 86%" : "bottom 48%";

        ScrollTrigger.create({
          trigger: sectionEl,
          start: startTrigger,
          end: endTrigger,
          onEnter: () => {
            stageScrollTelemetry.activeChapterId = chapter.id;
            setActiveChapterId(chapter.id);
            setActiveTheme(chapter.theme);
          },
          onEnterBack: () => {
            stageScrollTelemetry.activeChapterId = chapter.id;
            setActiveChapterId(chapter.id);
            setActiveTheme(chapter.theme);
          },
        });
      });

      // Scrub #showcase progress
      const showcaseEl = document.getElementById("showcase");
      if (showcaseEl) {
        ScrollTrigger.create({
          trigger: showcaseEl,
          start: "top top",
          end: "bottom top",
          scrub: true,
          onUpdate: (self) => {
            stageScrollTelemetry.showcaseProgress = self.progress;
          },
        });
      }

      // Scrub #calibre exploded axis + sync layer index
      const calibreEl = document.getElementById("calibre");
      if (calibreEl) {
        ScrollTrigger.create({
          trigger: calibreEl,
          start: "top 65%",
          end: "bottom 45%",
          scrub: true,
          onUpdate: (self) => {
            stageScrollTelemetry.calibreProgress = self.progress;
            if (!stageScrollTelemetry.userSelectedLayerOverride) {
              const clamped = Math.max(0, Math.min(0.999, (self.progress - 0.15) / 0.72));
              const idx = Math.floor(clamped * CALIBRE_LAYERS.length);
              const layer = CALIBRE_LAYERS[idx];
              if (layer) {
                setFocusedLayer(layer.id);
                setSelectedLayerId(layer.id);
              }
            }
          },
          onLeave: () => {
            stageScrollTelemetry.userSelectedLayerOverride = false;
            setFocusedLayer(null);
          },
          onLeaveBack: () => {
            stageScrollTelemetry.userSelectedLayerOverride = false;
            setFocusedLayer(null);
          },
        });
      }

      // Scrub #materials beats
      const materialsEl = document.getElementById("materials");
      if (materialsEl) {
        ScrollTrigger.create({
          trigger: materialsEl,
          start: "top 65%",
          end: "bottom 85%",
          scrub: true,
          onUpdate: (self) => {
            stageScrollTelemetry.materialsProgress = self.progress;
          },
        });
      }

      // Scrub #atelier entry (aligned with early Alabaster -> Obsidian fade)
      const atelierEl = document.getElementById("atelier");
      if (atelierEl) {
        ScrollTrigger.create({
          trigger: atelierEl,
          start: "top 88%",
          end: "bottom bottom",
          scrub: true,
          onUpdate: (self) => {
            stageScrollTelemetry.atelierProgress = self.progress;
          },
        });
      }

      // Editorial scroll reveals inside chapters
      if (!prefersReducedMotion) {
        gsap.utils.toArray<HTMLElement>("[data-scroll-reveal]").forEach((element) => {
          gsap.fromTo(
            element,
            { y: 14, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.45,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: element,
                start: "top 92%",
                once: true,
              },
            },
          );
        });
      }
    });

    ScrollTrigger.refresh();

    return () => {
      ctx.revert();
      if (tickerCallback) {
        gsap.ticker.remove(tickerCallback);
      }
      if (lenis) {
        lenis.destroy();
        lenisRef.current = null;
      }
    };
  }, [registerScrollHandler, setActiveChapterId, setActiveTheme, setScrollPercent, setSelectedLayerId]);
};
