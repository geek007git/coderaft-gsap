"use client";

import { footerLinks, studio } from "@/content/site";

/**
 * A minimal close.
 *
 * The wordmark is set very large and narrowed on the width axis so it reads as
 * one mass rather than seven loose letters, and it is cropped by the section —
 * the page ends on a piece of type, not on a call-out.
 */
export default function Footer() {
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
        <div className="grid-12 pb-16">
          <div className="col-span-4 md:col-span-8 lg:col-span-4">
            <p className="t-eyebrow mb-5">{studio.role}</p>
            <p className="t-body mb-7 max-w-[32ch] text-[0.95rem]">
              We design, engineer, deploy and operate software systems — and still answer the
              phone in year three.
            </p>
            <a href={`mailto:${studio.email}`} className="t-mono link text-[0.82rem] text-ink">
              {studio.email}
            </a>
          </div>

          {Object.entries(footerLinks).map(([group, links]) => (
            <nav
              key={group}
              className="col-span-2 mt-10 md:col-span-2 lg:col-span-2 lg:col-start-auto lg:mt-0"
              aria-label={group}
            >
              <h2 className="t-eyebrow mb-5">{group}</h2>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => go(e, link.href)}
                      className="text-[0.88rem] text-ink-3 transition-colors duration-[340ms] hover:text-ink"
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
        <div className="overflow-hidden border-t border-line pt-10">
          <span
            className="t-display t-narrow block leading-[0.78] text-ink"
            style={{ fontSize: "clamp(3rem, 17.5vw, 16rem)" }}
          >
            {studio.name}
          </span>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="t-eyebrow">
            © {new Date().getFullYear()} {studio.name} — {studio.location}
          </p>
          <a
            href="#top"
            onClick={(e) => go(e, "#top")}
            className="t-eyebrow group flex items-center gap-2 transition-colors duration-[340ms] hover:text-ink"
          >
            Back to top
            <span
              className="inline-block transition-transform duration-[340ms] group-hover:-translate-y-0.5"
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
