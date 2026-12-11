"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { weddingConfig } from "@/config/wedding";

interface CardGateProps {
  guestName: string | null;
  onUnseal: () => void;
  onOpened: () => void;
}

const EASE_SILK: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function CardGate({ guestName, onUnseal, onOpened }: CardGateProps) {
  const [isSplitting, setIsSplitting] = useState(false);

  const handleTapSeal = () => {
    if (isSplitting) return;
    setIsSplitting(true);
    onUnseal();
  };

  const guestGreeting = guestName ? `For ${guestName}` : "For You & Your Family";

  return (
    <div
      className="absolute inset-x-0 top-0 z-30 h-[88dvh] overflow-hidden select-none"
      aria-label="Wedding invitation envelope cover"
    >
      {/* Left Envelope Leaf */}
      <motion.div
        initial={{ x: "0%" }}
        animate={{ x: isSplitting ? "-100%" : "0%" }}
        transition={{ duration: 1.1, ease: EASE_SILK }}
        onAnimationComplete={() => {
          if (isSplitting) onOpened();
        }}
        className="absolute inset-y-0 left-0 w-1/2 overflow-hidden border-r border-[#7A281D]/15 bg-[#F7F2E7] shadow-[8px_0_24px_rgba(28,25,23,0.12)]"
      >
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-[200%]"
          style={{
            WebkitMaskImage:
              "radial-gradient(ellipse 88% 84% at 50% 50%, black 60%, transparent 100%)",
            maskImage:
              "radial-gradient(ellipse 88% 84% at 50% 50%, black 60%, transparent 100%)",
          }}
        >
          <img
            src="/art/envelope-open.png"
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover object-center mix-blend-multiply"
          />
        </div>
      </motion.div>

      {/* Right Envelope Leaf */}
      <motion.div
        initial={{ x: "0%" }}
        animate={{ x: isSplitting ? "100%" : "0%" }}
        transition={{ duration: 1.1, ease: EASE_SILK }}
        className="absolute inset-y-0 right-0 w-1/2 overflow-hidden border-l border-[#7A281D]/15 bg-[#F7F2E7] shadow-[-8px_0_24px_rgba(28,25,23,0.12)]"
      >
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-[200%]"
          style={{
            WebkitMaskImage:
              "radial-gradient(ellipse 88% 84% at 50% 50%, black 60%, transparent 100%)",
            maskImage:
              "radial-gradient(ellipse 88% 84% at 50% 50%, black 60%, transparent 100%)",
          }}
        >
          <img
            src="/art/envelope-open.png"
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover object-center mix-blend-multiply"
          />
        </div>
      </motion.div>

      {/* Centered Guest Greeting, Wax Seal & Tap Prompt */}
      <motion.div
        initial={{ opacity: 1, scale: 1 }}
        animate={
          isSplitting
            ? { opacity: 0, scale: 0.96 }
            : { opacity: 1, scale: 1 }
        }
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="relative z-10 flex h-full flex-col items-center justify-between px-8 py-10 text-center"
      >
        <div className="flex flex-col items-center">
          <span className="font-devanagari text-[13px] tracking-wide text-[#7A281D]">
            ॥ श्री गणेशाय नमः ॥
          </span>
          <p className="mt-1.5 font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-[#1E3A8A]">
            Shubh Vivah
          </p>
        </div>

        {/* Center Wax Seal & Guest Name */}
        <div className="flex flex-col items-center">
          <button
            type="button"
            onClick={handleTapSeal}
            aria-label="Tap the seal to open wedding invitation"
            className="group relative flex h-24 w-24 cursor-pointer items-center justify-center rounded-full border-2 border-[#C6922C] bg-gradient-to-br from-[#8E3224] via-[#7A281D] to-[#5C1A12] shadow-[0_14px_30px_rgba(122,40,29,0.4),inset_0_2px_8px_rgba(255,248,230,0.28)] transition-transform duration-300 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7A281D]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-[6px] rounded-full border border-[#C6922C]/75"
            />
            <span className="font-sculptural text-[20px] font-semibold tracking-[0.08em] text-[#F7F2E7]">
              P &amp; J
            </span>
          </button>

          <h1 className="font-sculptural mt-5 text-[30px] font-semibold leading-tight text-[#7A281D]">
            {weddingConfig.couple.brideFirst} &amp; {weddingConfig.couple.groomFirst}
          </h1>

          <p className="mt-2 rounded-full border border-[#7A281D]/20 bg-[#F7F2E7]/85 px-4 py-1 font-sans text-[13px] font-medium text-[#1C1917] backdrop-blur-xs">
            {guestGreeting}
          </p>
        </div>

        <div className="mb-2 flex flex-col items-center">
          <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7A281D]">
            Tap the seal to open
          </span>
          <span className="mt-1 font-sans text-[12px] text-[#1C1917]/80">
            19 – 21 February 2027 · Gwalior &amp; Jaipur
          </span>
        </div>
      </motion.div>
    </div>
  );
}
