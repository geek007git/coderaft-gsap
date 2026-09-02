"use client";

import { useRef } from "react";
import { gsap, useIsomorphicLayoutEffect } from "@/animations/gsap";
import { prefersReducedMotion } from "@/utils/device";
import { footerLinks, studio } from "@/content/site";

/**
 * A minimal close. The wordmark is set very large and narrowed on its width
 * axis so it reads as one mass rather than loose letters, and the index below
 * it is plain text at hairline separations.
 */
export default function Footer() {
  const mark = useRef<HTMLSpanElement>(null);

  useIsomorphicLayoutEffect(() => {
    const el = mark.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      // The wordmark rises out of its own mask as the page bottoms out. It is
      // the last movement on the site, so it is given a slower curve than
      // anything else — the page arrives rather than stops.
      gsap.from(el, {
        yPercent: 100,
        duration: 1.6,
        ease: "raft",
        scrollTrigger: { trigger: el, start: "top 95%" },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith("#")) return;
    e.preventDefault();
    if (href === "#top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-line pt-14 pb-8">
      <div className="page">
        <div className="grid gap-12 pb-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="label mb-5">{studio.role}</p>
            <p className="mb-7 max-w-[34ch] leading-relaxed text-ink-3">
              We design, engineer, deploy, and operate software systems — and still answer the
              phone in year three.
            </p>
            <a href={`mailto:${studio.email}`} className="mono link-underline text-sm text-ink">
              {studio.email}
            </a>
          </div>

          {Object.entries(footerLinks).map(([group, links]) => (
            <nav key={group} className="lg:col-span-2" aria-label={group}>
              <h2 className="label mb-5">{group}</h2>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => go(e, link.href)}
                      className="text-sm text-ink-3 transition-colors hover:text-ink"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Wordmark */}
        {/* data-lag sits on the mask, not on the span. The smoother writes a
            continuous y transform to whatever carries data-lag, and the span is
            already being tweened on yPercent by the reveal — putting both on one
            element makes them overwrite each other every frame. */}
        <div data-lag="0.12" className="overflow-hidden border-t border-line pt-10">
          <span
            ref={mark}
            className="display display-narrow block leading-[0.82] text-ink"
            style={{ fontSize: "clamp(3.2rem, 17vw, 16rem)", letterSpacing: "-0.045em" }}
          >
            {studio.name}
          </span>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="label">
            © {new Date().getFullYear()} {studio.name} — {studio.location}
          </p>
          <a
            href="#top"
            onClick={(e) => go(e, "#top")}
            className="label group flex items-center gap-2 transition-colors hover:text-ink"
          >
            Back to top
            <span
              className="inline-block transition-transform duration-300 group-hover:-translate-y-0.5"
              aria-hidden
            >
              ↑
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
