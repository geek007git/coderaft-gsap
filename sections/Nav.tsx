"use client";

import { useEffect, useState } from "react";
import { nav, studio } from "@/content/site";

/**
 * A thin rule across the top, not a floating panel.
 *
 * On scroll it gains a solid ground and a hairline rather than a blur — a
 * translucent bar over a moving video is where the expensive-template look
 * comes from, and a flat fill is both cheaper to composite and quieter.
 */
export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track which section owns the viewport, so the nav reports position.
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

  // Hold the page still behind the mobile index.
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
        className="fixed inset-x-0 top-0 z-60 transition-colors duration-500"
        style={{
          background: scrolled ? "rgba(12,14,13,0.94)" : "transparent",
          borderBottom: `1px solid ${scrolled ? "var(--color-line)" : "transparent"}`,
        }}
      >
        <div className="page">
          <div
            className="flex items-center justify-between transition-all duration-500"
            style={{ height: scrolled ? "4rem" : "5.25rem" }}
          >
            <a
              href="#top"
              onClick={(e) => go(e, "#top")}
              className="display text-[1.05rem] tracking-[-0.03em] text-ink"
              aria-label={`${studio.name} — back to top`}
            >
              {studio.name}
            </a>

            <nav className="hidden items-center gap-10 md:flex" aria-label="Primary">
              {nav.map((link) => {
                const on = active === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => go(e, link.href)}
                    aria-current={on ? "true" : undefined}
                    className="label relative py-1 transition-colors duration-300 hover:text-ink"
                    style={{ color: on ? "var(--color-ink)" : undefined }}
                  >
                    {link.label}
                    <span
                      className="absolute -bottom-0.5 left-0 h-px w-full origin-left transition-transform duration-500"
                      style={{
                        background: "var(--color-accent)",
                        transform: on ? "scaleX(1)" : "scaleX(0)",
                        transitionTimingFunction: "var(--ease-raft)",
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
                className="label hidden text-ink transition-colors hover:text-accent sm:inline-flex"
              >
                Contact
              </a>

              <button
                className="label text-ink md:hidden"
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
                className="flex items-baseline gap-5 border-b border-line py-5"
              >
                <span className="index-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="display text-[2.2rem] text-ink">{link.label}</span>
              </a>
            ))}

            <a
              href="#contact"
              onClick={(e) => go(e, "#contact")}
              className="action mt-10 self-start"
            >
              Start a conversation
              <span className="arrow" aria-hidden>
                →
              </span>
            </a>

            <p className="label mt-10">{studio.email}</p>
          </div>
        </div>
      )}
    </>
  );
}
