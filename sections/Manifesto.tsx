"use client";

import { useRef } from "react";
import { gsap, useIsomorphicLayoutEffect } from "@/animations/gsap";
import { prefersReducedMotion } from "@/utils/device";
import { manifesto } from "@/content/site";

/**
 * The first moment of stillness, and the first time the serif speaks.
 *
 * The sentence is set with two weights of attention: the connective lines sit
 * back in grey, the two lines that carry the claim are full ink. That gives the
 * paragraph a shape you read before you read the words — which is the whole
 * trick of an editorial spread, and it is doing the work here that an image or
 * a card would otherwise be asked to do.
 *
 * Placement is deliberately off-axis: the block starts at column two and stops
 * at column ten, so it sits inside the margins rather than filling them.
 *
 * Nothing else is in this section. That is the point.
 */
export default function Manifesto() {
  const root = useRef<HTMLElement>(null);

  useIsomorphicLayoutEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      // A scrubbed reveal rather than a triggered one: the sentence assembles
      // at the pace the visitor scrolls, so they set the reading speed.
      gsap.from("[data-line]", {
        yPercent: 105,
        stagger: 0.14,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top 78%",
          end: "top 24%",
          scrub: 0.8,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="movement-open relative" aria-label="Manifesto">
      <div className="page">
        <div className="grid-12">
          <div className="col-span-4 md:col-span-8 lg:col-span-9 lg:col-start-2">
            <h2 className="t-editorial" style={{ fontSize: "var(--text-statement)" }}>
              {manifesto.map((line) => (
                <span key={line.text} className="split-line">
                  <span
                    data-line
                    className="block"
                    style={{
                      color: line.weight === "loud" ? "var(--color-ink)" : "var(--color-ink-4)",
                    }}
                  >
                    {line.text}
                  </span>
                </span>
              ))}
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
}
