"use client";

import { type ReactNode } from "react";
import { gsap, ScrollSmoother, ScrollTrigger, useIsomorphicLayoutEffect } from "@/animations/gsap";
import { prefersReducedMotion } from "@/utils/device";

/**
 * Smooth scrolling via GSAP's own ScrollSmoother.
 *
 * Chosen over a third-party smoother because it shares ScrollTrigger's ticker
 * and measurement pass — pinned sections stay locked to the content instead of
 * trailing it by a frame — and because it brings `data-speed` and `data-lag`,
 * which is how the parallax on this site is expressed.
 *
 * The structural cost is real and worth stating: ScrollSmoother translates
 * #smooth-content, so `position: fixed` and `position: sticky` do not work for
 * anything inside it. The navigation therefore lives outside the wrapper, and
 * the hero is pinned by ScrollTrigger rather than stuck by CSS.
 *
 * On reduced motion nothing is created at all and the browser's native
 * scrolling is left alone — smoothing hijacks an input the visitor has
 * explicitly asked us not to touch.
 */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  useIsomorphicLayoutEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const smoother = ScrollSmoother.create({
        wrapper: "#smooth-wrapper",
        content: "#smooth-content",
        // Roughly a second of catch-up: weighted, but the page still answers
        // immediately to a flick.
        smooth: 1.1,
        // Opts every [data-speed] / [data-lag] element into the effect pass.
        effects: true,
        // Touch devices have good native inertia already; overriding it fights
        // the platform and costs a frame budget phones do not have.
        smoothTouch: false,
        normalizeScroll: false,
        ignoreMobileResize: true,
      });

      return () => smoother.kill();
    });

    // Late-loading fonts change every measurement ScrollTrigger took.
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => ctx.revert();
  }, []);

  return (
    <div id="smooth-wrapper">
      <div id="smooth-content">{children}</div>
    </div>
  );
}
