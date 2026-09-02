import type { Metadata, Viewport } from "next";
import { Archivo, Caveat, JetBrains_Mono } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import { RevealBatch } from "@/components/Reveal";
import Nav from "@/sections/Nav";
import "./globals.css";

/**
 * Two families, doing separate jobs. Archivo carries every piece of language on
 * the site; its width axis is loaded because the display sizes here genuinely
 * use it. JetBrains Mono carries every number, label and index.
 */
const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
  axes: ["wdth"],
});

/**
 * The hosted fallback for Mistral on the hero headline.
 *
 * Mistral itself is a licensed Linotype face and is not available as a webfont,
 * so it renders only for visitors who happen to have it installed locally —
 * mostly Windows machines with Microsoft Office. Caveat is the closest informal
 * brush script on Google Fonts that also carries a real 700 weight, which
 * Mistral does not have at all.
 */
const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-caveat",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Coderaft — Software Engineering Studio",
  description:
    "We design, engineer, deploy, and operate software systems. Product engineering, intelligent systems and digital experiences — built to survive real load.",
  keywords: [
    "software engineering studio",
    "product engineering",
    "distributed systems",
    "cloud infrastructure",
    "intelligent systems",
    "security engineering",
  ],
  openGraph: {
    title: "Coderaft — Software Engineering Studio",
    description: "We build software that matters.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0c0e0d",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${caveat.variable} ${jetbrains.variable}`}
    >
      <body>
        <a href="#work" className="skip-link">
          Skip to content
        </a>

        {/* Outside the smoother: ScrollSmoother transforms #smooth-content, and
            position: fixed does not survive inside a transformed wrapper. */}
        <Nav />

        {/* One batched entrance trigger for every [data-reveal] on the page,
            mounted once rather than one trigger per element. */}
        <RevealBatch />

        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
