"use client";

import { useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

interface GoldFoilSheenProps {
  className?: string;
  intensity?: "normal" | "subtle";
}

const FOIL_GRADIENT =
  "linear-gradient(115deg, transparent 25%, rgba(198,146,44,0.08) 48%, rgba(198,146,44,0.16) 50%, rgba(198,146,44,0.08) 52%, transparent 75%)";

/**
 * Scroll- and tilt-reactive hot-stamped gold foil reflection band.
 * Tamed to warm antique-brass highlights without harsh color-dodge glare.
 */
export function GoldFoilSheen({
  className = "",
  intensity = "normal",
}: GoldFoilSheenProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Device tilt in degrees (-35deg .. +35deg) mapped to horizontal sheen shift
  const rawTilt = useMotionValue(0);
  const smoothTilt = useSpring(rawTilt, {
    stiffness: 90,
    damping: 22,
    mass: 0.6,
  });

  useEffect(() => {
    const handleOrientation = (event: DeviceOrientationEvent) => {
      if (event.gamma === null && event.beta === null) return;
      const gamma = event.gamma ?? 0;
      const clamped = Math.max(-35, Math.min(35, gamma));
      rawTilt.set(clamped);
    };

    window.addEventListener("deviceorientation", handleOrientation, {
      passive: true,
    });
    return () => {
      window.removeEventListener("deviceorientation", handleOrientation);
    };
  }, [rawTilt]);

  const scrollShift = useTransform(scrollYProgress, [0, 1], [-38, 38]);
  const combinedX = useTransform(
    [scrollShift, smoothTilt],
    ([s, t]: number[]) => `${s + t * 0.55}%`
  );

  const primaryOpacity = intensity === "subtle" ? 0.18 : 0.3;
  const softLightOpacity = intensity === "subtle" ? 0.14 : 0.25;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {/* Primary subtle antique-brass band */}
      <motion.div
        style={{ x: combinedX, opacity: primaryOpacity, background: FOIL_GRADIENT }}
        className="absolute -inset-y-4 -left-1/2 w-[200%] will-change-transform"
      />

      {/* Secondary warm gold-leaf diffusion pass (soft-light) */}
      <motion.div
        style={{
          x: combinedX,
          opacity: softLightOpacity,
          background: FOIL_GRADIENT,
        }}
        className="absolute -inset-y-4 -left-1/2 w-[200%] mix-blend-soft-light will-change-transform"
      />
    </div>
  );
}

