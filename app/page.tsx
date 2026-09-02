import Hero from "@/sections/Hero";
import Band from "@/sections/Band";
import Statement from "@/sections/Statement";
import Capabilities from "@/sections/Capabilities";
import Work from "@/sections/Work";
import Process from "@/sections/Process";
import Systems from "@/sections/Systems";
import Technology from "@/sections/Technology";
import About from "@/sections/About";
import FinalCta from "@/sections/FinalCta";
import Footer from "@/sections/Footer";

/**
 * Section order.
 *
 * The hero is pinned by ScrollTrigger and the plate below it is opaque, so the
 * page reads as one frame being held and then handed over. The band sits
 * directly after the release deliberately: something is already moving at the
 * moment the pin lets go, which is what keeps the handover from reading as a
 * seam.
 *
 * Nothing here is fixed or sticky — ScrollSmoother transforms this whole
 * subtree, so the navigation lives outside it, in the layout.
 */
export default function Home() {
  return (
    <main id="main">
      <Hero />

      <div className="relative z-10" style={{ background: "var(--color-void)" }}>
        <Band />
        <Statement />
        <Capabilities />
        <Work />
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
