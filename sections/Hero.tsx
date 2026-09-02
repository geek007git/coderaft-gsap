"use client";

import { useRef } from "react";
import HeroVideo from "./HeroVideo";
import SplitReveal from "@/components/SplitReveal";
import Magnetic from "@/components/Magnetic";
import { gsap, useIsomorphicLayoutEffect } from "@/animations/gsap";
import { prefersReducedMotion } from "@/utils/device";
import { hero, studio } from "@/content/site";

/**
 * The opening frame.
 *
 * Composition: the video holds the whole field and carries no UI across it. The
 * type sits low and left on the grid — headline in columns 1-8, the supporting
 * statement set small and pushed out to columns 9-12 so the two never form a
 * centred block. The eyebrow and the closing metadata pin the top and bottom
 * left corners. Nothing is centred; the negative space over the video is the
 * composition, not a gap in it.
 *
 * Choreography: eyebrow, then headline, then everything else — three beats,
 * overlapping. The section is pinned with `pinSpacing: false` so the manifesto
 * climbs over a held frame rather than starting beneath a reserved viewport.
 */
export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const ground = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-hero-fade]", {
        opacity: 0,
        y: 16,
        duration: 1.1,
        delay: 0.75,
        stagger: 0.09,
      });

      gsap.from("[data-hero-eyebrow]", { opacity: 0, duration: 1, delay: 0.25 });

      // The recede. Small numbers: the video dims and drifts, the type lifts
      // out. Anything larger reads as a zoom effect rather than a handover.
      gsap
        .timeline({
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "+=100%",
            scrub: 0.7,
            pin: true,
            pinSpacing: false,
            anticipatePin: 1,
          },
        })
        .to(content.current, { yPercent: -16, opacity: 0, ease: "none" }, 0)
        .to(ground.current, { scale: 1.07, filter: "brightness(0.5)", ease: "none" }, 0);
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      id="top"
      className="relative h-svh overflow-hidden"
      aria-label="Introduction"
    >
      <div ref={ground} className="absolute inset-0 will-change-transform">
        <HeroVideo />
      </div>

      {/* Top rail — eyebrow left, index right */}
      <div className="page absolute inset-x-0 top-0 z-10 pt-28 lg:pt-32">
        <div className="grid-12">
          <p data-hero-eyebrow className="t-eyebrow col-span-3 md:col-span-5 lg:col-span-6">
            {hero.eyebrow}
          </p>
          <p
            data-hero-eyebrow
            className="t-eyebrow col-span-1 hidden text-right lg:col-span-6 lg:block"
          >
            Est. {studio.established}
          </p>
        </div>
      </div>

      {/* Statement — low and left */}
      <div className="page relative z-10 flex h-full flex-col justify-end pb-16 lg:pb-20">
        <div ref={content}>
          <div className="grid-12 items-end">
            <SplitReveal
              as="h1"
              className="t-display col-span-4 md:col-span-8 lg:col-span-8"
              style={{ fontSize: "var(--text-hero)" }}
              granularity="chars"
              delay={0.4}
              immediate
            >
              {hero.lines.join(" ")}
            </SplitReveal>

            {/* Pushed to the far columns so the block reads as two weights, not
                one centred stack. */}
            <p
              data-hero-fade
              className="t-body col-span-4 mt-8 max-w-[34ch] text-ink-2 md:col-span-6 lg:col-span-4 lg:col-start-9 lg:mt-0 lg:pb-2"
            >
              {hero.support}
            </p>
          </div>

          <div className="grid-12 mt-12 items-end lg:mt-16">
            <div data-hero-fade className="col-span-4 md:col-span-4 lg:col-span-3">
              <Magnetic strength={10}>
                <a href="#work" className="btn">
                  {hero.action}
                  <span className="arrow" aria-hidden>
                    →
                  </span>
                </a>
              </Magnetic>
            </div>

            <p
              data-hero-fade
              className="t-meta col-span-4 hidden lg:col-span-3 lg:col-start-10 lg:block lg:text-right"
            >
              {studio.location}
            </p>
          </div>
        </div>
      </div>

      {/* Scroll cue: a drawn hairline in the corner, not a bouncing arrow in
          the middle of the frame. */}
      <div
        data-hero-fade
        className="pointer-events-none absolute bottom-0 left-[var(--gutter)] z-10 hidden lg:block"
      >
        <span className="cue-line" aria-hidden />
      </div>
    </section>
  );
}
