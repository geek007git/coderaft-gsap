import type { Metadata, Viewport } from "next";
import { Archivo, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import Nav from "@/sections/Nav";
import Cursor from "@/components/Cursor";
import "./globals.css";

/**
 * Three families, three registers.
 *
 * Archivo is the technical voice — hero, titles, navigation. Its width axis is
 * loaded because the display sizes here genuinely use it.
 *
 * Instrument Serif is the human voice, and it appears exactly three times: the
 * manifesto, the philosophy, and the closing question. Restricting it to those
 * moments is what gives them weight; used everywhere it would be decoration.
 *
 * JetBrains Mono carries every number, label, index and piece of metadata.
 */
const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
  axes: ["wdth"],
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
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
    "We design, engineer, deploy and operate software systems. Product engineering, intelligent systems and infrastructure, built to survive real load.",
  openGraph: {
    title: "Coderaft — Software Engineering Studio",
    description: "Software built with intention.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0b",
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
      className={`${archivo.variable} ${instrument.variable} ${jetbrains.variable}`}
    >
      <body>
        <a href="#work" className="skip-link">
          Skip to content
        </a>

        {/* Both live outside the smoother: ScrollSmoother transforms
            #smooth-content, and position: fixed does not survive that. */}
        <Nav />
        <Cursor />

        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
