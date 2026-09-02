import Reveal from "@/components/Reveal";
import { capabilities } from "@/content/site";

/**
 * Capabilities as an editorial index — a numbered row per practice, separated
 * by hairlines.
 *
 * Explicitly not four cards. The row is the oldest and most legible way to set
 * a list of equals, and it lets the disciplines column carry real density
 * without every practice needing its own box.
 *
 * The hover is one gesture done properly: the title steps right, its rule draws
 * across, and the disciplines lift out of grey. Nothing scales, nothing glows.
 */
export default function Capabilities() {
  return (
    <section id="capabilities" className="movement relative">
      <div className="page">
        <Reveal>
          <div className="flex items-baseline justify-between border-b border-line-2 pb-5">
            <h2 className="label">Capabilities</h2>
            <span className="mono tnum text-[0.7rem] text-ink-4">
              {String(capabilities.length).padStart(2, "0")}
            </span>
          </div>
        </Reveal>

        <ul>
          {capabilities.map((cap, i) => (
            <Reveal as="li" key={cap.id} delay={i * 0.04}>
              <article className="group grid grid-cols-1 gap-x-10 gap-y-5 border-b border-line py-9 transition-colors duration-500 hover:border-line-3 lg:grid-cols-12 lg:py-11">
                <span className="index-num lg:col-span-1 lg:pt-2">{cap.index}</span>

                <div className="lg:col-span-4">
                  <h3 className="display relative inline-block text-[1.7rem] text-ink transition-transform duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2 lg:text-[2.1rem]">
                    {cap.title}
                    <span
                      className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 transition-transform duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                      style={{ background: "var(--color-accent)" }}
                    />
                  </h3>
                </div>

                <p className="max-w-[46ch] leading-relaxed text-ink-2 lg:col-span-4">
                  {cap.statement}
                </p>

                <ul className="flex flex-wrap gap-x-5 gap-y-2 lg:col-span-3">
                  {cap.disciplines.map((d) => (
                    <li
                      key={d}
                      className="mono text-[0.76rem] text-ink-4 transition-colors duration-500 group-hover:text-ink-3"
                    >
                      {d}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
