"use client";

import { useRef } from "react";
import Reveal from "@/components/Reveal";
import { gsap, MOTION, useIsomorphicLayoutEffect } from "@/animations/gsap";
import { prefersReducedMotion } from "@/utils/device";
import { phases } from "@/content/site";

/**
 * The method, as a progression rather than a row of cards.
 *
 * The connecting line is a real SVG path drawn with DrawSVGPlugin as you
 * scroll, and each node fills as its row arrives. DrawSVG animates the stroke
 * dash offset, which means the line draws along its own geometry — so the path
 * can bend and the progress still reads correctly. A scaled div cannot do that.
 *
 * The phase names are the studio real six, not a generic five-step funnel.
 */
export default function Process() {
  const root = useRef<HTMLElement>(null);

  useIsomorphicLayoutEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-draw]",
        { drawSVG: "0%" },
        {
          drawSVG: "100%",
          ease: "none",
          scrollTrigger: {
            trigger: ".process-list",
            start: "top 72%",
            end: "bottom 82%",
            scrub: MOTION.scrub,
          },
        }
      );

      gsap.utils.toArray<HTMLElement>("[data-node]").forEach((node) => {
        gsap.to(node, {
          backgroundColor: "var(--color-accent)",
          scale: 1.5,
          duration: 0.4,
          ease: "power2.out",
          scrollTrigger: { trigger: node, start: "top 68%" },
        });
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="process" className="movement relative">
      <div className="page">
        <Reveal>
          <div className="mb-14 flex flex-wrap items-baseline justify-between gap-4 border-b border-line-2 pb-5 lg:mb-20">
            <h2 className="label">Process</h2>
            <span className="mono text-[0.7rem] text-ink-4">
              <span className="tnum text-ink-3">~9 weeks</span> — typical platform build
            </span>
          </div>
        </Reveal>

        <div className="process-list relative">
          {/* The track. An SVG line rather than a div, so DrawSVG can render
              progress along the geometry itself. */}
          <svg
            className="absolute top-0 bottom-0 left-0 w-px overflow-visible md:left-[6.5rem]"
            preserveAspectRatio="none"
            viewBox="0 0 1 100"
            aria-hidden
          >
            <line x1="0.5" y1="0" x2="0.5" y2="100" stroke="var(--color-line)" strokeWidth="1" />
            <line
              data-draw
              x1="0.5"
              y1="0"
              x2="0.5"
              y2="100"
              stroke="var(--color-accent)"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          <ol>
            {phases.map((phase) => (
              <li key={phase.index} className="relative pl-8 md:pl-[9.5rem]">
                <Reveal>
                  <div className="border-b border-line py-9 lg:py-11">
                    <span
                      data-node
                      className="absolute left-0 h-1.5 w-1.5 -translate-x-1/2 translate-y-2 rotate-45 md:left-[6.5rem]"
                      style={{ background: "var(--color-ink-5)" }}
                      aria-hidden
                    />

                    <span className="label absolute left-0 hidden translate-y-1 md:block">
                      {phase.duration}
                    </span>

                    <div className="grid gap-x-12 gap-y-4 lg:grid-cols-12">
                      <div className="lg:col-span-5">
                        <div className="mb-3 flex items-baseline gap-4">
                          <span className="index-num">{phase.index}</span>
                          <h3 className="display text-[1.6rem] text-ink lg:text-[2rem]">
                            {phase.name}
                          </h3>
                        </div>
                        <span className="label md:hidden">{phase.duration}</span>
                      </div>

                      <div className="lg:col-span-4">
                        <p className="max-w-[42ch] leading-relaxed text-ink-2">{phase.summary}</p>
                      </div>

                      <ul className="lg:col-span-3">
                        {phase.outputs.map((o) => (
                          <li
                            key={o}
                            className="mono border-t border-line py-2 text-[0.76rem] text-ink-4 first:border-t-0"
                          >
                            {o}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
