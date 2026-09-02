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
 * One GSAP registration for the whole site.
 *
 * Since 3.13 every former Club plugin ships in the public package, so SplitText,
 * ScrollSmoother and DrawSVG are all fair game — they are what the reference
 * site is actually built on.
 *
 * Registering here, in a module every animated component imports, means each
 * plugin attaches exactly once and the defaults below become the site's motion
 * signature rather than something restated in twenty files.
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

  // The house curve. A long, late deceleration — it is what makes a move read
  // as weighted rather than springy, and it is used for every entrance.
  CustomEase.create("raft", "0.16, 1, 0.3, 1");

  gsap.defaults({ ease: "raft", duration: 1.05 });

  // Entrances are read once, on the way down. Replaying them on the way back up
  // makes a long page feel restless.
  ScrollTrigger.defaults({ toggleActions: "play none none none" });
}

/** GSAP setup must run before paint, or the un-animated state flashes. */
export const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export const EASE = {
  raft: "raft",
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
