import Reveal from "@/components/Reveal";
import SplitReveal from "@/components/SplitReveal";
import Magnetic from "@/components/Magnetic";
import { finalCta, studio } from "@/content/site";

/**
 * The closing call.
 *
 * Typography and space only — no field, no panel, no gradient. After a page
 * this long the most powerful thing available is an empty screen with one
 * sentence on it, and adding an effect here would undercut exactly the
 * confidence the section is trying to project.
 */
export default function FinalCta() {
  return (
    <section id="contact" className="movement-open relative">
      <div className="page">
        <Reveal as="p" className="label mb-14 lg:mb-20">
          Contact
        </Reveal>

        <SplitReveal
          as="h2"
          className="title-card display-narrow text-d2 max-w-[14ch] text-ink"
          granularity="chars"
        >
          {finalCta.lines.join(" ")}
        </SplitReveal>

        <div className="mt-14 flex flex-col gap-10 border-t border-line pt-10 lg:mt-20 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <Magnetic strength={14}>
              <a href={`mailto:${studio.email}`} className="action">
                {finalCta.action}
                <span className="arrow" aria-hidden>
                  →
                </span>
              </a>
            </Magnetic>
          </Reveal>

          <Reveal delay={0.06}>
            <dl className="flex flex-col gap-3 sm:flex-row sm:gap-12">
              <div>
                <dt className="label mb-1.5">Direct</dt>
                <dd>
                  <a
                    href={`mailto:${studio.email}`}
                    className="mono link-underline text-sm text-ink"
                  >
                    {studio.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="label mb-1.5">Response</dt>
                <dd className="mono text-sm text-ink-2">Within 24 hours</dd>
              </div>
              <div>
                <dt className="label mb-1.5">Status</dt>
                <dd className="mono text-sm" style={{ color: "var(--color-accent)" }}>
                  {studio.availability}
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
