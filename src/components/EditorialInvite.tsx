"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { weddingConfig } from "@/config/wedding";

interface EditorialInviteProps {
  guestName?: string | null;
}

interface TimeLeft {
  days: number;
  hours: number;
  mins: number;
  secs: number;
}

function getTimeLeft(targetIso: string): TimeLeft {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    mins: Math.floor((diff / (1000 * 60)) % 60),
    secs: Math.floor((diff / 1000) % 60),
  };
}

function CountdownUnit({ value, label }: { value: number; label: string }) {
  const padded = String(value).padStart(2, "0");

  return (
    <div className="flex flex-col items-center">
      <span
        suppressHydrationWarning
        className="font-display text-[15px] font-semibold tabular-nums leading-none text-[#1C1917] sm:text-[16px]"
      >
        {padded}
      </span>
      <span className="mt-1 font-serif text-[11px] font-medium italic tracking-[0.1em] text-[#4A433D]">
        {label}
      </span>
    </div>
  );
}

export function EditorialInvite({ guestName }: EditorialInviteProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const creaseRef = useRef<HTMLDivElement>(null);

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    getTimeLeft(weddingConfig.countdownTargetIso)
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(getTimeLeft(weddingConfig.countdownTargetIso));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const sheet = sheetRef.current;
    const crease = creaseRef.current;
    if (!section || !sheet || !crease) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      gsap.set(sheet, { rotateX: 0, scale: 1 });
      gsap.set(crease, { opacity: 0 });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 88%",
          end: "top 28%",
          scrub: 0.6,
        },
      });

      tl.fromTo(
        sheet,
        {
          rotateX: 22,
          scale: 0.95,
          transformOrigin: "50% 10%",
        },
        {
          rotateX: 0,
          scale: 1,
          ease: "power2.out",
        },
        0
      ).fromTo(
        crease,
        { opacity: 0.85 },
        { opacity: 0, ease: "power2.out" },
        0
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Wedding Invitation Sheet"
      className="relative w-full bg-[#F6EFE2]"
      style={{ perspective: "1200px" }}
    >
      {/* Print Sheet with /art/editorial-margins.png and GSAP ScrollTrigger paper-unfold */}
      <div
        ref={sheetRef}
        className="relative aspect-[3/4] min-h-[540px] w-full will-change-transform"
      >
        <img
          src="/art/editorial-margins.png"
          alt="Hand-etched terracotta lotus mudra stamp and temple pillar border"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover mix-blend-multiply"
        />

        {/* Subtle horizontal paper-fold crease shadow that fades to 0 as sheet flattens */}
        <div
          ref={creaseRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20"
          style={{
            background:
              "linear-gradient(180deg, transparent 36%, rgba(28, 25, 23, 0.14) 48%, rgba(255, 250, 240, 0.24) 50%, rgba(28, 25, 23, 0.08) 53%, transparent 65%)",
          }}
        />

        {/* Central cream corridor: strictly enforced editorial safe-zone padding */}
        <div className="relative z-10 flex h-full w-full flex-col items-center justify-center pb-[10%] pl-[21%] pr-[24%] pt-[28%] text-center">
          {/* Parents & Invitation Line */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center"
          >
            <div className="space-y-0.5 font-serif text-[14px] font-medium leading-snug text-[#292524] sm:text-[15px]">
              <p>{weddingConfig.parents.brideParents}</p>
              <p className="font-script text-[18px] leading-none text-[#B8860B]">
                &amp;
              </p>
              <p>{weddingConfig.parents.groomParents}</p>
            </div>

            <p className="mt-2 font-script text-[24px] leading-snug text-[#4A433D]">
              {guestName
                ? `joyfully invite ${guestName} to the wedding of`
                : "joyfully invite you to the wedding of"}
            </p>
          </motion.div>

          {/* Bold, Guaranteed-Visible Couple Names with staggered upward entrance */}
          <div className="my-2 flex flex-col items-center">
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.7, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[44px] font-semibold leading-[1.08] tracking-[-0.02em] text-[#7A281D]"
            >
              {weddingConfig.couple.brideFirst}
            </motion.h2>

            <motion.span
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.65, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="gold-shimmer-text my-0.5 font-script text-[36px] leading-none text-[#B8860B]"
            >
              &amp;
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.7, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[44px] font-semibold leading-[1.08] tracking-[-0.02em] text-[#7A281D]"
            >
              {weddingConfig.couple.groomFirst}
            </motion.h2>
          </div>

          {/* Date Block */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.65, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="mt-1 flex flex-col items-center gap-1"
          >
            <div className="foil-sweep-line h-[1px] w-20" />
            <p className="font-serif text-[14px] font-semibold italic tracking-[0.12em] text-[#1C1917]">
              19 &ndash; 21 February 2027
            </p>
            <div className="foil-sweep-line h-[1px] w-20" />
          </motion.div>

          {/* Compact Live Ticking Countdown */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.65, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
            className="mt-2.5 flex items-center justify-center gap-2.5"
          >
            <CountdownUnit value={timeLeft.days} label="Days" />
            <span className="text-[12px] font-medium text-[#7A281D]/60">
              &middot;
            </span>
            <CountdownUnit value={timeLeft.hours} label="Hrs" />
            <span className="text-[12px] font-medium text-[#7A281D]/60">
              &middot;
            </span>
            <CountdownUnit value={timeLeft.mins} label="Mins" />
            <span className="text-[12px] font-medium text-[#7A281D]/60">
              &middot;
            </span>
            <CountdownUnit value={timeLeft.secs} label="Secs" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
