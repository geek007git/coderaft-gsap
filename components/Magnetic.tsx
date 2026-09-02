"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useIsomorphicLayoutEffect } from "@/animations/gsap";
import { isCoarsePointer, prefersReducedMotion } from "@/utils/device";

/**
 * A control that leans toward the pointer as it approaches.
 *
 * `quickTo` is the important part: it builds the tween once and then only
 * updates its target value, so a pointermove handler firing at screen rate is
 * not allocating a new tween per event. That is the difference between this
 * feeling weightless and it stuttering under load.
 *
 * Disabled entirely on touch, where there is no hover state to anticipate, and
 * on reduced motion.
 */
export default function Magnetic({
  children,
  /** How far the element may travel, in px. */
  strength = 14,
  className = "",
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || isCoarsePointer()) return;

    const ctx = gsap.context(() => {
      const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" });

      const onMove = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        // Offset from the element's centre, normalised to -1..1.
        const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
        const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
        xTo(gsap.utils.clamp(-1, 1, dx) * strength);
        yTo(gsap.utils.clamp(-1, 1, dy) * strength);
      };

      const onLeave = () => {
        xTo(0);
        yTo(0);
      };

      el.addEventListener("pointermove", onMove);
      el.addEventListener("pointerleave", onLeave);

      return () => {
        el.removeEventListener("pointermove", onMove);
        el.removeEventListener("pointerleave", onLeave);
      };
    }, el);

    return () => ctx.revert();
  }, [strength]);

  return (
    <span ref={ref} className={`magnetic ${className}`}>
      {children}
    </span>
  );
}
