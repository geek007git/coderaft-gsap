"use client";

import { useRef } from "react";
import { gsap, useIsomorphicLayoutEffect } from "@/animations/gsap";
import { isCoarsePointer, prefersReducedMotion } from "@/utils/device";

/**
 * A contextual cursor, not a decorative one.
 *
 * It is invisible for almost the entire page. It appears only over an element
 * that declares `data-cursor="…"`, where it shows that word — over a project,
 * "View". That makes it an affordance rather than an ornament, which is the
 * only justification for replacing a pointer the visitor already understands.
 *
 * The real pointer is never hidden. A ring that trails the true cursor reads as
 * material; a page that hides the system cursor and substitutes a laggy circle
 * is the single most common way these break usability.
 *
 * `quickTo` builds the tween once and then only retargets it, so a pointermove
 * at screen rate does not allocate per event. Removed entirely on touch and on
 * reduced motion.
 */
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || isCoarsePointer()) return;

    const ctx = gsap.context(() => {
      const xTo = gsap.quickTo(el, "x", { duration: 0.42, ease: "power3.out" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.42, ease: "power3.out" });

      const label = el.querySelector("[data-cursor-label]");
      let active: Element | null = null;

      const onMove = (e: PointerEvent) => {
        xTo(e.clientX);
        yTo(e.clientY);

        // Walk up from the target once per move to find a declaring ancestor.
        const target = (e.target as Element | null)?.closest?.("[data-cursor]") ?? null;
        if (target === active) return;

        active = target;
        if (target) {
          if (label) label.textContent = target.getAttribute("data-cursor") ?? "";
          gsap.to(el, { opacity: 1, scale: 1, duration: 0.35, ease: "power3.out" });
        } else {
          gsap.to(el, { opacity: 0, scale: 0.6, duration: 0.28, ease: "power3.out" });
        }
      };

      // Leaving the document should not strand a visible ring at the edge.
      const onLeave = () => {
        active = null;
        gsap.to(el, { opacity: 0, scale: 0.6, duration: 0.2 });
      };

      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onLeave);

      return () => {
        window.removeEventListener("pointermove", onMove);
        document.removeEventListener("pointerleave", onLeave);
      };
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className="cursor-dot" aria-hidden>
      <span data-cursor-label />
    </div>
  );
}
