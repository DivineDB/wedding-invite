"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { weddingConfig } from "@/config/wedding";

interface HeroSectionProps {
  isPlaying: boolean;
  onToggleAudio: () => void;
}

export function HeroSection({ isPlaying, onToggleAudio }: HeroSectionProps) {
  const artContainerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: artContainerRef,
    offset: ["start end", "end start"],
  });

  const artY = useTransform(scrollYProgress, [0, 1], [-12, 18]);

  return (
    <header className="relative flex min-h-[100dvh] flex-col justify-between bg-[#F7F2E7]">
      {/* Clean Top Masthead in Open Ivory Space */}
      <div className="relative px-6 pt-8 pb-5 text-center">
        <button
          type="button"
          onClick={onToggleAudio}
          aria-label={isPlaying ? "Mute wedding music" : "Play wedding music"}
          className="absolute top-6 right-5 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#7A281D]/25 bg-[#FAF5EB] text-[#7A281D] transition-colors hover:border-[#7A281D]/50 hover:bg-[#D8C7A8]/40"
        >
          {isPlaying ? (
            <Volume2 className="h-3.5 w-3.5" />
          ) : (
            <VolumeX className="h-3.5 w-3.5" />
          )}
        </button>

        <p className="font-devanagari text-[13px] tracking-wide text-[#7A281D]">
          ॥ श्री गणेशाय नमः ॥
        </p>

        {/* Subtle geometric divider with Ganesha emblem */}
        <div className="mx-auto mt-3 flex items-center justify-center gap-3.5">
          <span className="h-[1px] w-12 bg-[#1E3A8A]/30" />
          <img
            src="/art/ganeshicon.png"
            alt="Lord Ganesha emblem"
            className="h-12 w-12 shrink-0 bg-transparent object-contain drop-shadow-[0_0_0.5px_rgba(140,98,30,0.4)]"
          />
          <span className="h-[1px] w-12 bg-[#1E3A8A]/30" />
        </div>

        <h1 className="font-sculptural mt-3 text-[32px] font-semibold leading-[1.12] tracking-[-0.01em] text-[#7A281D]">
          {weddingConfig.couple.brideFirst} &amp; {weddingConfig.couple.groomFirst}
        </h1>

        <p className="mt-2 font-sans text-[13px] font-medium tracking-[0.02em] text-[#1C1917]">
          19 – 21 February 2027 · Shahdol &amp; Satara
        </p>
      </div>

      {/* Full, Uncropped Sandstone Haveli Courtyard Illustration */}
      <div
        ref={artContainerRef}
        className="relative w-full overflow-hidden bg-[#F7F2E7]"
      >
        <motion.div style={{ y: artY }} className="relative will-change-transform">
          <img
            src="/art/haveli-hero.png"
            alt="Monumental sandstone haveli courtyard with cascading green vines and couple walking at the base"
            className="block h-auto w-full object-contain mix-blend-multiply"
          />

          {/* Subtle warm afternoon sunlight shimmer */}
          <motion.div
            aria-hidden="true"
            animate={{ opacity: [0.12, 0.26, 0.12] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(125deg, rgba(247,242,231,0) 20%, rgba(198,146,44,0.16) 50%, rgba(247,242,231,0) 80%)",
            }}
          />
        </motion.div>
      </div>
    </header>
  );
}
