"use client";

import { useRef } from "react";
import Reveal from "@/components/Reveal";
import { projectVisuals } from "@/components/ProjectVisuals";
import { gsap, MOTION, useIsomorphicLayoutEffect } from "@/animations/gsap";
import { prefersReducedMotion } from "@/utils/device";
import { projects, type Project } from "@/content/site";

/**
 * Selected work, read across rather than down.
 *
 * On desktop the section pins and the track scrubs horizontally, so six case
 * studies occupy one held frame instead of two screens of scrolling each. The
 * distance is measured from the real track width via a function-based end with
 * invalidateOnRefresh, so it stays correct after a resize or a font swap —
 * hard-coding that number is the usual reason these break.
 *
 * Below 1024px the pin is never created: horizontal scroll-jacking on a touch
 * device fights the gesture the visitor already has. gsap.matchMedia reverts
 * the whole thing at the breakpoint, and the track falls back to a normal
 * vertical stack in CSS.
 *
 * The visuals are drawn in code — vector renders in each product vocabulary —
 * so the section carries no image requests at all.
 */
function Panel({ project, index }: { project: Project; index: number }) {
  const Visual = projectVisuals[project.id];

  return (
    <article className="work-panel">
      <div className="grid h-full grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14">
        {/* Visual */}
        <div className="lg:col-span-7">
          <div className="relative aspect-[16/10] w-full overflow-hidden border border-line bg-[#0a0c0b]">
            {Visual ? <Visual /> : null}
          </div>
          <span className="sr-only">{project.name} interface</span>
        </div>

        {/* Metadata */}
        <div className="lg:col-span-5">
          <div className="mb-6 flex items-baseline gap-4">
            <span
              className="mono text-[0.7rem] tracking-[0.18em]"
              style={{ color: "var(--color-accent)" }}
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="h-px flex-1 bg-line" />
            <span className="label">{project.year}</span>
          </div>

          <h3 className="display text-d4 mb-4 text-ink lg:text-[2.4rem]">{project.name}</h3>

          <p className="mb-7 max-w-[44ch] leading-relaxed text-ink-2">{project.summary}</p>

          <dl className="mb-7 grid grid-cols-3 gap-5 border-y border-line py-5">
            {project.metrics.map((m) => (
              <div key={m.label}>
                <dd className="display tnum mb-1 text-[1.35rem] text-ink">{m.value}</dd>
                <dt className="label text-[0.58rem]">{m.label}</dt>
              </div>
            ))}
          </dl>

          <ul className="flex flex-wrap gap-x-4 gap-y-1.5">
            {project.stack.map((tech) => (
              <li key={tech} className="mono text-[0.74rem] text-ink-4">
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

export default function Work() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLSpanElement>(null);

  useIsomorphicLayoutEffect(() => {
    const el = root.current;
    const trackEl = track.current;
    if (!el || !trackEl || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        // Measured lazily so a resize recomputes it rather than reusing a stale
        // width captured at build time.
        const distance = () => trackEl.scrollWidth - el.offsetWidth;

        const tl = gsap.to(trackEl, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: MOTION.scrub,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        if (progress.current) {
          gsap.fromTo(
            progress.current,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top top",
                end: () => `+=${distance()}`,
                scrub: MOTION.scrub,
                invalidateOnRefresh: true,
              },
            }
          );
        }

        return () => tl.kill();
      });

      return () => mm.revert();
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="work" className="work-section relative">
      <div className="page pt-20 lg:pt-28">
        <Reveal>
          <div className="mb-10 flex items-baseline justify-between border-b border-line-2 pb-5">
            <h2 className="label">Selected work</h2>
            <span className="mono tnum text-[0.7rem] text-ink-4">
              {String(projects.length).padStart(2, "0")} / 75
            </span>
          </div>
        </Reveal>
      </div>

      <div ref={track} className="work-track">
        {projects.map((project, i) => (
          <Panel key={project.id} project={project} index={i} />
        ))}
      </div>

      {/* Rail position, driven by the same scrub */}
      <div className="page hidden pb-10 lg:block">
        <div className="flex items-center gap-5">
          <div className="h-px flex-1 bg-line">
            <span
              ref={progress}
              className="block h-px origin-left"
              style={{ background: "var(--color-accent)", transform: "scaleX(0)" }}
            />
          </div>
          <span className="label">Scroll to advance</span>
        </div>
      </div>
    </section>
  );
}
