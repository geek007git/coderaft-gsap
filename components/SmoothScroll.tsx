"use client";

import { type ReactNode } from "react";
import { gsap, ScrollSmoother, ScrollTrigger, useIsomorphicLayoutEffect } from "@/animations/gsap";
import { prefersReducedMotion } from "@/utils/device";

/**
 * Smooth scrolling via ScrollSmoother.
 *
 * Tuning notes, because the numbers here are the whole feel of the site:
 *
 * `smooth: 1.4` is a longer catch-up than the default. The reference site runs
 * Lenis on a lerp of about 0.1, which is a continuous exponential glide rather
 * than a fixed duration; the closest equivalent here is a longer smooth value,
 * which keeps the page moving under your finger for a beat after you stop.
 * Below about 1.0 the page starts to feel merely "eased" instead of weighted.
 *
 * `normalizeScroll` is the important one. It moves scrolling onto GSAP's own
 * handler rather than leaving it to the browser, which removes two specific
 * problems: the mobile address bar resizing mid-scroll and re-triggering every
 * measurement, and the sub-frame drift between a pinned element and the content
 * moving past it. Pinned sections are where "not quite smooth" is usually
 * visible, and this is the fix for it.
 *
 * `effects` opts every [data-speed] and [data-lag] element into the smoother's
 * own transform pass, so parallax costs no extra ScrollTriggers.
 *
 * On reduced motion nothing is created at all and native scrolling is left
 * alone — smoothing hijacks an input the visitor has explicitly asked us not to
 * touch.
 */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  useIsomorphicLayoutEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const smoother = ScrollSmoother.create({
        wrapper: "#smooth-wrapper",
        content: "#smooth-content",
        smooth: 1.4,
        effects: true,
        // Touch keeps its native inertia; normalizeScroll still smooths the
        // measurement problems without adding a second inertia model on top of
        // the platform's.
        smoothTouch: false,
        normalizeScroll: true,
        ignoreMobileResize: true,
      });

      return () => smoother.kill();
    });

    // Late-loading fonts change every measurement ScrollTrigger has taken.
    // Without this, triggers fire at the wrong scroll positions for the first
    // few hundred milliseconds — which reads as the page being slightly out of
    // sync with itself.
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => ctx.revert();
  }, []);

  return (
    <div id="smooth-wrapper">
      <div id="smooth-content">{children}</div>
    </div>
  );
}
