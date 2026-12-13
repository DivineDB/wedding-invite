"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export function HomeArtwork() {
  return (
    <aside className="relative flex w-full items-center justify-center">
      <motion.div
        whileHover={{ rotateX: 2, rotateY: -3, y: -4 }}
        transition={{ type: "spring", stiffness: 220, damping: 22 }}
        className="relative w-full max-w-[460px]"
        style={{ perspective: 900 }}
      >
        <img
          src="/art/home-alcove.jpg"
          alt="Hand-painted Indian courtyard alcove with brass lanterns and sitar"
          className="block h-auto w-full mix-blend-multiply [mask-image:radial-gradient(ellipse_at_center,black_58%,transparent_94%)]"
        />

        <Link
          href="/also-work?guest=Sharma+Family"
          className="absolute bottom-5 left-2 inline-flex items-center gap-2 rounded-full border border-[#8C621E]/25 bg-[#F7F3EB]/88 px-3.5 py-1.5 font-mono text-[10.5px] tracking-[0.06em] text-[#1C1917] shadow-sm backdrop-blur-md transition hover:border-[#8C621E]/60 hover:bg-[#FAF7F0] sm:left-4"
        >
          <span className="text-[#8C621E]" aria-hidden="true">
            ✦
          </span>
          <span>Interactive Guest Link · For Sharma Family</span>
        </Link>
      </motion.div>
    </aside>
  );
}

