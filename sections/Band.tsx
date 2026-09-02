"use client";

import Marquee from "@/components/Marquee";
import { capabilities } from "@/content/site";

/**
 * The band that catches the page as it comes off the hero.
 *
 * It does one job: give the eye something already in motion at the exact moment
 * the pinned hero releases, so the handover reads as continuous rather than as
 * one section ending and another starting. Because the marquee speed is coupled
 * to scroll velocity, it also reports how hard you just scrolled.
 *
 * The words are the four real practices, and they are set again as readable
 * text in the capabilities section directly below — which is why the band
 * itself is aria-hidden.
 */
export default function Band() {
  return (
    <div className="relative border-y border-line py-6 lg:py-8">
      <Marquee duration={30}>
        {capabilities.map((cap) => (
          <span key={cap.id} className="flex items-center">
            <span className="display px-10 text-[1.6rem] whitespace-nowrap text-ink-3 lg:text-[2.4rem]">
              {cap.title}
            </span>
            <span
              className="h-1.5 w-1.5 rotate-45"
              style={{ background: "var(--color-accent)" }}
              aria-hidden
            />
          </span>
        ))}
      </Marquee>
    </div>
  );
}
