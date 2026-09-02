import Reveal from "@/components/Reveal";
import ParallaxMedia from "@/components/ParallaxMedia";
import { projectVisuals } from "@/components/ProjectVisuals";
import { projects, type Project } from "@/content/site";

/**
 * Selected work, as alternating editorial spreads.
 *
 * The composition flips on every entry: metadata in the narrow left columns
 * against a wide visual, then a wide visual against metadata pushed to the far
 * right. Six projects therefore produce a rhythm rather than six identical
 * blocks — and the flip is done with explicit column starts, not `order`, so
 * the DOM sequence still reads correctly to a screen reader and to the tab key.
 *
 * A horizontal pinned rail was tried here and removed: it is a device, and it
 * fought the editorial reading this section is built on. The visuals are drawn
 * in code — vector renders in each product's own vocabulary — so the whole
 * section carries no image requests.
 *
 * Hover is a single coordinated gesture: the visual eases up in scale behind a
 * fixed frame, the title steps right, the metadata lifts out of grey, and the
 * contextual cursor names the action.
 */
function Entry({ project, index }: { project: Project; index: number }) {
  const Visual = projectVisuals[project.id];
  const mirrored = index % 2 === 1;

  const meta = (
    <div className="flex h-full flex-col justify-between">
      <div>
        <div className="mb-8 flex items-baseline gap-4">
          <span className="t-mono t-num text-[0.7rem] tracking-[0.2em] text-ink-4">
            {project.num}
          </span>
          <span className="h-px flex-1 bg-line" />
        </div>

        <h3
          className="t-title mb-5 transition-transform duration-[500ms] ease-[var(--ease)] group-hover:translate-x-1.5"
          style={{ fontSize: "var(--text-title)" }}
        >
          {project.name}
        </h3>

        <p className="t-body mb-9 max-w-[38ch] text-[0.95rem]">{project.summary}</p>
      </div>

      <dl className="space-y-4">
        <div className="flex items-baseline justify-between border-t border-line pt-3">
          <dt className="t-eyebrow">Year</dt>
          <dd className="t-mono t-num text-[0.78rem] text-ink-2">{project.year}</dd>
        </div>
        <div className="flex items-baseline justify-between border-t border-line pt-3">
          <dt className="t-eyebrow">Category</dt>
          <dd className="t-mono text-right text-[0.78rem] text-ink-2">{project.discipline}</dd>
        </div>
        <div className="border-t border-line pt-3">
          <dt className="t-eyebrow mb-2.5">Technology</dt>
          <dd>
            <ul className="flex flex-wrap gap-x-4 gap-y-1.5">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="t-mono text-[0.74rem] text-ink-4 transition-colors duration-[340ms] group-hover:text-ink-3"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </dd>
        </div>
      </dl>
    </div>
  );

  const visual = (
    <figure className="m-0" data-cursor="View">
      <ParallaxMedia
        className="aspect-[16/10] w-full border border-line bg-[#08080a]"
        amount={4}
      >
        <div className="h-full w-full transition-transform duration-[900ms] ease-[var(--ease)] group-hover:scale-[1.03]">
          {Visual ? <Visual /> : null}
        </div>
      </ParallaxMedia>
      <figcaption className="sr-only">{project.name} interface</figcaption>
    </figure>
  );

  return (
    <Reveal as="article">
      <div className="group grid-12 items-stretch">
        {/* Explicit starts on both children — mixing `order` with column
            placement makes auto-placement unpredictable. */}
        <div
          className={`col-span-4 md:col-span-8 lg:col-span-7 lg:row-start-1 ${
            mirrored ? "lg:col-start-1" : "lg:col-start-5"
          }`}
        >
          {visual}
        </div>

        <div
          className={`col-span-4 mt-8 md:col-span-8 lg:col-span-3 lg:row-start-1 lg:mt-0 ${
            mirrored ? "lg:col-start-9" : "lg:col-start-1"
          }`}
        >
          {meta}
        </div>
      </div>
    </Reveal>
  );
}

export default function Work() {
  return (
    <section id="work" className="movement relative">
      <div className="page">
        <Reveal>
          <div className="grid-12 mb-16 lg:mb-24">
            <h2 className="t-eyebrow col-span-2 md:col-span-3 lg:col-span-3">Selected work</h2>
            <p className="t-lead col-span-4 max-w-[36ch] md:col-span-5 lg:col-span-5 lg:col-start-5">
              Systems in production. No mockups, no coming soon.
            </p>
            <p className="t-mono t-num col-span-2 hidden text-[0.78rem] text-ink-4 lg:col-span-2 lg:col-start-11 lg:block lg:text-right">
              {String(projects.length).padStart(2, "0")} of 75
            </p>
          </div>
        </Reveal>

        <div className="space-y-28 lg:space-y-44">
          {projects.map((project, i) => (
            <Entry key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
