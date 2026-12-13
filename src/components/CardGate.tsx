"use client";

import { useState } from "react";
import { motion } from "framer-motion";

interface CardGateProps {
  guestName: string | null;
  onUnseal: () => void;
  onOpened: () => void;
}

const EASE_SILK: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function CardGate({ guestName, onUnseal, onOpened }: CardGateProps) {
  const [isUnsealing, setIsUnsealing] = useState(false);

  const handleTapSeal = () => {
    if (isUnsealing) return;
    setIsUnsealing(true);
    onUnseal();
  };

  const guestGreeting = guestName ? `For ${guestName}` : "For You & Your Family";

  return (
    <motion.div
      initial={{ scale: 1, opacity: 1 }}
      animate={
        isUnsealing
          ? { scale: 1.08, opacity: 0 }
          : { scale: 1, opacity: 1 }
      }
      transition={{
        duration: 0.85,
        delay: isUnsealing ? 0.25 : 0,
        ease: EASE_SILK,
      }}
      onAnimationComplete={() => {
        if (isUnsealing) onOpened();
      }}
      className="absolute inset-x-0 top-0 z-30 flex h-[calc(100dvh-76px)] flex-col items-center justify-between overflow-hidden bg-[#FAF7F2] px-6 py-8 text-center select-none sm:h-[82dvh]"
      aria-label="Wedding invitation envelope cover"
    >
      {/* Minimal Ganesha Emblem & Delicate Fraunces Small-Caps Header */}
      <motion.div
        animate={isUnsealing ? { opacity: 0, y: -8 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="relative z-10 flex flex-col items-center gap-2.5 pt-1"
      >
        <img
          src="/art/ganeshicon.png"
          alt="Lord Ganesha emblem"
          className="h-12 w-12 bg-transparent object-contain drop-shadow-[0_0_0.5px_rgba(140,98,30,0.4)]"
        />
        <div className="flex items-center justify-center gap-3">
          <span className="h-[1px] w-10 bg-[#C6922C]/50" />
          <span className="font-sculptural text-[10.5px] font-medium uppercase tracking-[0.26em] text-[#7A281D]">
            Wedding Invitation
          </span>
          <span className="h-[1px] w-10 bg-[#C6922C]/50" />
        </div>
      </motion.div>

      {/* Full-Bleed Envelope Illustration with Native Embossed P & J Wax Seal */}
      <motion.div
        animate={isUnsealing ? { y: -14 } : { y: 0 }}
        transition={{ duration: 0.35, ease: EASE_SILK }}
        className="relative flex w-full flex-1 items-center justify-center"
      >
        <div className="relative w-full max-w-[380px]">
          <img
            src="/art/envelope-open.png"
            alt="Handcrafted cotton envelope sealed with a terracotta P & J wax seal"
            fetchPriority="high"
            decoding="async"
            className="pointer-events-none block h-auto w-full object-contain mix-blend-multiply [mask-image:radial-gradient(ellipse_82%_82%_at_50%_50%,black_65%,transparent_98%)]"
          />

          {/* Subtle non-blocking diagonal gold light shimmer over the native wax seal */}
          <motion.div
            aria-hidden="true"
            animate={{ opacity: [0.15, 0.55, 0.15], x: [-6, 6, -6] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute top-[62%] left-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background:
                "linear-gradient(125deg, transparent 25%, rgba(230, 198, 103, 0.45) 50%, transparent 75%)",
            }}
          />

          {/* Invisible accessible tap target directly over the native P & J wax seal */}
          <button
            type="button"
            onClick={handleTapSeal}
            aria-label="Tap the P & J wax seal to open invitation"
            className="absolute top-[62%] left-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7A281D]"
          />
        </div>
      </motion.div>

      {/* Personalized Guest Line & Quiet Editorial Prompt */}
      <motion.div
        animate={isUnsealing ? { opacity: 0, y: -10 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: EASE_SILK }}
        className="relative z-10 flex flex-col items-center pb-4"
      >
        <h1 className="font-sculptural text-[26px] font-normal italic leading-snug text-[#1C1917]">
          {guestGreeting}
        </h1>

        <div className="mt-3 flex items-center justify-center gap-2">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#C6922C]"
          />
          <span className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[#7A281D]">
            Tap the seal to open
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}
