"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { SplitText } from "gsap/SplitText";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { Observer } from "gsap/Observer";
import { CustomEase } from "gsap/CustomEase";
import { useLayoutEffect, useEffect } from "react";

/**
 * One GSAP registration, and one motion vocabulary, for the whole site.
 *
 * The vocabulary matters more than any individual animation. Scrub values that
 * differ per section (0.5 here, 0.8 there, `true` somewhere else) are the main
 * reason a long page feels uneven as you move down it — each section catches up
 * to the scroll at a different rate, so the page never settles into one weight.
 * Everything scrubbed on this site uses MOTION.scrub.
 */
if (typeof window !== "undefined") {
  gsap.registerPlugin(
    ScrollTrigger,
    ScrollSmoother,
    SplitText,
    DrawSVGPlugin,
    ScrambleTextPlugin,
    Observer,
    CustomEase
  );

  // The house curve: a long, late deceleration. It is what makes a move read as
  // weighted rather than springy, and it carries every entrance.
  CustomEase.create("raft", "0.16, 1, 0.3, 1");
  // A softer partner for anything that has to come back down again.
  CustomEase.create("raft-soft", "0.33, 1, 0.4, 1");

  gsap.defaults({ ease: "raft", duration: 1.05 });

  // Entrances are read once, on the way down.
  ScrollTrigger.defaults({ toggleActions: "play none none none" });

  // limitCallbacks throttles onUpdate/onToggle to actual state changes rather
  // than firing them every tick — a measurable reduction in main-thread work on
  // a page with this many triggers.
  ScrollTrigger.config({
    limitCallbacks: true,
    ignoreMobileResize: true,
  });
}

/** GSAP setup must run before paint, or the un-animated state flashes. */
export const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * The shared motion constants. Change smoothness here, not in twelve files.
 */
export const MOTION = {
  /** Every scrubbed timeline on the site uses this. One catch-up rate. */
  scrub: 0.9,
  /** Entrance travel, in px. Small — an entrance should be felt, not watched. */
  rise: 26,
  /** Entrance duration. */
  dur: 1.15,
  /** Stagger between siblings entering together. */
  stagger: 0.08,
  /** Where an entrance fires relative to the viewport. */
  start: "top 86%",
} as const;

export const EASE = {
  raft: "raft",
  soft: "raft-soft",
  out: "power3.out",
  expo: "expo.out",
  inOut: "power2.inOut",
} as const;

export {
  gsap,
  ScrollTrigger,
  ScrollSmoother,
  SplitText,
  DrawSVGPlugin,
  ScrambleTextPlugin,
  Observer,
  CustomEase,
};
