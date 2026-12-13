import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  Cormorant_SC,
  Fraunces,
  Playfair_Display,
  Plus_Jakarta_Sans,
  Space_Grotesk,
  Tiro_Devanagari_Hindi,
} from "next/font/google";
import "./globals.css";
import "@fontsource/instrument-serif";
import "@fontsource/source-code-pro/400.css";
import "@fontsource/source-code-pro/500.css";
import "../styles/showcase.css";
import { weddingConfig } from "@/config/wedding";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: "variable",
  axes: ["SOFT", "opsz"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-space",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const cormorantSc = Cormorant_SC({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-cormorant-sc",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jakarta",
  display: "swap",
});

const tiroDevanagari = Tiro_Devanagari_Hindi({
  subsets: ["devanagari", "latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-devanagari",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://invites.divyanshbaghel.in"
  ),
  title: "Darbar Invites — Luxury Wedding Invitations",
  description:
    "Hand-illustrated digital wedding invitation collections with guest personalization, live RSVP, and custom motion.",
  openGraph: {
    title: "Darbar Invites — Luxury Wedding Invitations",
    description:
      "Hand-illustrated digital wedding invitation collections with guest personalization and live RSVP.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Darbar Invites — Luxury Wedding Invitations",
    description:
      "Bespoke illustrated digital wedding invitation suites with guest personalization and live RSVP.",
  },
};

export const viewport: Viewport = {
  themeColor: "#F7F2E7",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${cormorantSc.variable} ${plusJakarta.variable} ${fraunces.variable} ${playfair.variable} ${spaceGrotesk.variable} ${tiroDevanagari.variable} antialiased`}
    >
      <body className="sandstone-woven-backdrop min-h-screen bg-[#D8C7A8] font-sans text-[#1C1917] selection:bg-[#7A281D]/15 selection:text-[#7A281D]">
        {children}
      </body>
    </html>
  );
}
