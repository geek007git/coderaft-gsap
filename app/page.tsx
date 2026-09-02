import Hero from "@/sections/Hero";
import Manifesto from "@/sections/Manifesto";
import Capabilities from "@/sections/Capabilities";
import Work from "@/sections/Work";
import Philosophy from "@/sections/Philosophy";
import Process from "@/sections/Process";
import Systems from "@/sections/Systems";
import Technology from "@/sections/Technology";
import About from "@/sections/About";
import FinalCta from "@/sections/FinalCta";
import Footer from "@/sections/Footer";

/**
 * The sequence, and why it is this sequence.
 *
 * The page alternates between register and density rather than stacking
 * sections of the same weight:
 *
 *   Hero          video, held, then handed over
 *   Manifesto     serif, near-empty — the first stillness
 *   Capabilities  grotesque index, dense
 *   Work          six editorial spreads, the heaviest run on the page
 *   Philosophy    serif, near-empty — the breath after the work
 *   Process       pinned, one stage legible at a time
 *   Systems       the only WebGL, atmospheric, on its own ground
 *   Technology    typographic field, light
 *   About         three plain answers
 *   Final CTA     serif, one question, then it stops
 *
 * The two quiet serif moments sit either side of the work section on purpose:
 * they are what stop six case studies from reading as a catalogue.
 *
 * Nothing in here is fixed or sticky — ScrollSmoother transforms this whole
 * subtree, so the navigation and cursor live outside it, in the layout.
 */
export default function Home() {
  return (
    <main id="main">
      <Hero />

      {/* The plate that climbs over the held hero. */}
      <div className="relative z-10" style={{ background: "var(--color-void)" }}>
        <Manifesto />
        <Capabilities />
        <Work />
        <Philosophy />
        <Process />
        <Systems />
        <Technology />
        <About />
        <FinalCta />
        <Footer />
      </div>
    </main>
  );
}
