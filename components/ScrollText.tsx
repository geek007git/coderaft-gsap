"use client";

import { useRef, type ElementType, type FC, type ReactNode, type Ref } from "react";
import { gsap, MOTION, SplitText, useIsomorphicLayoutEffect } from "@/animations/gsap";
import { prefersReducedMotion } from "@/utils/device";

type TagProps = {
  className?: string;
  children?: ReactNode;
  ref?: Ref<HTMLElement>;
};

/**
 * A passage that brightens word by word as it is scrolled through.
 *
 * The text starts dim and resolves to full ink across the section, tied to
 * scroll position rather than to a trigger. The effect is that the visitor sets
 * their own reading pace and the type keeps up with them — which is why it
 * reads as considered rather than as an animation playing at you.
 *
 * Two details do the work:
 *
 * · The stagger is `each`-based across words with a scrubbed timeline, so the
 *   brightening front moves through the sentence at a constant rate instead of
 *   all words easing together.
 * · Only `opacity` is animated. Colour interpolation per word would be dozens
 *   of paint invalidations per frame; opacity over a fixed ink colour composites
 *   on the GPU and costs effectively nothing.
 */
export default function ScrollText({
  children,
  className,
  as: Tag = "p",
  /** How dim the un-read words are. */
  from = 0.18,
  /** Where the passage finishes resolving, as a scroll position. */
  end = "top 38%",
}: {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  from?: number;
  end?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const split = SplitText.create(el, {
        type: "words",
        autoSplit: true,
        onSplit(self) {
          return gsap.fromTo(
            self.words,
            { opacity: from },
            {
              opacity: 1,
              ease: "none",
              stagger: 0.35,
              scrollTrigger: {
                trigger: el,
                start: "top 82%",
                end,
                scrub: MOTION.scrub,
              },
            }
          );
        },
      });

      return () => split.revert();
    }, el);

    return () => ctx.revert();
  }, [from, end]);

  const Component = Tag as FC<TagProps>;
  return (
    <Component ref={ref} className={className}>
      {children}
    </Component>
  );
}
