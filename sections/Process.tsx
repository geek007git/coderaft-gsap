"use client";

import { useRef, useState } from "react";
import Reveal from "@/components/Reveal";
import { gsap, useIsomorphicLayoutEffect } from "@/animations/gsap";
import { prefersReducedMotion } from "@/utils/device";
import { phases } from "@/content/site";

/**
 * The method, as a pinned sequence.
 *
 * The section holds while the visitor scrolls through it, and the active stage
 * changes underneath them: the current phase is full ink, the others drop back
 * to a quiet grey. Only one thing is legible at a time, which is what makes it
 * read as a progression rather than a list.
 *
 * The stage index is derived from scroll progress and written to React state
 * only when it actually changes — six times across the whole section, not once
 * per frame. Everything continuous (the rule, the opacity ramp) is animated on
 * the DOM by GSAP and never touches React at all.
 *
 * Below the breakpoint, and on reduced motion, the pin is never created and the
 * phases read as an ordinary numbered list with every stage visible. The names
 * are the studio's real six, not a generic five-step funnel.
 */
export default function Process() {
  const root = useRef<HTMLElement>(null);
  const last = useRef(0);
  const [active, setActive] = useState(0);

  useIsomorphicLayoutEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const st = createStageScroll(el, phases.length, (i) => {
          if (i === last.current) return;
          last.current = i;
          setActive(i);
        });
        return () => st.kill();
      });

      return () => mm.revert();
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="process" className="movement relative">
      <div className="page">
        <Reveal>
          <div className="grid-12 mb-14 lg:mb-16">
            <h2 className="t-eyebrow col-span-2 md:col-span-3 lg:col-span-3">Process</h2>
            <p className="t-lead col-span-4 max-w-[36ch] md:col-span-5 lg:col-span-5 lg:col-start-5">
              Every expensive mistake is cheap in week one. That is the whole method.
            </p>
            <p className="t-mono col-span-2 hidden text-[0.78rem] text-ink-4 lg:col-span-2 lg:col-start-11 lg:block lg:text-right">
              ~9 weeks
            </p>
          </div>
        </Reveal>

        {/* The pinned frame */}
        <div className="process-frame grid-12 items-start">
          {/* Stage index */}
          <ol className="col-span-4 md:col-span-8 lg:col-span-6">
            {phases.map((phase, i) => {
              const on = i === active;
              return (
                <li key={phase.index} className="border-b border-line last:border-b-0">
                  <div className="flex items-baseline gap-6 py-5 lg:py-6">
                    <span
                      className="t-mono t-num text-[0.7rem] tracking-[0.2em] transition-colors duration-[500ms]"
                      style={{ color: on ? "var(--color-accent)" : "var(--color-ink-5)" }}
                    >
                      {phase.index}
                    </span>
                    <h3
                      className="t-title transition-all duration-[500ms] ease-[var(--ease)]"
                      style={{
                        fontSize: "var(--text-heading)",
                        color: on ? "var(--color-ink)" : "var(--color-ink-5)",
                        transform: on ? "translateX(6px)" : "none",
                      }}
                    >
                      {phase.name}
                    </h3>
                    <span className="t-eyebrow ml-auto hidden lg:block">
                      {on ? phase.duration : ""}
                    </span>
                  </div>

                  {/* Below the pin breakpoint every stage shows its own detail,
                      because there is no active state to carry it. */}
                  <div className="pb-6 lg:hidden">
                    <p className="t-body mb-4 max-w-[46ch] text-[0.95rem]">{phase.summary}</p>
                    <ul className="flex flex-wrap gap-x-4 gap-y-1.5">
                      {phase.outputs.map((o) => (
                        <li key={o} className="t-mono text-[0.72rem] text-ink-4">
                          {o}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ol>

          {/* Active detail — desktop only, since the list carries it below */}
          <div className="hidden lg:col-span-5 lg:col-start-8 lg:block">
            <div className="border-t border-line pt-6">
              <span className="t-eyebrow mb-5 block" style={{ color: "var(--color-accent)" }}>
                {phases[active].duration}
              </span>
              <p className="t-lead mb-8 max-w-[38ch]">{phases[active].summary}</p>

              <span className="t-eyebrow mb-3 block">Outputs</span>
              <ul>
                {phases[active].outputs.map((o) => (
                  <li key={o} className="t-mono border-t border-line py-2.5 text-[0.76rem] text-ink-3">
                    {o}
                  </li>
                ))}
              </ul>

              <p className="t-body mt-8 max-w-[40ch] text-[0.9rem] text-ink-4">
                {phases[active].note}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Pins the frame and reports the active stage.
 *
 * Split out so the component body stays readable: this is the only piece of
 * genuine scroll wiring in the section.
 */
function createStageScroll(el: HTMLElement, count: number, onIndex: (i: number) => void) {
  const frame = el.querySelector(".process-frame") as HTMLElement | null;

  return gsap.timeline({
    scrollTrigger: {
      trigger: frame ?? el,
      start: "center center",
      // One viewport of scroll per stage, so each gets equal dwell time.
      end: `+=${count * 60}%`,
      pin: frame ?? el,
      pinSpacing: true,
      scrub: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        // clamp guards the endpoint, where progress reaches exactly 1.
        const i = Math.min(count - 1, Math.floor(self.progress * count));
        onIndex(i);
      },
    },
  }).scrollTrigger!;
}
