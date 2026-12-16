"use client";

import { useEffect, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

interface SmoothScrollProviderProps {
  children: ReactNode;
  enabled: boolean;
}

export function SmoothScrollProvider({
  children,
  enabled,
}: SmoothScrollProviderProps) {
  useEffect(() => {
    if (!enabled) return;

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      lerp: 0.068,
      smoothWheel: true,
      wheelMultiplier: 0.75,
      syncTouch: true,
      syncTouchLerp: 0.08,
      touchMultiplier: 0.85,
      virtualScroll: (e) => {
        // Cap sudden hard wheel/flick impulses for a poised, luxury glide
        const maxDelta = 130;
        if (e.deltaY > maxDelta) e.deltaY = maxDelta;
        if (e.deltaY < -maxDelta) e.deltaY = -maxDelta;
        return true;
      },
    });

    const handleScroll = () => {
      ScrollTrigger.update();
    };

    lenis.on("scroll", handleScroll);

    const updateTicker = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateTicker);
      lenis.off("scroll", handleScroll);
      lenis.destroy();
    };
  }, [enabled]);

  return <>{children}</>;
}
