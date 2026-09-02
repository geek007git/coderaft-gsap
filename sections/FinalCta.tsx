import Reveal from "@/components/Reveal";
import SplitReveal from "@/components/SplitReveal";
import Magnetic from "@/components/Magnetic";
import { finalCta, studio } from "@/content/site";

/**
 * The close, and the third and last time the serif speaks.
 *
 * The ending is powerful because it becomes simpler: one question, one action,
 * and a great deal of nothing. No field, no gradient, no bordered call-out. The
 * page has spent nine sections proving competence; the last screen only has to
 * be confident enough to stop.
 *
 * The contact details sit small along the foot, so the question is never
 * competing with a form.
 */
export default function FinalCta() {
  return (
    <section id="contact" className="movement-open relative">
      <div className="page">
        <div className="grid-12">
          <Reveal as="p" className="t-eyebrow col-span-2 mb-14 lg:col-span-2 lg:mb-20">
            Contact
          </Reveal>

          <div className="col-span-4 md:col-span-8 lg:col-span-9 lg:col-start-4">
            <SplitReveal
              as="h2"
              className="t-editorial mb-16 lg:mb-24"
              style={{ fontSize: "var(--text-statement)" }}
              granularity="lines"
              stagger={0.11}
            >
              {finalCta.lines.join(" ")}
            </SplitReveal>

            <Reveal>
              <Magnetic strength={14}>
                <a href={`mailto:${studio.email}`} className="btn">
                  {finalCta.action}
                  <span className="arrow" aria-hidden>
                    →
                  </span>
                </a>
              </Magnetic>
            </Reveal>
          </div>
        </div>

        {/* Detail, held at the foot */}
        <Reveal delay={0.08}>
          <dl className="grid-12 mt-20 border-t border-line pt-8 lg:mt-28">
            <div className="col-span-2 md:col-span-3 lg:col-span-3">
              <dt className="t-eyebrow mb-2">Direct</dt>
              <dd>
                <a href={`mailto:${studio.email}`} className="t-mono link text-[0.82rem] text-ink">
                  {studio.email}
                </a>
              </dd>
            </div>
            <div className="col-span-2 md:col-span-3 lg:col-span-3">
              <dt className="t-eyebrow mb-2">Response</dt>
              <dd className="t-mono text-[0.82rem] text-ink-2">Within 24 hours</dd>
            </div>
            <div className="col-span-4 md:col-span-2 lg:col-span-3">
              <dt className="t-eyebrow mb-2">Status</dt>
              <dd className="t-mono text-[0.82rem]" style={{ color: "var(--color-accent)" }}>
                {studio.availability}
              </dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
