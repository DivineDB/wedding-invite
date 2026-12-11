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
          y: -30,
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
      className="relative flex min-h-[94dvh] w-full flex-col justify-between overflow-hidden bg-[#F6EFE2]"
    >
      {/* Shifted Haveli Courtyard Illustration with top-edge sky blend & GSAP ScrollTrigger depth parallax */}
      <div
        ref={parallaxRef}
        className="pointer-events-none absolute inset-x-0 top-24 -bottom-[30px] will-change-transform"
      >
        <motion.img
          src="/art/haveli-hero.png"
          alt="Hand-painted Rajputana haveli courtyard with cascading vines and couple walking together"
          initial={{ scale: 1.14 }}
          animate={{ scale: hasUnsealed ? 1 : 1.14 }}
          transition={{ duration: 2.0, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="h-full w-full object-cover object-bottom mix-blend-multiply will-change-transform [mask-image:linear-gradient(to_bottom,transparent_0%,black_12%)]"
        />
      </div>

      {/* Two Slow-Breathing Diagonal Afternoon Sun-Shafts Across the Courtyard Arches */}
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
        className="pointer-events-none absolute -inset-12 z-10 mix-blend-soft-light"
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
        className="pointer-events-none absolute -inset-12 z-10 mix-blend-soft-light"
        style={{
          background:
            "linear-gradient(132deg, transparent 42%, rgba(245,204,118,0.5) 58%, rgba(255,244,214,0.18) 74%, transparent 90%)",
        }}
      />

      {/* Clean Upper Courtyard Sky Typography (zero glow, zero radial gradient, zero blotch) */}
      <div className="absolute inset-x-0 top-6 z-20 flex flex-col items-center px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center"
        >
          <p className="font-devanagari text-[12px] font-normal tracking-[0.04em] text-[#7A281D]">
            ॥ श्री गणेशाय नमः ॥
          </p>

          <h1 className="mt-1 font-display text-[32px] font-semibold italic leading-[1.1] tracking-[-0.02em] text-[#1C1917]">
            Pragati &amp; Jeeja
          </h1>

          <p className="mt-1.5 whitespace-nowrap font-serif text-[12px] font-medium italic tracking-[0.16em] text-[#4A433D]">
            19 &ndash; 21 February 2027 &nbsp;&middot;&nbsp; Gwalior &amp; Jaipur
          </p>
        </motion.div>
      </div>
    </section>
  );
}
