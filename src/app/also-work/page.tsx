import Link from "next/link";
import { Suspense } from "react";
import { WeddingInviteShell } from "@/components/WeddingInviteShell";

export default function AlsoWorkPage() {
  return (
    <div className="relative min-h-screen bg-[#F7F3EB] text-[#1C1917]">
      <div className="atelier-paper-grain" aria-hidden="true" />

      <header className="sticky top-0 z-40 flex min-h-[76px] items-center justify-between gap-4 border-b border-[#8C621E]/20 bg-[#F7F3EB]/92 px-[5%] py-4 backdrop-blur-md">
        <Link href="/" className="brand-link" aria-label="Darbar Invites home">
          <div className="brand-mark brand-mark--horizontal">
            <svg
              className="brand-symbol brand-symbol--monogram"
              viewBox="0 0 44 44"
              fill="none"
              aria-hidden="true"
            >
              <rect
                x="3"
                y="3"
                width="38"
                height="38"
                rx="2"
                stroke="currentColor"
                strokeWidth="0.9"
                opacity="0.35"
              />
              <path
                d="M13 11V33M13 11H22.5C28.8 11 32.5 15.2 32.5 22C32.5 28.8 28.8 33 22.5 33H13"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M16.5 14.5V29.5M16.5 14.5H22C26.2 14.5 28.8 17.5 28.8 22C28.8 26.5 26.2 29.5 22 29.5H16.5"
                stroke="currentColor"
                strokeWidth="0.85"
                opacity="0.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M10.5 11H15.5M10.5 33H15.5"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>
            <div className="brand-wordmark">
              <span className="brand-wordmark-title">Darbar Invites</span>
              <span className="brand-wordmark-sub">Live Invite</span>
            </div>
          </div>
        </Link>

        <nav className="flex items-center gap-5" aria-label="Live invite navigation">
          <Link
            href="/"
            className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#1C1917] transition hover:opacity-60"
          >
            HOME
          </Link>
          <Link
            href="/work"
            className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#1C1917] transition hover:opacity-60"
          >
            COLLECTION
          </Link>
        </nav>
      </header>

      <Suspense
        fallback={
          <div className="flex min-h-[calc(100dvh-76px)] items-center justify-center px-0 sm:px-4">
            <div className="relative flex w-full max-w-[430px] flex-col items-center rounded-none border border-[#8C621E]/20 bg-[#FAF7F2] px-6 py-16 text-center shadow-[0_24px_60px_-18px_rgba(30,22,14,0.16)] sm:rounded-[20px]">
              <span className="font-devanagari text-[13px] text-[#7A281D]">
                ॥ श्री गणेशाय नमः ॥
              </span>
              <p className="font-sculptural mt-4 text-[26px] font-semibold text-[#7A281D]">
                Pragati &amp; Rishab
              </p>
              <p className="mt-2 font-sans text-[13px] text-[#1C1917]">
                Opening your invitation...
              </p>
            </div>
          </div>
        }
      >
        <WeddingInviteShell />
      </Suspense>
    </div>
  );
}
