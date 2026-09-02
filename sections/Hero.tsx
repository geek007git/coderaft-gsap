"use client";

import { useRef } from "react";
import HeroVideo from "./HeroVideo";
import SplitReveal from "@/components/SplitReveal";
import Magnetic from "@/components/Magnetic";
import { gsap, MOTION, useIsomorphicLayoutEffect } from "@/animations/gsap";
import { prefersReducedMotion } from "@/utils/device";
import { heroLines, heroSupport, studio } from "@/content/site";

/**
 * The cinematic opening.
 *
 * Pinned by ScrollTrigger rather than stuck by CSS. ScrollSmoother translates
 * the content wrapper, which takes position: sticky out of play entirely — so
 * the takeover is done properly, with a pin and a scrubbed exit, and the next
 * movement climbs over a held frame.
 *
 * pinSpacing is false on purpose. With spacing on, ScrollTrigger reserves an
 * extra viewport for the pin and the next section starts below the hero instead
 * of climbing over it — and because the scrub fades the hero out, that reserved
 * viewport would read as a blank screen.
 *
 * With scripting off there is no pin and no scrub: the hero is simply a
 * full-height opening screen, which is a perfectly good thing to be.
 */
export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const ground = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      // Supporting elements. The headline runs its own SplitText reveal and the
      // two are timed to overlap rather than queue.
      gsap.from("[data-hero-fade]", {
        opacity: 0,
        y: 20,
        duration: 1.2,
        delay: 0.7,
        stagger: 0.1,
      });

      gsap
        .timeline({
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "+=100%",
            scrub: MOTION.scrub,
            pin: true,
            pinSpacing: false,
            anticipatePin: 1,
          },
        })
        .to(content.current, { yPercent: -18, opacity: 0, ease: "none" }, 0)
        .to(ground.current, { scale: 1.08, filter: "brightness(0.55)", ease: "none" }, 0);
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

      <div className="page relative flex h-full flex-col justify-end pb-14 lg:pb-20">
        <div ref={content}>
          <p data-hero-fade className="label mb-8 lg:mb-10">
            <span style={{ color: "var(--color-accent)" }}>{studio.role}</span>
            <span className="mx-3 text-ink-5">/</span>
            {studio.location}
          </p>

          <SplitReveal
            as="h1"
            className="script-display text-d1 text-ink"
            granularity="words"
            delay={0.35}
            stagger={0.07}
            immediate
          >
            {heroLines.join(" ")}
          </SplitReveal>

          <div className="mt-10 flex flex-col gap-10 lg:mt-14 lg:flex-row lg:items-end lg:justify-between">
            <p data-hero-fade className="lead max-w-[36ch] text-ink-2">
              {heroSupport}
            </p>

            <div data-hero-fade>
              <Magnetic strength={12}>
                <a href="#work" className="action">
                  View our work
                  <span className="arrow" aria-hidden>
                    →
                  </span>
                </a>
              </Magnetic>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue, outside the fading content so it stays readable for the
          moment before the page starts moving. */}
      <div
        data-hero-fade
        className="pointer-events-none absolute inset-x-0 bottom-5 flex justify-center"
      >
        <span className="label flex items-center gap-3 text-ink-4">
          Scroll to explore
          <span className="hero-cue inline-block" aria-hidden>
            ↓
          </span>
        </span>
      </div>
    </section>
  );
}
