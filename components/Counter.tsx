"use client";

import { useRef } from "react";
import { gsap, useIsomorphicLayoutEffect } from "@/animations/gsap";
import { prefersReducedMotion } from "@/utils/device";

/**
 * A figure that counts up when it arrives.
 *
 * The server renders the final value, so the number is correct in the HTML, for
 * search engines, and with scripting off. The count is applied on top of that
 * afterwards — never the other way round, which is how these usually ship
 * showing a permanent zero when the script fails.
 *
 * snap keeps it on integers; the suffix carries any unit so the tween only ever
 * handles a number.
 */
export default function Counter({
  value,
  suffix = "",
  prefix = "",
  className = "",
  duration = 1.6,
}: {
  value: number;
  suffix?: string;
  prefix?: string;
  className?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const counter = { value: 0 };

      gsap.to(counter, {
        value,
        duration,
        ease: "power2.out",
        snap: { value: 1 },
        scrollTrigger: { trigger: el, start: "top 88%" },
        onUpdate: () => {
          el.textContent = `${prefix}${counter.value.toLocaleString("en-US")}${suffix}`;
        },
      });
    }, el);

    return () => ctx.revert();
  }, [value, suffix, prefix, duration]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {value.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}
