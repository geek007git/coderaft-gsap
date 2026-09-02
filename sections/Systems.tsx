import Reveal from "@/components/Reveal";
import SplitReveal from "@/components/SplitReveal";
import ScrollText from "@/components/ScrollText";
import BackgroundField from "@/webgl/BackgroundField";
import { systemsStatement, tiers } from "@/content/site";

/**
 * How the studio thinks about systems.
 *
 * This is the one place the WebGL field appears. It sits behind the type at low
 * opacity, doing the job an abstract field can actually do here — suggesting
 * structure and flow beneath the surface, which is this section argument. It is
 * absent on reduced motion, data saver, and weak devices, and the section is
 * composed so that its absence reads as a design decision rather than a hole.
 *
 * data-speed is read by ScrollSmoother: below 1 lags behind the scroll, above 1
 * leads it. A small split between the two columns gives the section depth
 * without a single hand-written parallax tween.
 *
 * The seven tiers below are the studio real reference architecture.
 */
export default function Systems() {
  return (
    <section id="systems" className="movement-open relative overflow-hidden">
      {/* Its own ground, so the field has something to sit against */}
      <div className="absolute inset-0" style={{ background: "var(--color-base)" }} aria-hidden />
      <BackgroundField intensity={1} />
      <div className="grain pointer-events-none absolute inset-0" aria-hidden />

      <div className="page relative">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-6" data-speed="0.95">
            <Reveal as="p" className="label mb-10">
              Systems
            </Reveal>

            <SplitReveal as="h2" className="title-card text-d3 mb-8 text-ink" granularity="chars">
              {systemsStatement.headline}
            </SplitReveal>

            <Reveal delay={0.06}>
              <div className="mb-9 space-y-1">
                {systemsStatement.lines.map((line) => (
                  <p key={line} className="display text-[1.4rem] text-ink-4 lg:text-[1.7rem]">
                    {line}
                  </p>
                ))}
              </div>

              <ScrollText className="lead max-w-[46ch]" end="top 42%">
                {systemsStatement.body}
              </ScrollText>
            </Reveal>
          </div>

          {/* The request path, stated as an index */}
          <div className="lg:col-span-6" data-speed="1.06">
            <Reveal delay={0.1}>
              <div className="mb-5 flex items-baseline justify-between border-b border-line-2 pb-3">
                <span className="label">Request path</span>
                <span className="mono tnum text-[0.7rem] text-ink-4">07 tiers</span>
              </div>

              <ol>
                {tiers.map((tier) => (
                  <li
                    key={tier.id}
                    className="group grid grid-cols-[2.25rem_1fr_auto] items-baseline gap-x-5 border-b border-line py-4 transition-colors duration-500 hover:border-line-3"
                  >
                    <span className="index-num">{tier.index}</span>
                    <div>
                      <h3 className="display text-[1.15rem] text-ink transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5">
                        {tier.name}
                      </h3>
                      <p className="mt-1 max-w-[34ch] text-[0.82rem] leading-relaxed text-ink-4">
                        {tier.role}
                      </p>
                    </div>
                    <span className="mono tnum text-[0.75rem] text-ink-3">{tier.metric.value}</span>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
