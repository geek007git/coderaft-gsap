"use client";

import { useEffect, useState } from "react";
import { nav, studio } from "@/content/site";

/**
 * Navigation that stays out of the way.
 *
 * At the top of the page it is nothing but type over the video — no bar, no
 * rule, no fill. It only acquires a ground once you have scrolled past the
 * hero, and even then it is a flat near-black with a single hairline, never a
 * floating panel.
 *
 * The active section is reported by an accent rule that wipes in under the
 * label, and hovering a link dims its siblings — the list tells you where you
 * are without anything growing, glowing, or boxing itself.
 */
export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.75);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const targets = nav
      .map((l) => document.querySelector(l.href))
      .filter((el): el is Element => el !== null);
    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-20% 0px -70% 0px", threshold: [0.02, 0.25, 0.6] }
    );

    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setOpen(false);
    if (href === "#top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-60 transition-colors duration-[500ms]"
        style={{
          background: scrolled ? "rgba(10,10,11,0.92)" : "transparent",
          borderBottom: `1px solid ${scrolled ? "var(--color-line)" : "transparent"}`,
        }}
      >
        <div className="page">
          <div
            className="flex items-center justify-between transition-all duration-[500ms]"
            style={{ height: scrolled ? "4rem" : "5.5rem" }}
          >
            <a
              href="#top"
              onClick={(e) => go(e, "#top")}
              className="t-display text-[0.95rem] tracking-[-0.02em] text-ink"
              aria-label={`${studio.name} — back to top`}
            >
              {studio.name}
            </a>

            <nav
              className="hidden items-center gap-10 md:flex"
              aria-label="Primary"
              onMouseLeave={() => setHovered(null)}
            >
              {nav.map((link) => {
                const on = active === link.href;
                // Siblings recede while one link is hovered.
                const dim = hovered !== null && hovered !== link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => go(e, link.href)}
                    onMouseEnter={() => setHovered(link.href)}
                    aria-current={on ? "true" : undefined}
                    className="t-eyebrow relative py-1 transition-colors duration-[340ms]"
                    style={{ color: dim ? "var(--color-ink-5)" : on ? "var(--color-ink)" : undefined }}
                  >
                    {link.label}
                    <span
                      className="absolute -bottom-0.5 left-0 h-px w-full origin-left transition-transform duration-[500ms] ease-[var(--ease)]"
                      style={{
                        background: "var(--color-accent)",
                        transform: on ? "scaleX(1)" : "scaleX(0)",
                      }}
                      aria-hidden
                    />
                  </a>
                );
              })}
            </nav>

            <div className="flex items-center gap-6">
              <a
                href="#contact"
                onClick={(e) => go(e, "#contact")}
                className="t-eyebrow link hidden text-ink sm:inline-block"
              >
                Contact
              </a>

              <button
                className="t-eyebrow text-ink md:hidden"
                onClick={() => setOpen(!open)}
                aria-expanded={open}
                aria-controls="mobile-index"
              >
                {open ? "Close" : "Menu"}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile index — an editorial list, not a shrunken navbar */}
      {open && (
        <div
          id="mobile-index"
          className="fixed inset-0 z-50 md:hidden"
          style={{ background: "var(--color-void)" }}
        >
          <div className="page flex h-full flex-col justify-center pb-16">
            {nav.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => go(e, link.href)}
                className="flex items-baseline gap-6 border-b border-line py-5"
              >
                <span className="t-mono t-num text-[0.7rem] tracking-[0.2em] text-ink-4">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="t-title text-[2rem] text-ink">{link.label}</span>
              </a>
            ))}

            <a href="#contact" onClick={(e) => go(e, "#contact")} className="btn mt-12 self-start">
              Start a conversation
              <span className="arrow" aria-hidden>
                →
              </span>
            </a>

            <p className="t-mono mt-10 text-[0.8rem] text-ink-3">{studio.email}</p>
          </div>
        </div>
      )}
    </>
  );
}
