import type { Metadata, Viewport } from "next";
import { Archivo, Figtree, JetBrains_Mono } from "next/font/google";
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
 * The hero headline face.
 *
 * Loaded as a variable font, so the 700 the headline asks for is a real weight
 * cut rather than a synthesised one — which is the main thing that was wrong
 * with the previous setting.
 */
const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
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
      className={`${archivo.variable} ${figtree.variable} ${jetbrains.variable}`}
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
