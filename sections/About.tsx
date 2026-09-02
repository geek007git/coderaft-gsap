import Reveal from "@/components/Reveal";
import { about, studioStats } from "@/content/site";

/**
 * About, as three plain answers.
 *
 * Each block is a question the visitor is actually asking, answered in one
 * paragraph, set on the grid with the heading held out in the left columns.
 * No cards, no portraits, no values grid — the layout is a hairline and an
 * indent, and that is enough.
 *
 * The figures sit underneath as a single rule of numbers. They are stated, not
 * counted up: a figure that animates is asking to be admired, and these are
 * meant to be checked.
 */
export default function About() {
  return (
    <section id="about" className="movement relative">
      <div className="page">
        <Reveal>
          <div className="grid-12 mb-16 lg:mb-24">
            <h2 className="t-eyebrow col-span-2 md:col-span-3 lg:col-span-3">{about.eyebrow}</h2>
            <p className="t-lead col-span-4 max-w-[34ch] md:col-span-5 lg:col-span-5 lg:col-start-5">
              An engineering studio that stays after delivery.
            </p>
          </div>
        </Reveal>

        <div className="border-t border-line">
          {about.blocks.map((block, i) => (
            <Reveal key={block.heading} delay={i * 0.05}>
              <div className="grid-12 border-b border-line py-10 lg:py-14">
                <h3
                  className="t-title col-span-4 mb-4 md:col-span-8 lg:col-span-3 lg:mb-0"
                  style={{ fontSize: "var(--text-heading)" }}
                >
                  {block.heading}
                </h3>
                <p className="t-body col-span-4 max-w-[58ch] md:col-span-8 lg:col-span-7 lg:col-start-5">
                  {block.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Figures. Stated, not counted up. */}
        <Reveal>
          <dl className="grid-12 mt-16 lg:mt-20">
            {studioStats.map((s) => (
              <div key={s.label} className="col-span-2 md:col-span-4 lg:col-span-3">
                <dd
                  className="t-title t-num mb-2 text-ink"
                  style={{ fontSize: "var(--text-heading)" }}
                >
                  {s.value}
                </dd>
                <dt className="t-eyebrow">{s.label}</dt>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
