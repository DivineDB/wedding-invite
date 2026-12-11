"use client";

import { useSyncExternalStore } from "react";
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

function getTimeLeft(targetIso: string, nowMs: number): TimeLeft {
  const diff = Math.max(0, new Date(targetIso).getTime() - nowMs);
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    mins: Math.floor((diff / (1000 * 60)) % 60),
    secs: Math.floor((diff / 1000) % 60),
  };
}

function subscribeSecondTick(callback: () => void) {
  const timer = window.setInterval(callback, 1000);
  return () => window.clearInterval(timer);
}

function getClientSecondSnapshot() {
  return Math.floor(Date.now() / 1000);
}

function getServerSecondSnapshot() {
  return null;
}

function CountdownUnit({ value, label }: { value: number | null; label: string }) {
  const padded = value === null ? "--" : String(value).padStart(2, "0");

  return (
    <div className="flex flex-col items-center">
      <span className="font-sculptural text-[14px] font-semibold tabular-nums leading-none text-[#7A281D]">
        {padded}
      </span>
      <span className="mt-1 font-sans text-[9px] font-medium uppercase tracking-[0.1em] text-[#1C1917]/80">
        {label}
      </span>
    </div>
  );
}

export function EditorialInvite({ guestName }: EditorialInviteProps) {
  const nowSec = useSyncExternalStore(
    subscribeSecondTick,
    getClientSecondSnapshot,
    getServerSecondSnapshot
  );
  const timeLeft =
    nowSec === null
      ? null
      : getTimeLeft(weddingConfig.countdownTargetIso, nowSec * 1000);

  return (
    <section
      aria-label="Wedding Invitation Sheet"
      className="relative flex min-h-[100dvh] w-full items-center justify-center bg-[#F7F2E7]"
    >
      <div className="relative aspect-[3/4] min-h-[540px] w-full">
        <img
          src="/art/editorial-margins.png"
          alt="Sepia temple pillar, gopuram, and terracotta lotus-hand woodblock stamp"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover mix-blend-multiply"
        />

        {/* Central cream safe-zone corridor */}
        <div className="relative z-10 flex h-full w-full flex-col items-center justify-center pb-[12%] pl-[20%] pr-[22%] pt-[24%] text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <div className="space-y-0.5 font-sans text-[10.5px] font-medium leading-snug text-[#1C1917]">
              <p>{weddingConfig.parents.brideParents}</p>
              <p className="font-sculptural text-[12px] text-[#7A281D]">&amp;</p>
              <p>{weddingConfig.parents.groomParents}</p>
            </div>

            <p className="mt-2 max-w-[200px] font-sans text-[10.5px] leading-snug text-[#1C1917]/85">
              {guestName
                ? `joyfully invite ${guestName} to the wedding of`
                : "joyfully invite you to the wedding of"}
            </p>
          </motion.div>

          {/* Sculptural Couple Names */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="my-2.5 flex flex-col items-center"
          >
            <h2 className="font-sculptural text-[34px] font-semibold leading-[1.06] tracking-[-0.02em] text-[#7A281D]">
              {weddingConfig.couple.brideFirst}
            </h2>
            <span className="font-sculptural my-0.5 text-[20px] italic leading-none text-[#1E3A8A]">
              &amp;
            </span>
            <h2 className="font-sculptural text-[34px] font-semibold leading-[1.06] tracking-[-0.02em] text-[#7A281D]">
              {weddingConfig.couple.groomFirst}
            </h2>
          </motion.div>

          {/* Date Block */}
          <div className="mt-1 flex flex-col items-center gap-1">
            <div className="h-[1px] w-16 bg-[#7A281D]/35" />
            <p className="font-sans text-[11px] font-semibold tracking-[0.06em] text-[#1C1917]">
              19 &ndash; 21 February 2027
            </p>
            <div className="h-[1px] w-16 bg-[#7A281D]/35" />
          </div>

          {/* Live Ticking Countdown */}
          <div className="mt-3 flex items-center justify-center gap-2.5">
            <CountdownUnit value={timeLeft?.days ?? null} label="Days" />
            <span className="text-[12px] font-semibold text-[#1E3A8A]/60">&middot;</span>
            <CountdownUnit value={timeLeft?.hours ?? null} label="Hrs" />
            <span className="text-[12px] font-semibold text-[#1E3A8A]/60">&middot;</span>
            <CountdownUnit value={timeLeft?.mins ?? null} label="Mins" />
            <span className="text-[12px] font-semibold text-[#1E3A8A]/60">&middot;</span>
            <CountdownUnit value={timeLeft?.secs ?? null} label="Secs" />
          </div>
        </div>
      </div>
    </section>
  );
}
