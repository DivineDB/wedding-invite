"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function HaveliHero({ hasUnsealed = true }: { hasUnsealed?: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    const parallaxEl = parallaxRef.current;
    if (!section || !parallaxEl) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        parallaxEl,
        { y: 0 },
        {
          y: -18,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Wedding Cover"
      className="relative flex w-full flex-col bg-[#F6EFE2]"
    >
      {/* Top Letterpress Masthead */}
      <motion.header
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className="px-6 pb-5 pt-7 text-center"
      >
        <p className="font-devanagari text-[12px] font-normal tracking-wide text-[#7A281D]">
          ॥ श्री गणेशाय नमः ॥
        </p>

        <div className="mx-auto my-2.5 h-[1px] w-12 bg-[#B8860B]/50" />

        <h1 className="font-serif text-[34px] font-normal leading-[1.12] tracking-[0.04em] text-[#7A281D]">
          Pragati <span className="italic text-[#B8860B]">&amp;</span> Rishab
        </h1>

        <div className="mt-3 flex items-center justify-between border-b border-t border-[#DFD3BE] py-2.5 font-serif text-[10.5px] font-medium uppercase tracking-[0.2em] text-[#5C4F42]">
          <span>19 &ndash; 21 Feb 2027</span>
          <span>Shahdol &middot; Satara</span>
        </div>
      </motion.header>

      {/* Framed Arched Courtyard Illustration Plate */}
      <div className="px-4 pb-2">
        <div className="relative overflow-hidden rounded-t-[180px] border border-[#C8B28E] bg-[#F6EFE2] shadow-[0_18px_40px_-15px_rgba(28,25,23,0.14)]">
          {/* Complete, Uncropped Haveli Courtyard Artwork with GSAP ScrollTrigger Parallax */}
          <div ref={parallaxRef} className="will-change-transform">
            <motion.img
              src="/art/haveli-hero.png"
              alt="Hand-painted Rajputana haveli courtyard with cascading vines and couple walking together"
              initial={{ scale: 1.08 }}
              animate={{ scale: hasUnsealed ? 1 : 1.08 }}
              transition={{ duration: 2.0, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="block h-auto w-full select-none mix-blend-multiply will-change-transform"
            />
          </div>

          {/* Two Slow-Breathing Diagonal Afternoon Sun-Shafts Inside the Framed Plate */}
          <motion.div
            aria-hidden="true"
            animate={{
              opacity: [0.16, 0.36, 0.16],
              x: [-8, 8, -8],
            }}
            transition={{
              duration: 7.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute -inset-10 z-10 mix-blend-soft-light"
            style={{
              background:
                "linear-gradient(122deg, transparent 18%, rgba(245,204,118,0.58) 38%, rgba(255,244,214,0.22) 54%, transparent 72%)",
            }}
          />

          <motion.div
            aria-hidden="true"
            animate={{
              opacity: [0.12, 0.3, 0.12],
              x: [6, -6, 6],
            }}
            transition={{
              duration: 9.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1.4,
            }}
            className="pointer-events-none absolute -inset-10 z-10 mix-blend-soft-light"
            style={{
              background:
                "linear-gradient(132deg, transparent 42%, rgba(245,204,118,0.5) 58%, rgba(255,244,214,0.18) 74%, transparent 90%)",
            }}
          />
        </div>
      </div>
    </section>
  );
}
