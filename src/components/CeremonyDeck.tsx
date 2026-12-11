"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarPlus, MapPin } from "lucide-react";
import {
  weddingConfig,
  type GuestSide,
  type WeddingEvent,
} from "@/config/wedding";
import { downloadEventIcs } from "@/lib/ics";

interface CeremonyDeckProps {
  side: GuestSide;
}

const SHORT_TITLES: Record<string, string> = {
  "mehendi-sundowner": "Mehendi & Sundowner",
  "sangeet-night": "Sangeet Night",
  "royal-baraat-pheras": "Royal Baraat & Pheras",
  "grand-reception": "Grand Reception",
};

function CeremonyCard({
  event,
  index,
}: {
  event: WeddingEvent;
  index: number;
}) {
  const [selectedSwatchIdx, setSelectedSwatchIdx] = useState<number>(0);

  const chapterNumber = String(index + 1).padStart(2, "0");
  const title = SHORT_TITLES[event.id] ?? event.title;
  const activeSwatch = event.paletteHexes[selectedSwatchIdx];

  const handleSaveDate = () => {
    downloadEventIcs(
      event,
      `${weddingConfig.couple.brideFirst} & ${weddingConfig.couple.groomFirst}`
    );
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      whileTap={{ scale: 0.992 }}
      className="relative flex min-h-[88dvh] flex-col justify-center overflow-hidden rounded-2xl p-3.5 shadow-[0_16px_36px_-12px_rgba(28,25,23,0.22)]"
    >
      {/* Full-bleed Cobalt-Blue Mughal Toile Outer Frame */}
      <img
        src="/art/card-toile-back.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Rounded Ivory Cotton Plaque */}
      <div className="relative z-10 overflow-hidden rounded-xl border border-[#1E3A8A]/25 bg-[#F7F2E7]/96 px-5 py-6 shadow-[0_8px_24px_rgba(28,25,23,0.14)]">
        {/* Inner Hairline Frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[6px] rounded-[9px] border border-[#1E3A8A]/15"
        />

        {/* Header: Chapter Number + Ceremony Title */}
        <div className="relative z-10 flex items-baseline justify-between gap-2">
          <div>
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1E3A8A]">
              {chapterNumber} &middot; {event.venueCity}
            </span>
            <h3 className="font-sculptural mt-1 text-[23px] font-semibold leading-tight text-[#7A281D]">
              {title}
            </h3>
            <p className="mt-0.5 font-sans text-[13px] font-medium text-[#1C1917]/85">
              {event.subtitle}
            </p>
          </div>
        </div>

        <div className="my-3.5 h-[1px] w-full bg-[#1E3A8A]/15" />

        {/* Readable Space_Grotesk Timings & Venue */}
        <div className="relative z-10 space-y-2 text-[13px] text-[#1C1917]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-sans font-semibold text-[#1C1917]">
              {event.date}
            </span>
            <span className="font-sans font-semibold text-[#7A281D]">
              {event.time}
            </span>
          </div>

          <div>
            <p className="font-sans text-[13px] font-semibold text-[#1E3A8A]">
              {event.venueName}
            </p>
            <p className="mt-0.5 font-sans text-[12px] leading-relaxed text-[#1C1917]/85">
              {event.venueSnippet}
            </p>
          </div>
        </div>

        {/* Interactive Dress-Code Swatches */}
        <div className="relative z-10 mt-4 rounded-xl border border-[#1E3A8A]/15 bg-[#FAF5EB] p-3.5">
          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7A281D]">
            Attire &middot; {event.dressCodeTitle}
          </p>
          <p className="mt-1 font-sans text-[12px] leading-relaxed text-[#1C1917]/85">
            {event.dressCodeNote}
          </p>

          <div className="mt-3 flex items-center gap-2.5">
            {event.paletteHexes.map((swatch, idx) => {
              const isSelected = idx === selectedSwatchIdx;
              return (
                <button
                  key={swatch.name}
                  type="button"
                  onClick={() => setSelectedSwatchIdx(idx)}
                  aria-label={`Select ${swatch.name} attire swatch`}
                  aria-pressed={isSelected}
                  className={`relative h-7 w-7 cursor-pointer rounded-full border transition-transform duration-200 active:scale-95 ${
                    isSelected
                      ? "scale-110 border-[#7A281D] ring-2 ring-[#C6922C] ring-offset-2 ring-offset-[#FAF5EB]"
                      : "border-[#1C1917]/25 hover:scale-105"
                  }`}
                  style={{ backgroundColor: swatch.hex }}
                />
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeSwatch.name}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
              className="mt-2.5 border-t border-[#1E3A8A]/10 pt-2"
            >
              <p className="font-sans text-[12px] font-semibold text-[#7A281D]">
                {activeSwatch.name}{" "}
                <span className="font-normal text-[#1C1917]">
                  &middot; {activeSwatch.fabric}
                </span>
              </p>
              <p className="mt-0.5 font-sans text-[11px] leading-snug text-[#1C1917]/80">
                {activeSwatch.tip}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Open Map & Save Date */}
        <div className="relative z-10 mt-4 grid grid-cols-2 gap-2.5">
          <a
            href={event.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#1E3A8A]/35 bg-[#FAF5EB] px-3 py-2 font-sans text-[12px] font-semibold text-[#1E3A8A] transition-all hover:border-[#1E3A8A] hover:bg-[#1E3A8A]/5 active:scale-95"
          >
            <MapPin className="h-3.5 w-3.5" />
            Open Map
          </a>

          <button
            type="button"
            onClick={handleSaveDate}
            className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#7A281D] bg-[#7A281D] px-3 py-2 font-sans text-[12px] font-semibold text-[#F7F2E7] transition-all hover:bg-[#621E15] active:scale-95"
          >
            <CalendarPlus className="h-3.5 w-3.5" />
            Save Date
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export function CeremonyDeck({ side }: CeremonyDeckProps) {
  const visibleEvents = weddingConfig.events.filter(
    (event) => side === "all" || event.allowedSides.includes(side)
  );

  return (
    <section aria-label="Wedding Ceremonies" className="relative flex min-h-[100dvh] flex-col justify-center px-4 py-7">
      <div className="mb-5 text-center">
        <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-[#1E3A8A]">
          Celebration Itinerary
        </p>
        <h2 className="font-sculptural mt-1 text-[26px] font-semibold text-[#7A281D]">
          Four Royal Gatherings
        </h2>
      </div>

      <div className="space-y-5">
        {visibleEvents.map((event, index) => (
          <CeremonyCard key={event.id} event={event} index={index} />
        ))}
      </div>
    </section>
  );
}
