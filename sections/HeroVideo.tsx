"use client";

import { useEffect, useRef, useState } from "react";
import { shouldLoadHeroVideo } from "@/utils/device";

/** The only visual asset on the site. A 4K master — see the note below. */
const SRC = "/assets/video/15029076_3840_2160_25fps.mp4";

/**
 * The hero's video ground.
 *
 * The source is a single 3840×2160 file of roughly 43 MB, which is far too
 * heavy to sit in the critical path. Three things keep it out of the way:
 *
 *   1. `preload="none"` and no `src` attribute on the server, so the markup
 *      costs nothing and the browser cannot start fetching before first paint.
 *   2. The source is attached in an effect, after mount, so LCP is decided by
 *      the typography rather than by the video.
 *   3. The element fades in only once the browser reports it can actually play.
 *      Until then — and permanently, on data saver — the layered ground below
 *      is what you see, and it is composed to be worth looking at on its own.
 *
 * The right long-term fix is a transcode; that is a build step, not something
 * this component can do.
 */
export default function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !shouldLoadHeroVideo()) return;

    // Attaching the source here rather than in JSX is the whole point: it moves
    // the fetch out of the document's initial resource list.
    el.src = SRC;
    el.load();

    const play = () => {
      // Autoplay can still be refused (low power mode, some mobile settings).
      // A rejected promise is not an error state — the ground stands in.
      el.play().catch(() => {});
    };

    el.addEventListener("canplay", play, { once: true });

    // The hero is sticky, so it stays in the layer tree for the whole page even
    // once the content plate has covered it. Left alone, a 3840x2160 video would
    // go on decoding behind an opaque surface for the entire scroll — the single
    // most expensive thing this page could do. Pause it once it is out of sight.
    let covered = false;
    const onScroll = () => {
      const past = window.scrollY > window.innerHeight * 1.15;
      if (past === covered) return; // only act on the transition
      covered = past;
      if (past) el.pause();
      else el.play().catch(() => {});
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    // Same reasoning for a backgrounded tab.
    const onVisibility = () => {
      if (document.hidden) el.pause();
      else if (!covered) el.play().catch(() => {});
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      el.removeEventListener("canplay", play);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* The composed ground. Present before the video, and instead of it on
          data saver — a still, slightly warm horizon rather than flat black. */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 120% 85% at 62% 32%, #16191d 0%, #0d0f11 45%, #08090a 100%)",
        }}
      />

      <video
        ref={ref}
        className="absolute inset-0 h-full w-full object-cover transition-opacity duration-[1600ms]"
        style={{
          opacity: ready ? 1 : 0,
          transitionTimingFunction: "var(--ease-out-expo)",
        }}
        muted
        loop
        playsInline
        autoPlay
        preload="none"
        // Decorative: the hero's meaning is carried entirely by the headline.
        aria-hidden
        tabIndex={-1}
        onPlaying={() => setReady(true)}
      />

      {/* Readability. Weighted to the lower-left, where the type sits, so the
          right side of the frame stays open instead of being flattened by a
          full-bleed scrim. */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(100deg, rgba(8,9,10,0.92) 0%, rgba(8,9,10,0.72) 34%, rgba(8,9,10,0.30) 62%, rgba(8,9,10,0.55) 100%)",
        }}
      />
      {/* A weighted foot, so the scroll cue and the section edge stay legible. */}
      <div
        className="absolute inset-x-0 bottom-0 h-52"
        style={{ background: "linear-gradient(180deg, transparent, rgba(8,9,10,0.9))" }}
      />
    </div>
  );
}
