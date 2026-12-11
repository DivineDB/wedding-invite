"use client";

import { useRef, useState } from "react";
import { useGuestParams } from "@/hooks/useGuestParams";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { CardGate } from "@/components/CardGate";
import { HeroSection } from "@/components/HeroSection";
import { EditorialInvite } from "@/components/EditorialInvite";
import { CeremonyDeck } from "@/components/CeremonyDeck";
import { FooterAndRsvp } from "@/components/FooterAndRsvp";

export function WeddingInviteShell() {
  const { guestName, side } = useGuestParams();
  const [hasUnsealed, setHasUnsealed] = useState(false);
  const [gateOpened, setGateOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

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

  const handleUnseal = () => {
    setHasUnsealed(true);
    startAudio();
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
