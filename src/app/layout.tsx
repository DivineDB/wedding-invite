import type { Metadata, Viewport } from "next";
import {
  Bodoni_Moda,
  Cinzel_Decorative,
  Cormorant_Infant,
  Plus_Jakarta_Sans,
  Pinyon_Script,
  Tiro_Devanagari_Hindi,
} from "next/font/google";
import "./globals.css";
import { weddingConfig } from "@/config/wedding";

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-bodoni",
  display: "swap",
});

const cinzelDecorative = Cinzel_Decorative({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-cinzel-decorative",
  display: "swap",
});

const cormorantInfant = Cormorant_Infant({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant-infant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jakarta",
  display: "swap",
});

const pinyonScript = Pinyon_Script({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-pinyon-script",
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
  description: `You are cordially invited to celebrate the wedding of ${weddingConfig.couple.brideFull} and ${weddingConfig.couple.groomFull} (${weddingConfig.datesDisplay}) in Gwalior & Jaipur.`,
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
  themeColor: "#F6EFE2",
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
      className={`${bodoni.variable} ${cinzelDecorative.variable} ${cormorantInfant.variable} ${jakarta.variable} ${pinyonScript.variable} ${tiroDevanagari.variable} antialiased`}
    >
      <body className="min-h-screen bg-[#EAE1D0] font-serif text-[#1C1917] selection:bg-[#7A281D]/15 selection:text-[#7A281D]">
        {/* Global subtle cotton-paper grain overlay */}
        <div
          aria-hidden="true"
          className="paper-grain-overlay pointer-events-none fixed inset-0 z-50"
        />
        {children}
      </body>
    </html>
  );
}
