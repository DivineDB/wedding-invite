"use client";

import { useState, type PointerEvent } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { weddingConfig } from "@/config/wedding";

export interface EnvelopeGateProps {
  guestName: string | null;
  onUnsealStart: () => void;
  onStartAudio?: () => void;
}

const BURST_PARTICLES = Array.from({ length: 12 }, (_, idx) => {
  const angle = (idx / 12) * Math.PI * 2;
  return {
    id: idx,
    x: Math.cos(angle) * (42 + (idx % 3) * 14),
    y: Math.sin(angle) * (42 + (idx % 2) * 14),
    size: idx % 2 === 0 ? 4.5 : 3,
  };
});

export function EnvelopeGate({
  guestName,
  onUnsealStart,
  onStartAudio,
}: EnvelopeGateProps) {
  const [isOpening, setIsOpening] = useState(false);

  // Subtle 3D spring tilt (±5deg) driven by pointer/touch movement
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springConfig = { stiffness: 180, damping: 22, mass: 0.6 };
  const smoothX = useSpring(pointerX, springConfig);
  const smoothY = useSpring(pointerY, springConfig);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-5, 5]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [5, -5]);

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (isOpening) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(Math.max(-0.5, Math.min(0.5, normX)));
    pointerY.set(Math.max(-0.5, Math.min(0.5, normY)));
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const handleUnseal = () => {
    if (isOpening) return;
    setIsOpening(true);
    pointerX.set(0);
    pointerY.set(0);
    onStartAudio?.();
    onUnsealStart();
  };

  const greetingText = guestName
    ? `For ${guestName}`
    : "For Our Honoured Guest";

  return (
    <motion.div
      initial={{ opacity: 1, scale: 1 }}
      animate={
        isOpening
          ? { opacity: 0, scale: 1.15 }
          : { opacity: 1, scale: 1 }
      }
      transition={{
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="fixed inset-0 z-50 flex h-[100dvh] w-full flex-col items-center justify-between overflow-hidden bg-[#F6EFE2] px-5 py-9 will-change-transform"
    >
      {/* Delicate 1px antique-gold hairline viewport frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 border border-[#B8860B]/25"
      />

      {/* Soft warm radial paper depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 48%, rgba(223,211,190,0.34) 0%, rgba(246,239,226,0) 64%)",
        }}
      />

      {/* Top Auspicious Header */}
      <header className="relative z-10 flex flex-col items-center pt-1 text-center">
        <div className="flex items-center justify-center gap-3">
          <span className="h-[1px] w-6 bg-[#B8860B]/55" />
          <span className="font-devanagari text-[14px] tracking-[0.04em] text-[#7A281D]">
            ॥ श्री गणेशाय नमः ॥
          </span>
          <span className="h-[1px] w-6 bg-[#B8860B]/55" />
        </div>
        <p className="mt-1.5 font-ornate text-[11px] font-normal uppercase tracking-[0.22em] text-[#4A433D]">
          Wedding Invitation
        </p>
      </header>

      {/* Center Handmade Cotton Envelope with 3D Spring Tilt */}
      <div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{ perspective: 950 }}
        className="relative z-10 flex w-[92%] max-w-[400px] flex-col items-center"
      >
        <motion.div
          onClick={handleUnseal}
          style={{
            rotateX,
            rotateY,
            transformStyle: "preserve-3d",
          }}
          className="relative w-full cursor-pointer select-none will-change-transform"
        >
          {/* Soft ambient shadow behind envelope without rectangular box */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 bottom-5 top-10 rounded-full bg-[#1C1917]/8 blur-2xl"
          />

          {/* Seamless Cotton-Paper Envelope Artwork with feathered radial mask & multiply blend */}
          <img
            src="/art/envelope-open.png"
            alt="Handmade cotton-paper wedding envelope"
            className="relative z-10 block h-auto w-full mix-blend-multiply [mask-image:radial-gradient(ellipse_72%_72%_at_50%_50%,black_56%,transparent_96%)]"
          />

          {/* Warm Golden Light Bloom on Seal Tap */}
          {isOpening && (
            <motion.div
              aria-hidden="true"
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 2.4, opacity: [0, 0.95, 0] }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-none absolute left-1/2 top-[66%] z-30 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(243,217,139,0.95) 0%, rgba(184,134,11,0.45) 45%, transparent 75%)",
              }}
            />
          )}

          {/* Golden Shimmer Burst on Seal Tap */}
          {isOpening && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[65.5%] z-30 -translate-x-1/2 -translate-y-1/2"
            >
              {BURST_PARTICLES.map((p) => (
                <motion.span
                  key={p.id}
                  initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                  animate={{ x: p.x, y: p.y, opacity: 0, scale: 0.2 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  style={{ width: p.size, height: p.size }}
                  className="absolute rounded-full bg-[#D4AF37] shadow-[0_0_8px_rgba(212,175,55,0.9)]"
                />
              ))}
            </div>
          )}

          {/* Precision Scalloped Antique Terracotta & Brushed-Gold Wax Medallion */}
          <motion.button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleUnseal();
            }}
            aria-label="Tap the P and J wax seal to open invitation"
            whileHover={!isOpening ? { scale: 1.06 } : undefined}
            whileTap={!isOpening ? { scale: 0.94 } : undefined}
            animate={
              isOpening
                ? { scale: [1, 1.14, 0.85], opacity: 0 }
                : { scale: 1, opacity: 1 }
            }
            transition={{ duration: 0.42, ease: "easeOut" }}
            className="absolute left-1/2 top-[66%] z-20 flex aspect-square w-[25%] -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7A281D]"
          >
            <svg
              viewBox="0 0 100 100"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_8px_16px_rgba(68,22,14,0.45)]"
            >
              <defs>
                <radialGradient id="waxSealGrad" cx="34%" cy="28%" r="72%">
                  <stop offset="0%" stopColor="#B3533F" />
                  <stop offset="52%" stopColor="#7A281D" />
                  <stop offset="100%" stopColor="#4A140D" />
                </radialGradient>
                <linearGradient id="goldRimGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#F3D98B" />
                  <stop offset="50%" stopColor="#B8860B" />
                  <stop offset="100%" stopColor="#8A6305" />
                </linearGradient>
              </defs>

              {/* Organic Scalloped Wax Perimeter */}
              <path
                d="M50 3 C56 3 60 6 65 5 C71 4 76 9 80 13 C85 17 91 21 92 27 C93 33 97 38 96 44 C95 50 98 56 95 62 C92 68 93 74 88 79 C83 84 80 90 74 92 C68 94 63 97 56 96 C50 95 44 98 38 95 C32 92 26 93 21 88 C16 83 10 80 8 74 C6 68 3 63 4 56 C5 50 2 44 5 38 C8 32 7 26 12 21 C17 16 20 10 26 8 C32 6 37 3 44 4 C46 4 48 3 50 3 Z"
                fill="url(#waxSealGrad)"
                stroke="url(#goldRimGrad)"
                strokeWidth="1.4"
                strokeOpacity="0.8"
              />

              {/* Inner Brushed-Gold Embossed Ring */}
              <circle
                cx="50"
                cy="50"
                r="33.5"
                fill="none"
                stroke="url(#goldRimGrad)"
                strokeWidth="1.15"
                strokeOpacity="0.72"
              />
              <circle
                cx="50"
                cy="50"
                r="30"
                fill="none"
                stroke="#3A0F0A"
                strokeWidth="0.75"
                strokeOpacity="0.45"
              />
            </svg>

            {/* Diagonal Specular Glint Sweeping Every 3s */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[10%] overflow-hidden rounded-full"
            >
              <motion.div
                initial={{ x: "-140%", opacity: 0 }}
                animate={{
                  x: ["-140%", "140%", "140%"],
                  opacity: [0, 0.75, 0, 0],
                }}
                transition={{
                  duration: 3,
                  times: [0, 0.34, 0.42, 1],
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="h-full w-[55%] -skew-x-24 bg-gradient-to-r from-transparent via-[#F8E7B2]/65 to-transparent"
              />
            </div>

            {/* Embossed Crisp Gold Ornate Monogram */}
            <span className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center font-ornate text-[14px] font-bold tracking-[0.04em] text-[#F3D98B] drop-shadow-[0_1px_2px_rgba(40,14,9,0.9)]">
              {weddingConfig.couple.monogram}
            </span>
          </motion.button>
        </motion.div>
      </div>

      {/* Guest Addressing & Warm Prompt */}
      <footer className="relative z-10 flex flex-col items-center pb-2 text-center">
        <h1 className="font-script text-[36px] font-normal leading-tight text-[#1C1917]">
          {greetingText}
        </h1>

        <motion.p
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          className="mt-1.5 font-serif text-[14px] font-medium italic tracking-[0.06em] text-[#4A433D]"
        >
          {isOpening ? "Opening your invitation..." : "Tap the seal to open"}
        </motion.p>
      </footer>
    </motion.div>
  );
}
