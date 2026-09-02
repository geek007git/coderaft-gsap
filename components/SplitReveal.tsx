"use client";

import { useRef, type CSSProperties, type ElementType, type FC, type ReactNode, type Ref } from "react";
import { gsap, SplitText, useIsomorphicLayoutEffect } from "@/animations/gsap";
import { prefersReducedMotion } from "@/utils/device";

type SplitTagProps = {
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  ref?: Ref<HTMLElement>;
};

/**
 * Headline type revealed with SplitText.
 *
 * Two details separate this from the usual "letters fly in":
 *
 * · It splits to lines *and* chars, then masks at the line level. Characters
 *   rise from behind their own line box, so the gesture reads as typesetting
 *   rather than as confetti.
 * · `autoSplit` re-splits when the font swaps or the box resizes, which is the
 *   bug every hand-rolled splitter has — measure before the webfont lands and
 *   every line break is wrong.
 *
 * The original markup is restored on cleanup via `revert()`, so the accessible
 * text is never left as a pile of per-character spans.
 */
export default function SplitReveal({
  children,
  className,
  style,
  as: Tag = "h2",
  /** "chars" for hero-scale lines, "lines" for longer copy. */
  granularity = "chars",
  delay = 0,
  stagger,
  start = "top 82%",
  /** Run on mount rather than on scroll — for content already in view. */
  immediate = false,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  as?: ElementType;
  granularity?: "chars" | "words" | "lines";
  delay?: number;
  stagger?: number;
  start?: string;
  immediate?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const split = SplitText.create(el, {
        type: "lines,words,chars",
        // The mask each line rises out of.
        linesClass: "split-line",
        autoSplit: true,
        onSplit(self) {
          const targets =
            granularity === "chars"
              ? self.chars
              : granularity === "words"
                ? self.words
                : self.lines;

          // Returning the tween lets autoSplit clean it up and replay on
          // re-split instead of stacking a second one on top.
          return gsap.from(targets, {
            yPercent: 108,
            duration: granularity === "chars" ? 0.9 : 1.15,
            delay,
            stagger: stagger ?? (granularity === "chars" ? 0.018 : 0.08),
            ease: "raft",
            ...(immediate ? {} : { scrollTrigger: { trigger: el, start } }),
          });
        },
      });

      return () => split.revert();
    }, el);

    return () => ctx.revert();
  }, [granularity, delay, stagger, start, immediate]);

  const Component = Tag as FC<SplitTagProps>;
  return (
    <Component ref={ref} className={className} style={style}>
      {children}
    </Component>
  );
}
