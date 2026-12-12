'use client';

import { useEffect, useState } from 'react';

const SCRAMBLE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789';
const DURATION_MS = 460;
const STEP_INTERVAL_MS = 55;

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/**
 * Character-scramble decode effect that reveals target text left-to-right
 * over 460ms (55ms step intervals), disabled when prefers-reduced-motion is active.
 */
export function useScrambleText(targetText: string): string {
  const [displayText, setDisplayText] = useState(targetText);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setDisplayText(targetText);
      return;
    }

    const startTime = performance.now();
    let lastStep = -1;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / DURATION_MS);
      const stepIndex = Math.floor(elapsed / STEP_INTERVAL_MS);

      if (progress >= 1) {
        setDisplayText(targetText);
        return;
      }

      if (stepIndex !== lastStep) {
        lastStep = stepIndex;
        const resolvedCount = Math.floor(progress * targetText.length);
        let next = '';

        for (let i = 0; i < targetText.length; i++) {
          const ch = targetText[i];
          if (i < resolvedCount || !/[A-Za-z0-9]/.test(ch)) {
            next += ch;
          } else {
            const randIdx = Math.floor(Math.random() * SCRAMBLE_CHARS.length);
            next += SCRAMBLE_CHARS[randIdx];
          }
        }
        setDisplayText(next);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [targetText]);

  return displayText;
}

