"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { weddingConfig } from "@/config/wedding";

interface HeroSectionProps {
  isPlaying: boolean;
  onToggleAudio: () => void;
  isReady?: boolean;
}

const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function HeroSection({
  isPlaying,
  onToggleAudio,
  isReady = true,
}: HeroSectionProps) {
  const artContainerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: artContainerRef,
    offset: ["start end", "end start"],
  });

  const artY = useTransform(scrollYProgress, [0, 1], [0, 12]);

  return (
    <header className="relative flex min-h-[100dvh] flex-col justify-between overflow-hidden bg-gradient-to-b from-[#FAF4E8] via-[#F7ECDA] to-[#F6E4C8]">
      {/* Soft Morning Sunlight Halo */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.94 }}
        animate={isReady ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }}
        transition={{ duration: 1.1, ease: LUXURY_EASE }}
        className="pointer-events-none absolute inset-x-0 top-0 h-[380px]"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 78% 58% at 50% 24%, rgba(255, 252, 245, 0.85) 0%, rgba(198, 146, 44, 0.08) 55%, transparent 100%)",
        }}
      />

      {/* Single Clean Hairline Frame that Feathers Into the Haveli Sky */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={isReady ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.9, delay: 0.1, ease: LUXURY_EASE }}
        className="pointer-events-none absolute inset-x-3.5 top-3.5 h-[360px] rounded-t-[14px] border-x border-t border-[#8C621E]/22 [mask-image:linear-gradient(to_bottom,black_0%,black_55%,transparent_100%)]"
      />

      {/* Minimal Audio Toggle */}
      <motion.button
        type="button"
        onClick={onToggleAudio}
        initial={{ opacity: 0 }}
        animate={isReady ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.6, delay: 0.35, ease: LUXURY_EASE }}
        aria-label={isPlaying ? "Mute wedding music" : "Play wedding music"}
        className="absolute top-6 right-6 z-20 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#8C621E]/25 bg-[#FAF7F2]/80 text-[#7A281D] backdrop-blur-sm transition-colors hover:border-[#7A281D]/50 hover:bg-[#F3E7D2]"
      >
        {isPlaying ? (
          <Volume2 className="h-3.5 w-3.5" />
        ) : (
          <VolumeX className="h-3.5 w-3.5" />
        )}
      </motion.button>

      {/* Clean Top Masthead */}
      <div className="relative z-10 px-6 pt-11 pb-2 text-center">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
          transition={{ duration: 0.7, delay: 0.06, ease: LUXURY_EASE }}
          className="font-devanagari text-[13px] tracking-[0.06em] text-[#7A281D]"
        >
          {weddingConfig.sacredPrelude.ganeshInvocation}
        </motion.p>

        {/* Drawing Hairline Dividers + Ganesha Emblem */}
        <div className="mx-auto mt-3.5 flex items-center justify-center gap-3.5">
          <motion.span
            initial={{ scaleX: 0, opacity: 0 }}
            animate={
              isReady ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }
            }
            transition={{ duration: 0.85, delay: 0.14, ease: LUXURY_EASE }}
            style={{ originX: 1 }}
            className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#8C621E]/50"
          />
          <motion.img
            src="/art/ganeshicon.png"
            alt="Lord Ganesha emblem"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={
              isReady ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }
            }
            transition={{ duration: 0.75, delay: 0.1, ease: LUXURY_EASE }}
            className="h-10 w-10 shrink-0 object-contain mix-blend-multiply drop-shadow-[0_1px_1px_rgba(122,40,29,0.16)]"
          />
          <motion.span
            initial={{ scaleX: 0, opacity: 0 }}
            animate={
              isReady ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }
            }
            transition={{ duration: 0.85, delay: 0.14, ease: LUXURY_EASE }}
            style={{ originX: 0 }}
            className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#8C621E]/50"
          />
        </div>

        {/* Editorial Kicker */}
        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
          transition={{ duration: 0.75, delay: 0.22, ease: LUXURY_EASE }}
          className="mt-3.5 font-sans text-[9.5px] font-semibold uppercase tracking-[0.28em] text-[#1E3A8A]/85"
        >
          Shubh Vivah &middot; Wedding Invitation
        </motion.p>

        {/* Sculptural Couple Title */}
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.9, delay: 0.28, ease: LUXURY_EASE }}
          className="font-sculptural mt-2 text-[37px] font-semibold leading-[1.08] tracking-[-0.015em] text-[#7A281D]"
        >
          {weddingConfig.couple.brideFirst}{" "}
          <span className="font-sculptural text-[28px] font-normal italic text-[#1E3A8A]">
            &amp;
          </span>{" "}
          {weddingConfig.couple.groomFirst}
        </motion.h1>

        {/* Clean Two-Tier Date & Venue Line */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
          transition={{ duration: 0.8, delay: 0.4, ease: LUXURY_EASE }}
          className="mt-3 flex flex-col items-center gap-1"
        >
          <p className="font-sans text-[12.5px] font-medium tracking-[0.08em] text-[#1C1917]">
            19 – 21 February 2027
          </p>
          <p className="font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-[#6B5A45]">
            Shahdol &middot; Satara
          </p>
        </motion.div>
      </div>

      {/* Seamless, Feathered Sandstone Haveli Courtyard Illustration */}
      <motion.div
        ref={artContainerRef}
        initial={{ opacity: 0, y: 18, scale: 1.02 }}
        animate={
          isReady
            ? { opacity: 1, y: 0, scale: 1 }
            : { opacity: 0, y: 18, scale: 1.02 }
        }
        transition={{ duration: 1.05, delay: 0.18, ease: LUXURY_EASE }}
        className="relative -mt-3 w-full overflow-hidden"
      >
        <motion.div
          style={{ y: artY }}
          className="relative will-change-transform"
        >
          <img
            src="/art/haveli-hero.png"
            alt="Monumental sandstone haveli courtyard with cascading green vines and couple walking at the base"
            fetchPriority="high"
            decoding="async"
            className="block h-auto w-full object-contain mix-blend-multiply [mask-image:linear-gradient(to_bottom,transparent_0%,black_15%,black_100%)]"
          />

          {/* Subtle warm afternoon sunlight shimmer */}
          <motion.div
            aria-hidden="true"
            animate={{ opacity: [0.08, 0.2, 0.08] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(125deg, rgba(247,242,231,0) 20%, rgba(198,146,44,0.14) 50%, rgba(247,242,231,0) 80%)",
            }}
          />
        </motion.div>
      </motion.div>
    </header>
  );
}
