"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { weddingConfig, type GalleryPhoto } from "@/config/wedding";

export function PhotoGallery() {
  const photos = weddingConfig.gallery;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + photos.length) % photos.length
    );
  }, [photos.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % photos.length));
  }, [photos.length]);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showPrev();
      if (event.key === "ArrowRight") showNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  const activePhoto: GalleryPhoto | null =
    activeIndex !== null ? photos[activeIndex] ?? null : null;

  return (
    <section
      aria-label="Wedding Photo Gallery"
      className="relative overflow-hidden border-t border-[#8C621E]/15 bg-[#FAF7F2] px-4 py-12"
    >
      {/* Subtle Warm Cotton-Paper Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 85% 55% at 50% 15%, rgba(247, 238, 222, 0.75) 0%, transparent 100%)",
        }}
      />

      {/* Editorial Section Header */}
      <motion.div
        initial={{ y: 12 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mb-7 px-2 text-center"
      >

        <div className="mx-auto flex items-center justify-center gap-3">
          <span className="h-[1px] w-9 bg-[#8C621E]/40" />
          <p className="font-sans text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#1E3A8A]">
            Moments &amp; Portraits
          </p>
          <span className="h-[1px] w-9 bg-[#8C621E]/40" />
        </div>

        <h2 className="font-sculptural mt-2.5 text-[27px] font-semibold leading-tight text-[#7A281D]">
          Frames of Forever
        </h2>
        <p className="mx-auto mt-1.5 max-w-[310px] text-balance font-sans text-[12px] leading-relaxed text-[#1C1917]/80">
          Intimate portraits before the festivities&nbsp;unfold.
        </p>
      </motion.div>

      {/* Editorial 2-Column Photo Grid (Images Always Visible) */}
      <div className="relative z-10 grid grid-cols-2 gap-2.5 px-1">
        {photos.map((photo, index) => {
          const isWide = photo.span === "wide";
          return (
            <motion.button
              key={photo.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              initial={{ y: 14, scale: 0.985 }}
              whileInView={{ y: 0, scale: 1 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.55,
                delay: (index % 3) * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.985 }}
              aria-label={`View ${photo.caption}`}
              className={`group relative overflow-hidden rounded-xl border border-[#8C621E]/30 bg-[#E9DEC8] p-[3px] text-left shadow-[0_10px_24px_-14px_rgba(28,25,23,0.28)] transition-colors duration-300 hover:border-[#7A281D]/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A281D] ${
                isWide ? "col-span-2 aspect-[16/10]" : "aspect-[4/5]"
              }`}
            >
              <div className="relative h-full w-full overflow-hidden rounded-[9px] bg-[#DFD1B8]">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="eager"
                  decoding="async"
                  className={`h-full w-full object-cover opacity-100 contrast-[0.92] saturate-[0.84] sepia-[0.10] brightness-[1.03] transition-transform duration-700 ease-out group-hover:scale-[1.04] ${
                    photo.focalPoint === "center"
                      ? "object-center"
                      : photo.focalPoint === "bottom"
                        ? "object-bottom"
                        : "object-top"
                  }`}
                />

                {/* Soft cotton-paper warmth veil to harmonize photo contrast with the invite */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[#F7F1E4]/12 mix-blend-soft-light"
                />

                {/* Subtle warm vignette & editorial caption reveal */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1C1917]/60 via-[#1C1917]/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-1 p-3 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                  <p className="font-sculptural text-[13.5px] font-medium leading-tight tracking-[0.01em] text-[#FAF7F2]">
                    {photo.caption}
                  </p>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Subtle Bottom Ornamental Divider Leading Into Itinerary */}
      <div
        aria-hidden="true"
        className="relative z-10 mt-7 flex items-center justify-center gap-3"
      >
        <span className="h-[1px] w-14 bg-[#8C621E]/30" />
        <span className="h-1.5 w-1.5 rotate-45 border border-[#8C621E]/60 bg-[#FAF7F2]" />
        <span className="h-[1px] w-14 bg-[#8C621E]/30" />
      </div>

      {/* Lightbox Viewer */}
      <AnimatePresence>
        {activePhoto && activeIndex !== null && (
          <motion.div
            key="gallery-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1917]/88 px-4 py-6 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-[400px] overflow-hidden rounded-2xl border border-[#8C621E]/35 bg-[#FAF7F2] p-2.5 shadow-[0_28px_64px_-16px_rgba(0,0,0,0.55)]"
            >
              {/* Top Bar: Counter + Close */}
              <div className="mb-2 flex items-center justify-between px-1.5 pt-0.5">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#8C621E]">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(photos.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close photo"
                  className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[#8C621E]/25 bg-[#F7F2E7] text-[#1C1917] transition-colors hover:border-[#7A281D]/50 hover:text-[#7A281D]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Photo Stage */}
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#EFE6D5]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activePhoto.id}
                    src={activePhoto.src}
                    alt={activePhoto.alt}
                    initial={{ opacity: 0.4, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.4 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="h-full w-full object-cover object-top contrast-[0.94] saturate-[0.88] sepia-[0.08] brightness-[1.02]"
                  />
                </AnimatePresence>

                {/* Prev / Next Controls */}
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous photo"
                  className="absolute top-1/2 left-2.5 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#FAF7F2]/40 bg-[#1C1917]/45 text-[#FAF7F2] backdrop-blur-sm transition hover:bg-[#1C1917]/70"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next photo"
                  className="absolute top-1/2 right-2.5 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#FAF7F2]/40 bg-[#1C1917]/45 text-[#FAF7F2] backdrop-blur-sm transition hover:bg-[#1C1917]/70"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              {/* Editorial Caption Footer */}
              <div className="px-2 pt-3 pb-1.5 text-center">
                <p className="font-sculptural text-[17px] font-medium text-[#7A281D]">
                  {activePhoto.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
