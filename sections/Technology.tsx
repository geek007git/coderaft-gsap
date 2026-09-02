"use client";

import { useRef } from "react";
import Reveal from "@/components/Reveal";
import Marquee from "@/components/Marquee";
import { gsap, useIsomorphicLayoutEffect } from "@/animations/gsap";
import { prefersReducedMotion } from "@/utils/device";
import { technology, stackIndex } from "@/content/site";

/**
 * Technology as a wordmark index, not a logo wall.
 *
 * Set in the page own typeface, the list reads as a statement of fluency.
 * Rendered as coloured brand marks it would read as a badge collection, which
 * is the opposite of the argument — that the tools are unremarkable and the
 * judgement is not.
 *
 * Hovering a name scrambles and resolves it. It is a small joke about
 * compiling, and it is confined to a single row of secondary text so it stays a
 * joke rather than becoming the house style.
 */
export default function Technology() {
  const root = useRef<HTMLElement>(null);

  useIsomorphicLayoutEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-scramble]").forEach((item) => {
        const text = item.dataset.scramble ?? item.textContent ?? "";

        const run = () =>
          gsap.to(item, {
            duration: 0.55,
            scrambleText: { text, chars: "01<>/{}[]#", speed: 0.6, revealDelay: 0.1 },
            overwrite: true,
          });

        item.addEventListener("pointerenter", run);
        item.addEventListener("focus", run);
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="technology" className="movement relative">
      <div className="page">
        <Reveal>
          <h2 className="label mb-12 border-b border-line-2 pb-5 lg:mb-16">Technology</h2>
        </Reveal>
      </div>

      {/* The band. Full bleed, so it reads as a moving rule across the page. */}
      <Reveal>
        <Marquee duration={34} className="border-y border-line py-7">
          {technology.map((t) => (
            <span key={t} className="flex items-center">
              <span className="display px-8 text-[2rem] whitespace-nowrap text-ink lg:text-[3.2rem]">
                {t}
              </span>
              <span
                className="h-1.5 w-1.5 rotate-45"
                style={{ background: "var(--color-accent)" }}
                aria-hidden
              />
            </span>
          ))}
        </Marquee>
      </Reveal>

      {/* The full index, grouped — the real, readable content */}
      <div className="page">
        <Reveal delay={0.06}>
          <div className="mt-16 grid grid-cols-2 gap-x-10 gap-y-9 sm:grid-cols-3 lg:mt-20 lg:grid-cols-6">
            {stackIndex.map((group) => (
              <div key={group.group}>
                <h3 className="label mb-4">{group.group}</h3>
                <ul className="space-y-1.5">
                  {group.items.map((item) => (
                    <li key={item}>
                      <span
                        data-scramble={item}
                        tabIndex={0}
                        className="mono cursor-default text-[0.76rem] text-ink-4 transition-colors duration-200 hover:text-[var(--color-accent)] focus:text-[var(--color-accent)] focus:outline-none"
                      >
                        {item}
                      </span>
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
