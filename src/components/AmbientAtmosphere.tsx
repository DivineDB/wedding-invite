"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";

interface AmbientAtmosphereProps {
  isPlaying: boolean;
  onToggleAudio: () => void;
  showAudioDisc: boolean;
}

const PARTICLES = [
  { id: 1, type: "mote", left: "10%", top: "14%", size: 5, dur: 9, delay: 0 },
  { id: 2, type: "petal", left: "82%", top: "18%", size: 7, dur: 12, delay: 1.4 },
  { id: 3, type: "mote", left: "26%", top: "36%", size: 4, dur: 10, delay: 0.8 },
  { id: 4, type: "petal", left: "70%", top: "44%", size: 6, dur: 13, delay: 2.1 },
  { id: 5, type: "mote", left: "16%", top: "62%", size: 5.5, dur: 11, delay: 0.5 },
  { id: 6, type: "petal", left: "88%", top: "58%", size: 6.5, dur: 14, delay: 1.7 },
  { id: 7, type: "mote", left: "44%", top: "76%", size: 4, dur: 9.5, delay: 2.8 },
  { id: 8, type: "petal", left: "22%", top: "86%", size: 7, dur: 12.5, delay: 1.1 },
  { id: 9, type: "mote", left: "64%", top: "28%", size: 4.5, dur: 10.5, delay: 3.0 },
];

export function AmbientAtmosphere({
  isPlaying,
  onToggleAudio,
  showAudioDisc,
}: AmbientAtmosphereProps) {
  const { scrollYProgress } = useScroll();
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, -140]);

  return (
    <>
      {/* Drifting Golden Dust Motes & Marigold/Ivory Petals */}
      <motion.div
        aria-hidden="true"
        style={{ y: parallaxY }}
        className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
      >
        {PARTICLES.map((p) => (
          <motion.span
            key={p.id}
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.type === "petal" ? p.size * 1.45 : p.size,
            }}
            animate={{
              y: [0, -24, 12, 0],
              x: [0, 12, -10, 0],
              rotate: p.type === "petal" ? [0, 40, -25, 0] : [0, 0, 0, 0],
              opacity: [0.22, 0.58, 0.3, 0.22],
            }}
            transition={{
              duration: p.dur,
              delay: p.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className={
              p.type === "petal"
                ? "absolute rounded-[60%_40%_60%_40%] bg-gradient-to-br from-[#F6EFE2] to-[#E5A93B]/65 blur-[0.8px]"
                : "absolute rounded-full bg-[#D4AF37]/65 blur-[1.2px] shadow-[0_0_8px_rgba(212,175,55,0.45)]"
            }
          />
        ))}
      </motion.div>

      {/* Minimalist Floating Ambient Audio Disc */}
      {showAudioDisc && (
        <button
          type="button"
          onClick={onToggleAudio}
          aria-label={isPlaying ? "Mute ambient prelude" : "Play ambient prelude"}
          className="fixed bottom-5 right-5 z-40 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#8A3B2B]/30 bg-[#F6EFE2]/80 text-[#8A3B2B] shadow-xs backdrop-blur-xs transition-colors hover:border-[#8A3B2B] hover:bg-[#F6EFE2]"
        >
          <span
            className={`flex h-full w-full items-center justify-center rounded-full ${
              isPlaying ? "animate-[spin_12s_linear_infinite]" : ""
            }`}
          >
            {isPlaying ? (
              <Volume2 className="h-3.5 w-3.5" />
            ) : (
              <VolumeX className="h-3.5 w-3.5 opacity-60" />
            )}
          </span>
        </button>
      )}
    </>
  );
}

