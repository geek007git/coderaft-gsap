import Reveal from "@/components/Reveal";
import SplitReveal from "@/components/SplitReveal";
import ScrollText from "@/components/ScrollText";
import { statementBody, statementLines } from "@/content/site";

/**
 * The editorial statement that takes over from the hero.
 *
 * Deliberately almost empty. This is the first moment of stillness on the page,
 * and it only works because nothing competes with the sentence — no image, no
 * panel, no supporting column. The whitespace is the design.
 *
 * Split at line granularity rather than characters: the sentence is the subject
 * here, so it should assemble line by line.
 */
export default function Statement() {
  return (
    <section className="movement-open relative" aria-label="Statement">
      <div className="page">
        <Reveal as="p" className="label mb-14 lg:mb-20">
          What we do
        </Reveal>

        <SplitReveal
          as="h2"
          className="title-card text-d2 max-w-[16ch] text-ink"
          granularity="lines"
          stagger={0.1}
        >
          {statementLines.join(" ")}
        </SplitReveal>

        {/* Held out to the right so the block reads as two weights rather than
            one column, and given its own scroll to resolve into. */}
        <div className="mt-20 flex justify-end lg:mt-32">
          <ScrollText className="lead max-w-[56ch] text-ink" end="top 30%">
            {statementBody}
          </ScrollText>
        </div>
      </div>
    </section>
  );
}
