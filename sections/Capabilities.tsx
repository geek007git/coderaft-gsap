import Reveal from "@/components/Reveal";
import { capabilities } from "@/content/site";

/**
 * Capabilities as an index, not a feature grid.
 *
 * Each practice is a full-width row on a hairline. The row is generous —
 * substantial vertical space, large title, disciplines held out at the right —
 * so four rows fill a section that four cards would have made feel thin.
 *
 * The hover is one coordinated gesture rather than three competing ones: the
 * number moves to the accent, the title steps right, and the accent rule wipes
 * across the full width of the row. Everything resolves within 500ms.
 */
export default function Capabilities() {
  return (
    <section id="capabilities" className="movement relative">
      <div className="page">
        <Reveal>
          <div className="grid-12 mb-14 lg:mb-20">
            <h2 className="t-eyebrow col-span-2 md:col-span-3 lg:col-span-3">Capabilities</h2>
            <p className="t-lead col-span-4 max-w-[38ch] md:col-span-5 lg:col-span-5 lg:col-start-5">
              Four practices, one team, one pager rotation. The people who design a system are
              the people on call for it.
            </p>
          </div>
        </Reveal>

        <ul className="border-t border-line">
          {capabilities.map((cap, i) => (
            <Reveal as="li" key={cap.id} delay={i * 0.05}>
              <article className="group relative border-b border-line">
                {/* The wipe. Sits on the row's bottom rule so the whole row
                    reads as the target, not just the words. */}
                <span
                  className="pointer-events-none absolute inset-x-0 bottom-[-1px] h-px origin-left scale-x-0 transition-transform duration-[500ms] ease-[var(--ease)] group-hover:scale-x-100"
                  style={{ background: "var(--color-accent)" }}
                  aria-hidden
                />

                <div className="grid-12 items-baseline py-9 lg:py-12">
                  <span className="t-mono col-span-1 text-[0.7rem] tracking-[0.2em] text-ink-4 transition-colors duration-[340ms] group-hover:text-[var(--color-accent)]">
                    {cap.index}
                  </span>

                  <h3
                    className="t-title col-span-3 transition-transform duration-[500ms] ease-[var(--ease)] group-hover:translate-x-2 md:col-span-4 lg:col-span-4 lg:col-start-2"
                    style={{ fontSize: "var(--text-heading)" }}
                  >
                    {cap.title}
                  </h3>

                  <p className="t-body col-span-4 mt-3 max-w-[42ch] text-[0.95rem] md:col-span-3 lg:col-span-3 lg:col-start-7 lg:mt-0">
                    {cap.statement}
                  </p>

                  <ul className="col-span-4 mt-4 flex flex-wrap gap-x-5 gap-y-1.5 md:col-span-8 lg:col-span-3 lg:col-start-10 lg:mt-0 lg:justify-end">
                    {cap.disciplines.slice(0, 4).map((d) => (
                      <li
                        key={d}
                        className="t-mono text-[0.72rem] text-ink-4 transition-colors duration-[340ms] group-hover:text-ink-3"
                      >
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
