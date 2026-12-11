import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { ensureGsap, prefersReducedMotion, scheduleRefresh } from "@/lib/motion";

interface NextAuraWorldProps {
  children: ReactNode;
}

/** Distance kept between the viewport top and an anchor target (clears the fixed nav). Matches scroll-margin-top in aura-sections.css, which Lenis also reads. */
const NAV_CLEARANCE = 96;

export function NextAuraWorld({ children }: NextAuraWorldProps) {
  useEffect(() => {
    const { gsap, ScrollTrigger } = ensureGsap();
    const reduced = prefersReducedMotion();

    const lenis = new Lenis({
      autoRaf: false,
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

    // Sections below the fold use content-visibility: auto, so their height is
    // an estimate until they render. Scroll to the anchor, then re-aim once the
    // sections on the way have rendered and the real position is known.
    const goTo = (hash: string, immediate = false, attempts = 2) => {
      const target =
        hash.length > 1 ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
      if (!target) return;
      lenis.scrollTo(target, {
        offset: 0,
        immediate,
        duration: immediate ? undefined : 1.1,
        onComplete: () => {
          requestAnimationFrame(() => {
            const off = target.getBoundingClientRect().top - NAV_CLEARANCE;
            if (attempts > 0 && Math.abs(off) > 6) goTo(hash, true, attempts - 1);
          });
        },
      });
    };
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey) return;
      const link = (event.target as Element | null)?.closest?.("a[href*='#']");
      if (!(link instanceof HTMLAnchorElement)) return;
      const url = new URL(link.href, window.location.href);
      if (url.pathname !== window.location.pathname || !url.hash) return;
      if (!document.getElementById(decodeURIComponent(url.hash.slice(1)))) return;
      event.preventDefault();
      window.history.pushState(null, "", url.hash);
      goTo(url.hash, reduced);
    };
    const restoreHash = () => {
      if (window.location.hash) goTo(window.location.hash, true);
    };
    document.addEventListener("click", onClick);
    window.addEventListener("popstate", restoreHash);
    const initialHash = window.setTimeout(restoreHash, 300);

    // Sections rendering in (content-visibility) and late-mounting parts
    // (chatbot, reviews) change the page height: keep triggers in step.
    const resize = new ResizeObserver(() => scheduleRefresh());
    resize.observe(document.body);

    return () => {
      window.clearTimeout(initialHash);
      resize.disconnect();
      document.removeEventListener("click", onClick);
      window.removeEventListener("popstate", restoreHash);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);
  return (
    <div className="aura-root relative min-h-screen w-full selection:bg-violet-500/40 selection:text-white">
      <div className="relative z-10 w-full overflow-hidden">{children}</div>
    </div>
  );
}
