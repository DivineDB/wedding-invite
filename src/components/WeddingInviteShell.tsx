"use client";

import { useEffect, useRef, useState } from "react";
import { useGuestParams } from "@/hooks/useGuestParams";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { CardGate } from "@/components/CardGate";
import { HeroSection } from "@/components/HeroSection";
import { EditorialInvite } from "@/components/EditorialInvite";
import { CeremonyDeck } from "@/components/CeremonyDeck";
import { FooterAndRsvp } from "@/components/FooterAndRsvp";

const CORE_ART_ASSETS = [
  "/art/ganeshicon.png",
  "/art/envelope-open.png",
  "/art/haveli-hero.png",
  "/art/editorial-margins.png",
  "/art/card-toile-back.png",
  "/art/jharokha-footer.png",
];

export function WeddingInviteShell() {
  const { guestName, side } = useGuestParams();
  const [hasUnsealed, setHasUnsealed] = useState(false);
  const [gateOpened, setGateOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [loadedCount, setLoadedCount] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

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
  const imagesReady = loadedCount >= CORE_ART_ASSETS.length;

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

  const handleUnseal = () => {
    setHasUnsealed(true);
  };

  return (
    <SmoothScrollProvider enabled={hasUnsealed}>
      <div className="min-h-screen w-full py-0 sm:py-1">
        <audio ref={audioRef} src="/audio/shehnai.mp3" loop preload="none" />

        {/* Single Centered Physical Cotton Card */}
        <main
          className={`relative mx-auto my-0 max-w-[430px] overflow-clip rounded-none bg-[#F7F2E7] shadow-[0_24px_60px_-15px_rgba(28,25,23,0.28)] sm:my-6 sm:rounded-[24px] ${
            !gateOpened ? "min-h-[100dvh] max-h-[100dvh] sm:min-h-[88dvh] sm:max-h-[88dvh]" : ""
          }`}
        >
          {/* Subtle 3% fibrous cotton-paper grain inside card */}
          <div
            aria-hidden="true"
            className="cotton-grain pointer-events-none absolute inset-0 z-40"
          />

          {/* Minimal top hairline loading bar while core illustrations load */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-0 top-0 z-50 h-[2px] overflow-hidden bg-[#8C621E]/15 transition-opacity duration-500 ${
              imagesReady ? "opacity-0" : "opacity-100"
            }`}
          >
            <div
              className="h-full bg-gradient-to-r from-[#C6922C] to-[#7A281D] transition-all duration-300 ease-out"
              style={{ width: `${loadProgress}%` }}
            />
          </div>

          {/* Inside-Card Envelope Gate */}
          {!gateOpened && (
            <CardGate
              guestName={guestName}
              onUnseal={handleUnseal}
              onOpened={() => setGateOpened(true)}
            />
          )}

          {/* Hero Masthead + Uncropped Haveli Courtyard */}
          <HeroSection isPlaying={isPlaying} onToggleAudio={toggleAudio} />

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
