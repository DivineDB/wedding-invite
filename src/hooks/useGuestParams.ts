"use client";

import { useSearchParams } from "next/navigation";
import type { GuestSide } from "@/config/wedding";

const VALID_SIDES: ReadonlySet<GuestSide> = new Set([
  "all",
  "bride",
  "groom",
  "vip",
]);

export interface GuestParams {
  guestName: string | null;
  side: GuestSide;
}

export function useGuestParams(): GuestParams {
  const searchParams = useSearchParams();
  const rawGuest = searchParams.get("guest");
  const normalizedGuest = rawGuest
    ? rawGuest.replace(/\s+/g, " ").trim()
    : "";
  const guestName = normalizedGuest.length > 0 ? normalizedGuest : null;

  const rawSide = searchParams.get("side")?.toLowerCase().trim() as
    | GuestSide
    | undefined;

  const side: GuestSide =
    rawSide && VALID_SIDES.has(rawSide) ? rawSide : "all";

  return {
    guestName,
    side,
  };
}
