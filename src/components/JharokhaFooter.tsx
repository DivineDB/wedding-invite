"use client";

import { motion, useReducedMotion } from "framer-motion";
import { weddingConfig } from "@/config/wedding";

interface LanternSpark {
  id: number;
  left: string;
  size: number;
  duration: number;
  delay: number;
  driftX: number;
}

const LANTERN_SPARKS: LanternSpark[] = [
  { id: 1, left: "18%", size: 4, duration: 5.4, delay: 0.2, driftX: -8 },
  { id: 2, left: "29%", size: 3, duration: 6.2, delay: 1.4, driftX: 10 },
  { id: 3, left: "42%", size: 4.5, duration: 5.8, delay: 0.7, driftX: -6 },
  { id: 4, left: "54%", size: 3.5, duration: 6.6, delay: 2.1, driftX: 9 },
  { id: 5, left: "66%", size: 4, duration: 5.2, delay: 0.9, driftX: -10 },
  { id: 6, left: "79%", size: 3, duration: 6.0, delay: 1.8, driftX: 7 },
];

export function JharokhaFooter() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <footer
      aria-label="Wedding Closing"
      className="relative w-full overflow-hidden bg-[#F6EFE2]"
    >
      {/* Subtle golden lantern sparks drifting upward from behind the domes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-[18%] top-[18%] z-0 overflow-hidden"
      >
        {!prefersReducedMotion &&
          LANTERN_SPARKS.map((spark) => (
            <motion.span
              key={spark.id}
              className="absolute bottom-[8%] rounded-full bg-[#D4A359] will-change-transform"
              style={{
                left: spark.left,
                width: `${spark.size}px`,
                height: `${spark.size}px`,
                boxShadow: "0 0 8px 2px rgba(230, 198, 103, 0.55)",
              }}
              initial={{ opacity: 0, y: 0, x: 0, scale: 0.7 }}
              animate={{
                opacity: [0, 0.85, 0.65, 0],
                y: [-4, -64, -124],
                x: [0, spark.driftX, spark.driftX * 0.5],
                scale: [0.7, 1.1, 0.6],
              }}
              transition={{
                duration: spark.duration,
                delay: spark.delay,
                repeat: Infinity,
                ease: "easeOut",
              }}
            />
          ))}
      </div>

      {/* Closing blessing positioned cleanly inside the open ivory sky above the blue domes */}
      <div className="absolute inset-x-0 top-[11%] z-20 px-6 text-center">
        <p className="font-serif text-[15px] italic leading-relaxed text-[#4A433D]">
          With love &amp; blessings,{" "}
          <span className="font-display text-[17px] font-semibold italic tracking-[-0.02em] text-[#7A281D]">
            {weddingConfig.couple.brideFirst} &amp;{" "}
            {weddingConfig.couple.groomFirst}
          </span>{" "}
          <span aria-hidden="true" className="text-[#B8860B]">
            &middot;
          </span>{" "}
          <span className="font-ornate text-[10.5px] font-bold uppercase not-italic tracking-[0.18em] text-[#1E3A8A]">
            {weddingConfig.couple.hashtag}
          </span>
        </p>
      </div>

      {/* Full-bleed Jharokha silhouette blended seamlessly into #F6EFE2 */}
      <img
        src="/art/jharokha-footer.png"
        alt="Carved Rajasthani jharokha domes silhouette"
        className="pointer-events-none relative z-10 block h-auto w-full select-none mix-blend-multiply"
      />
    </footer>
  );
}
