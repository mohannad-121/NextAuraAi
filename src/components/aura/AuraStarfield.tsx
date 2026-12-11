import { useEffect, useRef } from "react";
import { ensureGsap, prefersReducedMotion, scheduleRefresh, whenNear } from "@/lib/motion";

type AuraStarfieldProps = {
  /** Stars per 10,000 px² of the far layer; the near layer gets a third of that. */
  density?: number;
  className?: string;
};

/**
 * Space depth: two static canvas layers of stars (far and near). They are drawn
 * once per resize, then the near layer drifts faster than the far layer while
 * the section scrolls (transform only), which reads as depth.
 */
export function AuraStarfield({ density = 1.1, className = "" }: AuraStarfieldProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const farRef = useRef<HTMLCanvasElement>(null);
  const nearRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const far = farRef.current;
    const near = nearRef.current;
    if (!root || !far || !near) return;

    // Deterministic pseudo-random so the sky doesn't reshuffle on every resize.
    const seeded = (seed: number) => () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    const draw = (canvas: HTMLCanvasElement, count: number, maxSize: number, seed: number) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const { width, height } = root.getBoundingClientRect();
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * 1.2 * dpr);
      // Drawn once, so a CPU-backed canvas is cheaper than spinning up a GPU one.
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) return;
      ctx.scale(dpr, dpr);
      const rand = seeded(seed);
      for (let i = 0; i < count; i += 1) {
        const x = rand() * width;
        const y = rand() * height * 1.2;
        const r = 0.35 + rand() * maxSize;
        const tint = rand();
        // Mostly white, some lilac (#c4b5fd) and some sky (#7dd3fc).
        const color = tint > 0.86 ? "196,181,253" : tint > 0.72 ? "125,211,252" : "255,255,255";
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${color},${(0.25 + rand() * 0.6).toFixed(2)})`;
        ctx.fill();
      }
    };

    const render = () => {
      const { width, height } = root.getBoundingClientRect();
      const area = (width * height) / 10000;
      draw(far, Math.round(area * density), 0.7, 7);
      draw(near, Math.round((area * density) / 3), 1.15, 13);
    };

    return whenNear(root, () => {
      // Paint the stars when the browser is idle, after the first frame is out.
      const paint = () => {
        render();
        root.dataset.ready = "true";
      };
      const idle =
        typeof window.requestIdleCallback === "function"
          ? window.requestIdleCallback(paint, { timeout: 2000 })
          : window.setTimeout(paint, 600);
      let resizeTimer = 0;
      const observer = new ResizeObserver(() => {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(render, 150);
      });
      observer.observe(root);

      let cleanupMotion = () => {};
      if (!prefersReducedMotion()) {
        const { gsap } = ensureGsap();
        const ctx = gsap.context(() => {
          const trigger = { trigger: root, start: "top bottom", end: "bottom top", scrub: true };
          gsap.fromTo(far, { yPercent: 0 }, { yPercent: -4, ease: "none", scrollTrigger: trigger });
          gsap.fromTo(
            near,
            { yPercent: 0 },
            { yPercent: -12, ease: "none", scrollTrigger: { ...trigger } },
          );
        }, root);
        cleanupMotion = () => ctx.revert();
        scheduleRefresh();
      }

      return () => {
        if (typeof window.cancelIdleCallback === "function") window.cancelIdleCallback(idle);
        else window.clearTimeout(idle);
        observer.disconnect();
        window.clearTimeout(resizeTimer);
        cleanupMotion();
      };
    });
  }, [density]);

  return (
    <div ref={rootRef} className={`aura-starfield ${className}`} aria-hidden="true">
      <canvas ref={farRef} className="aura-starfield-layer" />
      <canvas ref={nearRef} className="aura-starfield-layer aura-starfield-near" />
    </div>
  );
}
