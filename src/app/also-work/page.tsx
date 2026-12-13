import Link from "next/link";
import { Suspense } from "react";
import { WeddingInviteShell } from "@/components/WeddingInviteShell";

export default function AlsoWorkPage() {
  return (
    <>
      <div className="fixed top-4 left-4 z-50 flex items-center gap-2">
        <Link
          href="/work"
          className="inline-flex min-h-[38px] items-center rounded-full border border-[#7A281D]/25 bg-[#F7F2E7]/90 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#7A281D] shadow-sm backdrop-blur-md transition hover:bg-[#F7F2E7]"
        >
          ← Studio
        </Link>
        <Link
          href="/also-work?guest=Rohan+%26+Priya"
          className="hidden sm:inline-flex min-h-[38px] items-center rounded-full border border-[#7A281D]/20 bg-[#F7F2E7]/85 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[#7A281D]/80 shadow-sm backdrop-blur-md transition hover:text-[#7A281D]"
        >
          Preview Guest Name
        </Link>
      </div>

      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center bg-[#D8C7A8] px-0 sm:px-4">
            <div className="relative flex w-full max-w-[430px] flex-col items-center rounded-none sm:rounded-[24px] bg-[#F7F2E7] px-6 py-16 text-center shadow-[0_24px_60px_-15px_rgba(28,25,23,0.28)]">
              <span className="font-devanagari text-[13px] text-[#7A281D]">
                ॥ श्री गणेशाय नमः ॥
              </span>
              <p className="font-sculptural mt-4 text-[26px] font-semibold text-[#7A281D]">
                Pragati &amp; Rishab
              </p>
              <p className="mt-2 font-sans text-[13px] text-[#1C1917]">
                Unfolding your invitation...
              </p>
            </div>
          </div>
        }
      >
        <WeddingInviteShell />
      </Suspense>
    </>
  );
}
