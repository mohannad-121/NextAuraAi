/**
 * NextAura motion system.
 *
 * One place for easings, durations and the scroll-driven helpers every section
 * reuses. GSAP + ScrollTrigger run on Lenis's scroll position (wired up in
 * NextAuraWorld). Only `transform` and `opacity` are animated, and everything
 * collapses to "no motion" under prefers-reduced-motion.
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;
export function ensureGsap() {
  if (!registered && typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
    registered = true;
  }
  return { gsap, ScrollTrigger };
}

/** Shared easing: cubic-bezier(0.22, 1, 0.36, 1) — the same curve as --aura-ease in CSS. */
export const EASE = "expo.out";
export const EASE_CSS = "cubic-bezier(0.22, 1, 0.36, 1)";
export const DURATION = { fast: 0.4, base: 0.65, slow: 0.9 } as const;
export const STAGGER = 0.08;

export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function hasFinePointer() {
  return (
    typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches
  );
}

let refreshTimer = 0;
/** Coalesces ScrollTrigger.refresh() calls from many sections into one layout pass. */
export function scheduleRefresh() {
  if (typeof window === "undefined") return;
  window.clearTimeout(refreshTimer);
  refreshTimer = window.setTimeout(() => ensureGsap().ScrollTrigger.refresh(), 120);
}

/**
 * Runs `init` once `el` comes within roughly a viewport of the screen, so work for
 * sections far below the fold stays off the main thread during hydration.
 * Returns a cleanup that disconnects the observer and runs init's cleanup.
 */
export function whenNear(el: Element, init: () => () => void, margin = "100% 0px") {
  let cleanup: (() => void) | null = null;
  if (typeof IntersectionObserver === "undefined") {
    cleanup = init();
    return () => cleanup?.();
  }
  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      cleanup = init();
    },
    { rootMargin: margin },
  );
  observer.observe(el);
  return () => {
    observer.disconnect();
    cleanup?.();
  };
}

/**
 * Section reveals. Inside `root`:
 *  - [data-reveal]            fades up from 24px with a blur-to-sharp settle
 *  - [data-reveal-stagger] > * staggers its children in the same way
 *  - [data-parallax="0.12"]   drifts by that fraction of its height while scrolling
 *  - [data-count="42"]        counts up from 0 when it enters the viewport
 * Returns a cleanup function.
 */
export function initSectionMotion(root: HTMLElement) {
  if (prefersReducedMotion()) return () => {};
  const { gsap } = ensureGsap();

  const ctx = gsap.context(() => {
    const single = gsap.utils.toArray<HTMLElement>("[data-reveal]", root);
    single.forEach((el) => {
      gsap.fromTo(
        el,
        { autoAlpha: 0, y: 24, filter: "blur(6px)" },
        {
          autoAlpha: 1,
          y: 0,
          filter: "blur(0px)",
          duration: DURATION.slow,
          ease: EASE,
          clearProps: "filter",
          scrollTrigger: { trigger: el, start: "top 86%", once: true },
        },
      );
    });

    gsap.utils.toArray<HTMLElement>("[data-reveal-stagger]", root).forEach((group) => {
      const items = Array.from(group.children) as HTMLElement[];
      gsap.fromTo(
        items,
        { autoAlpha: 0, y: 32 },
        {
          autoAlpha: 1,
          y: 0,
          duration: DURATION.slow,
          ease: EASE,
          stagger: STAGGER * 1.5,
          scrollTrigger: { trigger: group, start: "top 82%", once: true },
        },
      );
    });

    gsap.utils.toArray<HTMLElement>("[data-parallax]", root).forEach((el) => {
      const amount = Number(el.dataset.parallax) || 0.1;
      gsap.fromTo(
        el,
        { yPercent: -amount * 50 },
        {
          yPercent: amount * 50,
          ease: "none",
          scrollTrigger: {
            trigger: el.parentElement ?? el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    });

    gsap.utils.toArray<HTMLElement>("[data-count]", root).forEach((el) => {
      const target = Number(el.dataset.count);
      if (!Number.isFinite(target)) return;
      const state = { value: 0 };
      gsap.to(state, {
        value: target,
        duration: 1.4,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
        onUpdate: () => {
          el.textContent = Math.round(state.value).toLocaleString();
        },
      });
    });
  }, root);

  scheduleRefresh();
  return () => ctx.revert();
}
