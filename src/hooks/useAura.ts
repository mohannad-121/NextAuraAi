import { useEffect, type RefObject } from "react";
import { hasFinePointer, initSectionMotion, prefersReducedMotion, whenNear } from "@/lib/motion";

/** Runs the shared reveal / parallax / counter system inside a section, once it nears the viewport. */
export function useSectionMotion(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return whenNear(el, () => initSectionMotion(el));
  }, [ref]);
}

type AuraPointerOptions = {
  /** Maximum tilt in degrees (0 disables tilt). */
  tilt?: number;
};

/**
 * The Aura: writes the pointer position into --aura-x / --aura-y (in px,
 * relative to the element) so CSS can paint the purple→blue spotlight, and
 * optionally tilts the element a few degrees toward the pointer.
 * Desktop pointers only; nothing runs on touch or under reduced motion.
 */
export function useAuraPointer(
  ref: RefObject<HTMLElement | null>,
  { tilt = 0 }: AuraPointerOptions = {},
) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !hasFinePointer()) return;
    const allowTilt = tilt > 0 && !prefersReducedMotion();
    let frame = 0;
    let px = 0;
    let py = 0;

    const paint = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const x = px - rect.left;
      const y = py - rect.top;
      el.style.setProperty("--aura-x", `${x}px`);
      el.style.setProperty("--aura-y", `${y}px`);
      if (allowTilt) {
        const rx = (y / rect.height - 0.5) * -2 * tilt;
        const ry = (x / rect.width - 0.5) * 2 * tilt;
        el.style.setProperty("--tilt-x", `${rx.toFixed(2)}deg`);
        el.style.setProperty("--tilt-y", `${ry.toFixed(2)}deg`);
      }
    };
    const move = (event: PointerEvent) => {
      px = event.clientX;
      py = event.clientY;
      el.dataset.auraActive = "true";
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const leave = () => {
      delete el.dataset.auraActive;
      el.style.setProperty("--tilt-x", "0deg");
      el.style.setProperty("--tilt-y", "0deg");
    };

    el.addEventListener("pointermove", move, { passive: true });
    el.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [ref, tilt]);
}

/** Magnetic hover for primary CTAs: the element leans up to `strength` px toward the pointer. */
export function useMagnetic(ref: RefObject<HTMLElement | null>, strength = 8) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !hasFinePointer() || prefersReducedMotion()) return;
    let frame = 0;
    const move = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const dx = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
        const dy = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
        el.style.setProperty("--mag-x", `${(dx * strength).toFixed(1)}px`);
        el.style.setProperty("--mag-y", `${(dy * strength * 0.6).toFixed(1)}px`);
      });
    };
    const leave = () => {
      cancelAnimationFrame(frame);
      el.style.setProperty("--mag-x", "0px");
      el.style.setProperty("--mag-y", "0px");
    };
    el.addEventListener("pointermove", move, { passive: true });
    el.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [ref, strength]);
}
