import { Suspense } from "react";
import { WeddingInviteShell } from "@/components/WeddingInviteShell";

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#EAE1D0] px-6 text-center">
          <div className="cotton-paper relative flex w-full max-w-[360px] flex-col items-center rounded-[6px] border border-[#DFD3BE] px-6 py-10 shadow-lg">
            <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8A3B2B]">
              Pragati &amp; Jeeja
            </span>
            <p className="mt-2 font-serif italic text-xl text-[#1C1917]">
              Unfolding your invitation...
            </p>
          </div>
        </div>
      }
    >
      <WeddingInviteShell />
    </Suspense>
  );
}
