"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useGuestParams } from "@/hooks/useGuestParams";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { HeroSection } from "@/components/HeroSection";
import { EditorialInvite } from "@/components/EditorialInvite";
import { CeremonyDeck } from "@/components/CeremonyDeck";
import { FooterAndRsvp } from "@/components/FooterAndRsvp";

const CORE_ART_ASSETS = [
  "/art/ganeshicon.png",
  "/art/haveli-hero.png",
  "/art/editorial-margins.png",
  "/art/card-toile-back.png",
  "/art/jharokha-footer.png",
];

export function WeddingInviteShell() {
  const { guestName, side } = useGuestParams();
  const [isPlaying, setIsPlaying] = useState(false);
  const [loadedCount, setLoadedCount] = useState(0);
  const [minDelayDone, setMinDelayDone] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setMinDelayDone(true), 850);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    let cancelled = false;
    CORE_ART_ASSETS.forEach((src) => {
      const img = new Image();
      const markDone = () => {
        if (!cancelled) {
          setLoadedCount((prev) => prev + 1);
        }
      };
      img.onload = markDone;
      img.onerror = markDone;
      img.src = src;
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const loadProgress = Math.min(
    100,
    Math.round((loadedCount / CORE_ART_ASSETS.length) * 100)
  );
  const isIntroDone = loadedCount >= CORE_ART_ASSETS.length && minDelayDone;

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
    <SmoothScrollProvider enabled={isIntroDone}>
      <div className="w-full py-0 sm:py-6">
        <audio ref={audioRef} src="/audio/shehnai.mp3" loop preload="none" />

        {/* Single Centered Physical Cotton Card */}
        <main className="relative mx-auto my-0 max-w-[430px] overflow-clip rounded-none border-x border-[#8C621E]/20 bg-[#FAF7F2] shadow-[0_24px_60px_-18px_rgba(30,22,14,0.18)] sm:my-2 sm:rounded-[20px] sm:border">
          {/* Subtle 3% fibrous cotton-paper grain inside card */}
          <div
            aria-hidden="true"
            className="cotton-grain pointer-events-none absolute inset-0 z-40"
          />

          {/* Cinematic Loading / Intro Curtain */}
          <AnimatePresence>
            {!isIntroDone && (
              <motion.div
                key="invite-intro-loader"
                initial={{ opacity: 1 }}
                exit={{
                  opacity: 0,
                  scale: 1.02,
                  filter: "blur(8px)",
                  transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
                }}
                className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F7F3EB] px-6 text-center"
              >
                <motion.div
                  initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col items-center"
                >
                  <img
                    src="/art/ganeshicon.png"
                    alt="Lord Ganesha emblem"
                    className="h-12 w-12 object-contain opacity-90"
                  />
                  <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.24em] text-[#8C621E]">
                    Darbar Invites
                  </p>
                  <h2 className="font-sculptural mt-2 text-[28px] font-normal italic text-[#1C1917]">
                    {guestName ? `For ${guestName}` : "Pragati & Rishab"}
                  </h2>

                  {/* Antique-gold hairline progress bar */}
                  <div className="mt-6 h-[1.5px] w-40 overflow-hidden bg-[#8C621E]/20">
                    <motion.div
                      className="h-full bg-gradient-to-r from-[#A67824] via-[#E8C676] to-[#7A281D]"
                      initial={{ width: "8%" }}
                      animate={{ width: `${Math.max(12, loadProgress)}%` }}
                      transition={{ duration: 0.35, ease: "easeOut" }}
                    />
                  </div>
                  <span className="mt-2.5 font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#5E5246]">
                    Preparing Invitation · {loadProgress}%
                  </span>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Hero Masthead + Uncropped Haveli Courtyard */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={isIntroDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          >
            <HeroSection isPlaying={isPlaying} onToggleAudio={toggleAudio} />
          </motion.div>

          {/* Etched Temple & Lotus-Hand Print Sheet */}
          <EditorialInvite guestName={guestName} />

          {/* Cobalt-Toile Framed Ceremony Cards */}
          <CeremonyDeck side={side} />

          {/* Seamless Cobalt Jharokha Finale & Frosted-Ivory RSVP Bar/Card */}
          <FooterAndRsvp guestName={guestName} side={side} />
        </main>
      </div>
    </SmoothScrollProvider>
  );
}
