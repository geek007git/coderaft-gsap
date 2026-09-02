"use client";

import { useRef, type ElementType, type FC, type ReactNode, type Ref } from "react";
import { gsap, ScrollTrigger, useIsomorphicLayoutEffect } from "@/animations/gsap";
import { prefersReducedMotion } from "@/utils/device";

/**
 * The props these wrappers actually pass. Casting the tag to a concrete FC is
 * what makes the polymorphism typecheck: a bare ElementType unions every
 * intrinsic element, which resolves the props to never, and, once narrowed,
 * produces a union too large for TypeScript to represent. In React 19 ref is
 * an ordinary prop, so it belongs in here.
 */
type RevealTagProps = {
  className?: string;
  children?: ReactNode;
  ref?: Ref<HTMLElement>;
  "data-animate"?: boolean;
};

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Travel distance in px. Kept small — an entrance should be felt, not watched. */
  distance?: number;
  delay?: number;
  as?: ElementType;
  /** Where in the viewport the reveal fires. */
  start?: string;
}

/**
 * The single scroll entrance used across the site.
 *
 * The element's resting state is its natural one; GSAP sets the hidden state at
 * runtime via `from`. That ordering matters — if the hidden state lived in CSS,
 * a script failure would leave the section permanently invisible.
 */
export default function Reveal({
  children,
  className,
  distance = 24,
  delay = 0,
  as: Tag = "div",
  start = "top 85%",
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from(el, {
        opacity: 0,
        y: distance,
        duration: 1.1,
        delay,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start },
      });
    });

    return () => ctx.revert();
  }, [distance, delay, start]);

  const Component = Tag as FC<RevealTagProps>;
  return (
    <Component ref={ref} className={className} data-animate>
      {children}
    </Component>
  );
}

/**
 * Statement type revealed a line at a time, each line wiping up from behind its
 * own mask. Used only for the three title-card moments — hero, statement, and
 * the closing call — so the gesture keeps its weight.
 *
 * Lines are passed in already split rather than measured at runtime: the copy is
 * authored with its breaks intentional, and splitting live would reflow on every
 * resize and fight the font swap.
 */
export function LineReveal({
  lines,
  className,
  lineClassName,
  as: Tag = "h2",
  stagger = 0.09,
  delay = 0,
  start = "top 80%",
  /** Run on mount instead of on scroll — for the hero, which is already in view. */
  immediate = false,
}: {
  lines: readonly string[];
  className?: string;
  lineClassName?: string;
  as?: ElementType;
  stagger?: number;
  delay?: number;
  start?: string;
  immediate?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const targets = el.querySelectorAll("[data-line]");

      gsap.from(targets, {
        yPercent: 108,
        duration: 1.25,
        delay,
        stagger,
        ease: "expo.out",
        ...(immediate ? {} : { scrollTrigger: { trigger: el, start } }),
      });
    }, el);

    return () => ctx.revert();
  }, [stagger, delay, start, immediate]);

  const Component = Tag as FC<RevealTagProps>;
  return (
    <Component ref={ref} className={className}>
      {lines.map((line) => (
        <span key={line} className="line-mask">
          <span data-line className={`block ${lineClassName ?? ""}`}>
            {line}
          </span>
        </span>
      ))}
    </Component>
  );
}

export { ScrollTrigger };
