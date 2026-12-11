"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarPlus, MapPin } from "lucide-react";
import {
  weddingConfig,
  type GuestSide,
  type WeddingEvent,
} from "@/config/wedding";
import { downloadEventIcs } from "@/utils/calendar";

interface CeremonyDeckProps {
  side: GuestSide;
}

const ROMAN_NUMERALS = ["I", "II", "III", "IV"];
const SHORT_LABELS: Record<string, string> = {
  "mehendi-sundowner": "MEHENDI",
  "sangeet-night": "SANGEET",
  "royal-baraat-pheras": "WEDDING & PHERAS",
  "grand-reception": "RECEPTION",
};

function CeremonyCard({
  event,
  index,
}: {
  event: WeddingEvent;
  index: number;
}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const plaqueRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);

  const [selectedSwatchIdx, setSelectedSwatchIdx] = useState<number>(0);

  const activeSwatch = event.paletteHexes[selectedSwatchIdx];
  const roman = ROMAN_NUMERALS[index] ?? `${index + 1}`;
  const shortLabel = SHORT_LABELS[event.id] ?? event.venueCity.toUpperCase();

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const plaque = plaqueRef.current;
    const sheen = sheenRef.current;
    if (!wrapper || !plaque || !sheen) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      gsap.set(plaque, { y: 0, rotateX: 0 });
      gsap.set(sheen, { opacity: 0 });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapper,
          start: "top 90%",
          end: "top 34%",
          scrub: 0.55,
        },
      });

      tl.fromTo(
        plaque,
        {
          y: 36,
          rotateX: 6,
          transformOrigin: "50% 80%",
        },
        {
          y: 0,
          rotateX: 0,
          ease: "power2.out",
        },
        0
      ).fromTo(
        sheen,
        {
          xPercent: -120,
          opacity: 0.85,
        },
        {
          xPercent: 120,
          opacity: 0.25,
          ease: "none",
        },
        0
      );
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  const handleDownloadIcs = () => {
    downloadEventIcs({
      id: event.id,
      title: event.title,
      coupleNames: `${weddingConfig.couple.brideFirst} & ${weddingConfig.couple.groomFirst}`,
      startDateIso: event.isoStart,
      endDateIso: event.isoEnd,
      venueName: event.venueName,
      venueAddress: event.venueAddress,
      dressCode: event.dressCodeTitle,
      mapsUrl: event.mapsUrl,
    });
  };

  return (
    <div ref={wrapperRef} style={{ perspective: "1000px" }}>
      <article className="relative overflow-hidden rounded-sm p-3.5 shadow-[0_16px_36px_-12px_rgba(28,25,23,0.18)]">
        {/* Full-bleed Cobalt-Blue Mughal Toile Outer Frame */}
        <img
          src="/art/card-toile-back.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Arched Warm-Ivory Vellum Plaque with scroll-linked entrance & diagonal foil sheen */}
        <div
          ref={plaqueRef}
          className="relative z-10 overflow-hidden rounded-t-[140px] rounded-b-sm border border-[#1E3A8A]/25 bg-[#FAF5EB]/96 px-6 py-7 text-center shadow-[0_8px_24px_rgba(28,25,23,0.12)] will-change-transform"
        >
          {/* Diagonal brushed-gold foil sheen gliding across plaque on scroll */}
          <div
            ref={sheenRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 -left-1/2 w-[200%] will-change-transform"
            style={{
              background:
                "linear-gradient(115deg, transparent 25%, rgba(212, 163, 89, 0.12) 44%, rgba(230, 198, 103, 0.3) 50%, rgba(212, 163, 89, 0.12) 56%, transparent 75%)",
            }}
          />

          {/* Inner hairline border */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[6px] rounded-t-[134px] rounded-b-[2px] border border-[#1E3A8A]/20"
          />

          <div className="relative z-10">
            {/* Roman Numeral Ceremony Tag */}
            <p className="font-ornate text-[11px] font-bold uppercase tracking-[0.2em] text-[#1E3A8A]">
              {roman} &middot; {shortLabel}
            </p>

            {/* 30px Bodoni Moda Title */}
            <h3 className="mt-2 font-display text-[30px] font-semibold leading-tight tracking-[-0.02em] text-[#1C1917]">
              {event.title}
            </h3>

            <div className="mx-auto my-3.5 h-[1px] w-14 bg-[#7A281D]/30" />

            {/* Readable Date, Time & Venue */}
            <div className="space-y-1 font-serif text-[16px] font-medium text-[#3F3A36]">
              <p>{event.date}</p>
              <p className="italic">{event.time}</p>
              <p className="pt-0.5 font-semibold text-[#1C1917]">
                {event.venueName}, {event.venueCity}
              </p>
            </div>

            {/* Interactive Dress-Code Swatches with Animated Ink-Halo Rings & Crossfading Shade Notes */}
            <div className="mt-5 flex flex-col items-center">
              <p className="font-serif text-[13px] font-semibold uppercase tracking-[0.14em] text-[#4A433D]">
                Dress Code &middot; {event.dressCodeTitle}
              </p>

              <div
                role="radiogroup"
                aria-label={`${event.title} dress code palette`}
                className="mt-3 flex items-center justify-center gap-3.5"
              >
                {event.paletteHexes.map((swatch, sIdx) => {
                  const isSelected = selectedSwatchIdx === sIdx;
                  return (
                    <button
                      key={swatch.hex}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => setSelectedSwatchIdx(sIdx)}
                      aria-label={`${swatch.name} — ${swatch.fabric}`}
                      className="relative flex h-7 w-7 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A281D]"
                    >
                      {/* Animated ink-halo ring */}
                      {isSelected && (
                        <motion.span
                          layoutId={`ink-halo-${event.id}`}
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 30,
                          }}
                          aria-hidden="true"
                          className="absolute inset-0 rounded-full border-[1.5px] border-[#7A281D] shadow-[0_0_0_2px_rgba(122,40,29,0.14)]"
                        />
                      )}
                      <span
                        className={`block h-5 w-5 rounded-full border border-[#1C1917]/15 shadow-xs transition-transform duration-200 ${
                          isSelected ? "scale-100" : "hover:scale-110"
                        }`}
                        style={{ backgroundColor: swatch.hex }}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Crossfading Shade Notes */}
              <div className="mt-2.5 min-h-[42px] w-full max-w-[260px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSwatch.hex}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-0.5"
                  >
                    <p className="font-serif text-[14.5px] font-medium italic text-[#7A281D]">
                      {activeSwatch.name} &middot; {activeSwatch.fabric}
                    </p>
                    <p className="font-serif text-[13px] italic leading-snug text-[#4A433D]">
                      {activeSwatch.tip}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Clean Action Row */}
            <div className="mt-5 flex items-center justify-center gap-5 border-t border-[#DFD3BE] pt-4 font-serif text-[14px] font-semibold italic text-[#1C1917]">
              <a
                href={event.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 underline decoration-[#7A281D]/50 underline-offset-4 transition-colors hover:text-[#7A281D]"
              >
                <MapPin className="h-3.5 w-3.5 text-[#7A281D]" aria-hidden="true" />
                Open Map
              </a>
              <span aria-hidden="true" className="text-[#DFD3BE]">
                &middot;
              </span>
              <button
                type="button"
                onClick={handleDownloadIcs}
                className="inline-flex cursor-pointer items-center gap-1.5 underline decoration-[#7A281D]/50 underline-offset-4 transition-colors hover:text-[#7A281D]"
              >
                <CalendarPlus
                  className="h-3.5 w-3.5 text-[#7A281D]"
                  aria-hidden="true"
                />
                Add to Calendar
              </button>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}

export function CeremonyDeck({ side }: CeremonyDeckProps) {
  const visibleEvents = weddingConfig.events.filter(
    (ev) => side === "all" || ev.allowedSides.includes(side)
  );

  return (
    <section
      aria-label="Wedding Ceremonies"
      className="bg-[#F6EFE2] pb-6 pt-5"
    >
      <div className="mb-5 px-6 text-center">
        <p className="font-ornate text-[11px] font-bold uppercase tracking-[0.22em] text-[#1E3A8A]">
          The Celebrations
        </p>
        <h2 className="mt-1 font-display text-[30px] font-semibold tracking-[-0.02em] text-[#7A281D]">
          Order of Ceremonies
        </h2>
        <div className="mx-auto mt-2.5 h-[1px] w-14 bg-[#7A281D]/30" />
      </div>

      <div className="space-y-6 px-5">
        {visibleEvents.map((event, index) => (
          <CeremonyCard key={event.id} event={event} index={index} />
        ))}
      </div>
    </section>
  );
}
