import Reveal from "@/components/Reveal";
import Counter from "@/components/Counter";
import ScrollText from "@/components/ScrollText";
import { principles, studio, studioStats } from "@/content/site";

/**
 * Figures that are counts get counted up; a year does not, because watching
 * 2021 tick past 1500 is nonsense. Parsed from the value rather than hand-
 * flagged, so the content file stays the single source of truth.
 */
function Figure({ value }: { value: string }) {
  const match = /^(\d+)(\D*)$/.exec(value);
  const n = match ? Number(match[1]) : NaN;
  const isCount = match !== null && n < 1000;

  return isCount ? <Counter value={n} suffix={match[2]} /> : <>{value}</>;
}

/**
 * Who the studio is, in its own words.
 *
 * Real figures, real principles, no adjectives doing work that a number could
 * do instead. The stats row is set as a rule of figures rather than four tiles
 * — the hairline between them is enough separation, and it keeps the section
 * from turning into the card grid the rest of the page avoids.
 */
export default function About() {
  return (
    <section id="about" className="movement relative">
      <div className="page">
        <Reveal>
          <h2 className="label mb-12 border-b border-line-2 pb-5 lg:mb-16">About</h2>
        </Reveal>

        <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="display text-d4 mb-8 max-w-[20ch] text-ink">
                An engineering studio that stays after delivery.
              </p>
              <ScrollText className="lead mb-6 max-w-[52ch]" end="top 45%">
                {studio.name} designs, builds, and operates software systems — design through
                operation, because the failures that matter cross those boundaries.
              </ScrollText>
              <p className="max-w-[52ch] leading-relaxed text-ink-3">
                We work with founders, institutions, and engineering teams who need a system to
                still be standing in year three. The people who design a system here are the
                people on call for it.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.06}>
              <dl>
                {studioStats.map((s) => (
                  <div
                    key={s.label}
                    className="flex items-baseline justify-between border-b border-line py-5"
                  >
                    <dt className="label">{s.label}</dt>
                    <dd className="display tnum text-[1.7rem] text-ink lg:text-[2rem]">
                      <Figure value={s.value} />
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>

        {/* Principles */}
        <div className="mt-20 lg:mt-28">
          <Reveal>
            <h3 className="label mb-10 border-b border-line pb-4">How we work</h3>
          </Reveal>

          <div className="grid gap-x-16 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {principles.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.04}>
                <div>
                  <h4 className="mb-3 text-[1.05rem] font-semibold tracking-[-0.02em] text-ink">
                    {p.title}
                  </h4>
                  <p className="max-w-[42ch] text-sm leading-relaxed text-ink-3">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
