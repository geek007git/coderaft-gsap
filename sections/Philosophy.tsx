"use client";

import { useRef } from "react";
import Reveal from "@/components/Reveal";
import { gsap, useIsomorphicLayoutEffect } from "@/animations/gsap";
import { prefersReducedMotion } from "@/utils/device";
import { philosophy } from "@/content/site";

/**
 * The second quiet moment, and the second time the serif speaks.
 *
 * Placed immediately after the work section on purpose: after six case studies
 * and a long run of dense metadata, the page needs to stop before it asks for
 * anything. A held, near-empty screen here is what makes the closing question
 * land later.
 *
 * The composition inverts the manifesto — the lead sits high and quiet, the
 * three-line answer is indented deep into the grid and set in italic — so the
 * two editorial moments rhyme without repeating.
 *
 * Lines are masked spans rather than nested components: a heading may only
 * contain phrasing content, so a wrapper div inside the h2 would be invalid.
 */
export default function Philosophy() {
  const root = useRef<HTMLElement>(null);

  useIsomorphicLayoutEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-line]", {
        yPercent: 105,
        duration: 1.2,
        stagger: 0.1,
        ease: "raft",
        scrollTrigger: { trigger: el, start: "top 72%" },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="movement-open relative" aria-label="Philosophy">
      <div className="page">
        <div className="grid-12">
          <Reveal as="p" className="t-eyebrow col-span-2 md:col-span-2 lg:col-span-2">
            {philosophy.eyebrow}
          </Reveal>

          <div className="col-span-4 md:col-span-6 lg:col-span-8 lg:col-start-4">
            <Reveal>
              <p
                className="t-editorial mb-10 text-ink-4 lg:mb-14"
                style={{ fontSize: "var(--text-title)" }}
              >
                {philosophy.lead}
              </p>
            </Reveal>

            <h2
              className="t-editorial t-editorial-italic"
              style={{ fontSize: "var(--text-statement)" }}
            >
              {philosophy.lines.map((line) => (
                <span key={line} className="split-line">
                  <span data-line className="block">
                    {line}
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
