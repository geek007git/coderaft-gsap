"use client";

import { useRef } from "react";
import Reveal from "@/components/Reveal";
import { gsap, useIsomorphicLayoutEffect } from "@/animations/gsap";
import { prefersReducedMotion } from "@/utils/device";
import { technology, stackIndex } from "@/content/site";

/**
 * Technology as a typographic field.
 *
 * The names are set large and loose, at rest in grey. Hovering one brings it to
 * full ink and lets it rise a couple of pixels — and, because the row is a
 * flowing field rather than a grid, that single change is enough to make the
 * whole block feel alive without anything else moving.
 *
 * A scrolling marquee and a character-scramble both lived here and were cut.
 * They were effects, not typography: they drew attention to the interaction
 * instead of to the words, which is the opposite of what this section is for.
 *
 * The grouped index below is the readable content — the field is the gesture,
 * the index is the substance.
 */
export default function Technology() {
  const root = useRef<HTMLElement>(null);

  useIsomorphicLayoutEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      // A soft stagger across the field, so it assembles rather than appears.
      gsap.from("[data-tech]", {
        opacity: 0,
        y: 14,
        duration: 0.9,
        stagger: 0.035,
        scrollTrigger: { trigger: el, start: "top 78%" },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="technology" className="movement relative">
      <div className="page">
        <Reveal>
          <div className="grid-12 mb-14 lg:mb-20">
            <h2 className="t-eyebrow col-span-2 md:col-span-3 lg:col-span-3">Technology</h2>
            <p className="t-lead col-span-4 max-w-[36ch] md:col-span-5 lg:col-span-5 lg:col-start-5">
              Chosen per system, not per fashion. The judgement is the part that transfers.
            </p>
          </div>
        </Reveal>

        {/* The field */}
        <ul className="mb-20 flex flex-wrap items-baseline gap-x-8 gap-y-1 lg:mb-28 lg:gap-x-14">
          {technology.map((t) => (
            <li key={t} data-tech data-animate>
              <span
                className="t-title block cursor-default text-ink-4 transition-all duration-[340ms] ease-[var(--ease)] hover:-translate-y-1 hover:text-ink"
                style={{ fontSize: "var(--text-title)" }}
              >
                {t}
              </span>
            </li>
          ))}
        </ul>

        {/* The index */}
        <Reveal>
          <div className="grid-12 border-t border-line pt-10">
            {stackIndex.map((group) => (
              <div key={group.group} className="col-span-2 md:col-span-4 lg:col-span-2">
                <h3 className="t-eyebrow mb-4">{group.group}</h3>
                <ul className="space-y-1.5">
                  {group.items.map((item) => (
                    <li key={item} className="t-mono text-[0.76rem] text-ink-3">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
