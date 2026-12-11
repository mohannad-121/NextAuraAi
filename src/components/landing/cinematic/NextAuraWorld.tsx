import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { ensureGsap, prefersReducedMotion } from "@/lib/motion";

interface NextAuraWorldProps {
  children: ReactNode;
}

/** Height of the floating nav plus breathing room, used when jumping to anchors. */
const NAV_OFFSET = -96;

export function NextAuraWorld({ children }: NextAuraWorldProps) {
  useEffect(() => {
    const { gsap, ScrollTrigger } = ensureGsap();
    const reduced = prefersReducedMotion();

    const lenis = new Lenis({
      autoRaf: false,
      anchors: { offset: NAV_OFFSET },
      lerp: reduced ? 1 : 0.09,
      smoothWheel: !reduced,
      wheelMultiplier: 0.9,
      touchMultiplier: 1,
      allowNestedScroll: true,
      prevent: (node) => node.hasAttribute?.("data-lenis-prevent"),
    });

    // Lenis drives the scroll position; GSAP's ticker drives Lenis, so every
    // ScrollTrigger reads the same, already-smoothed position each frame.
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const restoreHash = () => {
      if (window.location.hash)
        lenis.scrollTo(window.location.hash, { offset: NAV_OFFSET, immediate: true });
    };
    window.addEventListener("popstate", restoreHash);
    // Late-mounting sections (chatbot, reviews) change the page height.
    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 1200);

    return () => {
      window.clearTimeout(refresh);
      window.removeEventListener("popstate", restoreHash);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);
  return (
    <div className="nextaura-editorial relative min-h-screen w-full selection:bg-violet-200 selection:text-slate-900">
      <div className="relative z-10 w-full overflow-hidden">{children}</div>
    </div>
  );
}
