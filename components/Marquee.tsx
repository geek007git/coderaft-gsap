"use client";

import { useRef, type ReactNode } from "react";
import { gsap, Observer, useIsomorphicLayoutEffect } from "@/animations/gsap";
import { prefersReducedMotion } from "@/utils/device";

/**
 * An endless horizontal band whose speed and direction answer to the scroll.
 *
 * The loop is a single tween on xPercent from 0 to -50 across a track that
 * contains the content twice — at exactly half the track width the second copy
 * is where the first began, so the wrap is invisible and there is no per-frame
 * position bookkeeping.
 *
 * Observer then bends the tween timeScale toward the scroll velocity, so the
 * band surges when you scroll fast and reverses when you scroll up. That
 * coupling is the point: it makes the page feel like one physical object rather
 * than a stack of independent animations.
 */
export default function Marquee({
  children,
  /** Seconds for one full pass. Larger is slower. */
  duration = 28,
  reverse = false,
  className = "",
}: {
  children: ReactNode;
  duration?: number;
  reverse?: boolean;
  className?: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const rootEl = root.current;
    const trackEl = track.current;
    if (!rootEl || !trackEl || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const loop = gsap.to(trackEl, {
        xPercent: -50,
        duration,
        ease: "none",
        repeat: -1,
      });

      const base = reverse ? -1 : 1;
      loop.timeScale(base);

      const observer = Observer.create({
        type: "wheel,touch,scroll",
        onChangeY(self) {
          // Velocity is unbounded; clamp it so a trackpad flick cannot launch
          // the band into a blur.
          const boost = gsap.utils.clamp(-6, 6, self.velocityY / 320);
          gsap.to(loop, {
            timeScale: base + boost,
            duration: 0.4,
            overwrite: true,
            onComplete: () => {
              // Settle back to the resting speed once scrolling stops.
              gsap.to(loop, { timeScale: base, duration: 1.2, ease: "power2.out" });
            },
          });
        },
      });

      return () => {
        observer.kill();
        loop.kill();
      };
    }, rootEl);

    return () => ctx.revert();
  }, [duration, reverse]);

  return (
    <div ref={root} className={`overflow-hidden ${className}`} aria-hidden>
      <div ref={track} className="marquee-track">
        {/* Duplicated so the -50% wrap lands exactly on the seam. The copy is
            decorative; the container is aria-hidden and the same words appear
            as real content elsewhere on the page. */}
        {children}
        {children}
      </div>
    </div>
  );
}
