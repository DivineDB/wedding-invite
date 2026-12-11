"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useGuestParams } from "@/hooks/useGuestParams";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { VolumetricAtmosphere } from "@/components/VolumetricAtmosphere";
import { EnvelopeGate } from "@/components/EnvelopeGate";
import { HaveliHero } from "@/components/HaveliHero";
import { EditorialInvite } from "@/components/EditorialInvite";
import { CeremonyDeck } from "@/components/CeremonyDeck";
import { JharokhaFooter } from "@/components/JharokhaFooter";
import { ConciergeDrawer } from "@/components/ConciergeDrawer";

type OpeningStage = "ENVELOPE" | "VEIL_OPENING" | "COURTYARD";

function JharokhaLatticeSvg({ side }: { side: "left" | "right" }) {
  return (
    <svg
      viewBox="0 0 200 600"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`h-full w-full opacity-55 ${side === "right" ? "-scale-x-100" : ""}`}
    >
      <defs>
        <pattern
          id={`jali-${side}`}
          width="40"
          height="40"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M20 2 L38 20 L20 38 L2 20 Z"
            fill="none"
            stroke="#B8860B"
            strokeWidth="0.65"
            strokeOpacity="0.45"
          />
          <circle
            cx="20"
            cy="20"
            r="5"
            fill="none"
            stroke="#B8860B"
            strokeWidth="0.55"
            strokeOpacity="0.4"
          />
        </pattern>
      </defs>

      {/* Subtle Mughal lattice fill */}
      <rect width="200" height="600" fill={`url(#jali-${side})`} />

      {/* Delicate arched jharokha linework */}
      <path
        d="M16 588 V140 C16 80 90 55 184 22 V588 Z"
        fill="none"
        stroke="#B8860B"
        strokeWidth="1.2"
        strokeOpacity="0.65"
      />
      <path
        d="M26 578 V148 C26 95 92 70 176 40 V578 Z"
        fill="none"
        stroke="#B8860B"
        strokeWidth="0.7"
        strokeOpacity="0.45"
      />
      {/* Center seam antique-gold edge trim */}
      <line
        x1="199"
        y1="0"
        x2="199"
        y2="600"
        stroke="#B8860B"
        strokeWidth="1.5"
        strokeOpacity="0.6"
      />
    </svg>
  );
}

export function WeddingInviteShell() {
  const { guestName, side } = useGuestParams();
  const [stage, setStage] = useState<OpeningStage>("ENVELOPE");
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const isCourtyard = stage === "COURTYARD";
  const hasUnsealed = stage !== "ENVELOPE";

  useEffect(() => {
    if (stage !== "VEIL_OPENING") return;
    const timer = window.setTimeout(() => {
      setStage("COURTYARD");
    }, 2200);
    return () => window.clearTimeout(timer);
  }, [stage]);

  const startAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.28;
    audio
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  };

  const toggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.volume = 0.28;
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  return (
    <SmoothScrollProvider enabled={isCourtyard}>
      <div className="min-h-screen w-full bg-[#EAE1D0]">
        <audio ref={audioRef} src="/audio/royal-prelude.wav" loop preload="none" />

        <VolumetricAtmosphere
          isPlaying={isPlaying}
          onToggleAudio={toggleAudio}
          showAudioDisc={isCourtyard}
        />

        {/* Dreamy Sandstone & Gold Jharokha Veil (sits behind EnvelopeGate, parts over 1.8s) */}
        {!isCourtyard && (
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-40 flex overflow-hidden"
          >
            {/* Warm Golden Sunbeam Filtering Through Parting Lattice */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={
                stage === "VEIL_OPENING"
                  ? { opacity: [0, 0.9, 0] }
                  : { opacity: 0 }
              }
              transition={{ duration: 1.8, delay: 0.4, ease: "easeInOut" }}
              className="pointer-events-none absolute inset-0 z-20 mix-blend-screen"
              style={{
                background:
                  "radial-gradient(ellipse 46% 85% at 50% 48%, rgba(255,244,206,0.92) 0%, rgba(243,217,139,0.5) 45%, transparent 78%)",
              }}
            />

            {/* Left Sandstone & Gold Jharokha Lattice Panel */}
            <motion.div
              initial={{ x: "0%" }}
              animate={stage === "VEIL_OPENING" ? { x: "-100%" } : { x: "0%" }}
              transition={{
                duration: 1.8,
                delay: 0.4,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative h-full w-1/2 bg-[#EFE5D1]/95 backdrop-blur-[2px] will-change-transform"
            >
              <JharokhaLatticeSvg side="left" />
            </motion.div>

            {/* Right Sandstone & Gold Jharokha Lattice Panel */}
            <motion.div
              initial={{ x: "0%" }}
              animate={stage === "VEIL_OPENING" ? { x: "100%" } : { x: "0%" }}
              transition={{
                duration: 1.8,
                delay: 0.4,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative h-full w-1/2 bg-[#EFE5D1]/95 backdrop-blur-[2px] will-change-transform"
            >
              <JharokhaLatticeSvg side="right" />
            </motion.div>
          </div>
        )}

        {/* Envelope Gate (fixed inset-0 z-50 bg-[#F6EFE2], dissolves over 0.7s on tap) */}
        {!isCourtyard && (
          <EnvelopeGate
            guestName={guestName}
            onUnsealStart={() => setStage("VEIL_OPENING")}
            onStartAudio={startAudio}
          />
        )}

        {/* Mobile-first centered luxury column */}
        <main
          aria-hidden={!isCourtyard}
          className="cotton-paper relative mx-auto min-h-screen w-full max-w-[460px] shadow-[0_0_60px_rgba(28,25,23,0.12)]"
        >
          <HaveliHero hasUnsealed={hasUnsealed} />
          <EditorialInvite guestName={guestName} />
          <CeremonyDeck side={side} />
          <JharokhaFooter />
          <ConciergeDrawer guestName={guestName} side={side} />
        </main>
      </div>
    </SmoothScrollProvider>
  );
}
