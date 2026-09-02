import Reveal from "@/components/Reveal";
import SplitReveal from "@/components/SplitReveal";
import BackgroundField from "@/webgl/BackgroundField";
import { systemsStatement, tiers } from "@/content/site";

/**
 * How a request moves — the studio's real reference architecture.
 *
 * This is the only place WebGL appears on the site, and it is deliberately
 * atmospheric: a slow contour field at low opacity, behind the type, on its own
 * darker ground. It earns its place here and nowhere else, because this is the
 * section arguing that there is structure under the surface — everywhere else
 * it would have been a shader looking for a reason.
 *
 * It renders only where the device can afford it, and the section is composed
 * so that its absence reads as a design decision rather than a hole.
 */
export default function Systems() {
  return (
    <section id="systems" className="movement-open relative overflow-hidden">
      <div className="absolute inset-0" style={{ background: "var(--color-base)" }} aria-hidden />
      <BackgroundField intensity={1} />

      <div className="page relative">
        <div className="grid-12">
          <div className="col-span-4 md:col-span-8 lg:col-span-4" data-speed="0.96">
            <Reveal as="p" className="t-eyebrow mb-10">
              {systemsStatement.eyebrow}
            </Reveal>

            <SplitReveal
              as="h2"
              className="t-title mb-8"
              style={{ fontSize: "var(--text-title)" }}
              granularity="lines"
            >
              {systemsStatement.headline}
            </SplitReveal>

            <Reveal delay={0.06}>
              <p className="t-body max-w-[38ch]">{systemsStatement.body}</p>
            </Reveal>
          </div>

          {/* The path, as an index */}
          <div className="col-span-4 mt-14 md:col-span-8 lg:col-span-6 lg:col-start-7 lg:mt-0" data-speed="1.04">
            <Reveal delay={0.08}>
              <div className="mb-2 flex items-baseline justify-between border-b border-line-2 pb-3">
                <span className="t-eyebrow">Request path</span>
                <span className="t-mono t-num text-[0.72rem] text-ink-4">07 tiers</span>
              </div>

              <ol>
                {tiers.map((tier) => (
                  <li
                    key={tier.id}
                    className="group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-5 border-b border-line py-4 transition-colors duration-[500ms] hover:border-line-3"
                  >
                    <span className="t-mono t-num text-[0.7rem] tracking-[0.2em] text-ink-4">
                      {tier.index}
                    </span>
                    <div>
                      <h3 className="t-title text-[1.05rem] transition-transform duration-[500ms] ease-[var(--ease)] group-hover:translate-x-1.5">
                        {tier.name}
                      </h3>
                      <p className="t-body mt-1 max-w-[34ch] text-[0.82rem] text-ink-3">
                        {tier.role}
                      </p>
                    </div>
                    <span className="t-mono t-num text-[0.74rem] text-ink-3">
                      {tier.metric.value}
                    </span>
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
