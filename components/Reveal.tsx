"use client";

import { useRef, type ElementType, type FC, type ReactNode, type Ref } from "react";
import { gsap, MOTION, ScrollTrigger, useIsomorphicLayoutEffect } from "@/animations/gsap";
import { prefersReducedMotion } from "@/utils/device";

type RevealTagProps = {
  className?: string;
  children?: ReactNode;
  ref?: Ref<HTMLElement>;
  "data-reveal"?: string;
  "data-animate"?: boolean;
};

/**
 * Marks an element for the shared entrance batch.
 *
 * It creates no ScrollTrigger of its own. Every element on the page carrying
 * data-reveal is animated by a single batched trigger set up once in
 * RevealBatch below — around fifty individual triggers collapse into one.
 *
 * That is the single largest smoothness win available here. Each ScrollTrigger
 * re-measures its element on every refresh (resize, font swap, pin change), and
 * fifty of them doing that inside a smooth-scrolled page is exactly what
 * produces the small hitches that read as "not quite smooth".
 *
 * Elements that enter together also animate together, in one tween with a real
 * stagger, instead of fifty tweens that happen to start at similar times.
 */
export default function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  /** Retained for call-site intent; ordering within a group is handled by the
   *  batch stagger, so this only nudges an element out of its group. */
  delay?: number;
  as?: ElementType;
}) {
  const Component = Tag as FC<RevealTagProps>;
  return (
    <Component
      className={className}
      data-reveal={delay ? String(delay) : ""}
      data-animate
    >
      {children}
    </Component>
  );
}

/**
 * The one entrance trigger for the whole page.
 *
 * Mounted once, in the layout. `batch` groups everything that crosses the
 * threshold within the same window and plays it as a single staggered tween,
 * which is both cheaper and better-looking than independent tweens firing a few
 * milliseconds apart.
 *
 * The hidden state is set here at runtime rather than in CSS, so a script
 * failure or reduced-motion leaves a complete page instead of a blank one.
 */
export function RevealBatch() {
  useIsomorphicLayoutEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const targets = gsap.utils.toArray<HTMLElement>("[data-reveal]");
      if (!targets.length) return;

      gsap.set(targets, { opacity: 0, y: MOTION.rise });

      ScrollTrigger.batch(targets, {
        start: MOTION.start,
        once: true,
        // A short interval lets neighbours collect into one group rather than
        // each firing its own tween as it crosses the line.
        interval: 0.08,
        batchMax: 8,
        onEnter: (elements) =>
          gsap.to(elements, {
            opacity: 1,
            y: 0,
            duration: MOTION.dur,
            stagger: MOTION.stagger,
            ease: "raft",
            overwrite: true,
            // Clear the inline transform when finished so it stops occupying a
            // compositor layer for the rest of the page.
            clearProps: "willChange,transform",
          }),
      });
    });

    return () => ctx.revert();
  }, []);

  return null;
}
