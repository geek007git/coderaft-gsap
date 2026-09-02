"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useIsomorphicLayoutEffect } from "@/animations/gsap";
import { prefersReducedMotion } from "@/utils/device";

/**
 * A framed visual that drifts a little slower than the page.
 *
 * The movement is contained inside an overflow-hidden frame and the inner
 * element is oversized to match, so the parallax never opens a gap at an edge —
 * the usual failure mode of scroll-linked translation.
 *
 * `amount` is in percent of the frame height and stays in single digits. Beyond
 * that it stops reading as depth and starts reading as an effect.
 */
export default function ParallaxMedia({
  children,
  amount = 6,
  className = "",
}: {
  children: ReactNode;
  amount?: number;
  className?: string;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const frameEl = frame.current;
    const innerEl = inner.current;
    if (!frameEl || !innerEl || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        innerEl,
        { yPercent: -amount },
        {
          yPercent: amount,
          ease: "none",
          scrollTrigger: {
            trigger: frameEl,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, frameEl);

    return () => ctx.revert();
  }, [amount]);

  return (
    <div ref={frame} className={`relative overflow-hidden ${className}`}>
      {/* Oversized by twice the travel so the frame is always covered. */}
      <div
        ref={inner}
        className="absolute inset-0"
        style={{ top: `-${amount}%`, bottom: `-${amount}%`, height: "auto" }}
      >
        {children}
      </div>
    </div>
  );
}
