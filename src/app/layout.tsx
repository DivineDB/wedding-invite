import type { Metadata, Viewport } from "next";
import {
  Fraunces,
  Playfair_Display,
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

const tiroDevanagari = Tiro_Devanagari_Hindi({
  subsets: ["devanagari", "latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-devanagari",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: `${weddingConfig.couple.brideFirst} & ${weddingConfig.couple.groomFirst} | ${weddingConfig.couple.hashtag}`,
  description: `You are cordially invited to celebrate the wedding of ${weddingConfig.couple.brideFull} and ${weddingConfig.couple.groomFull} (${weddingConfig.datesDisplay}) in Shahdol & Satara.`,
  openGraph: {
    title: `${weddingConfig.couple.brideFirst} & ${weddingConfig.couple.groomFirst} · ${weddingConfig.datesDisplay}`,
    description: weddingConfig.locationsDisplay,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${weddingConfig.couple.brideFirst} & ${weddingConfig.couple.groomFirst} · ${weddingConfig.datesDisplay}`,
    description: weddingConfig.locationsDisplay,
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
      className={`${fraunces.variable} ${playfair.variable} ${spaceGrotesk.variable} ${tiroDevanagari.variable} antialiased`}
    >
      <body className="sandstone-woven-backdrop min-h-screen bg-[#D8C7A8] font-sans text-[#1C1917] selection:bg-[#7A281D]/15 selection:text-[#7A281D]">
        {children}
      </body>
    </html>
  );
}
