'use client';

import { useEffect, useRef } from 'react';

interface GyroState {
  /** Normalized horizontal tilt in [-1, 1] */
  gx: number;
  /** Normalized vertical tilt in [-1, 1] */
  gy: number;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

/**
 * Tracks mobile DeviceOrientation (gyroscope) with resting-angle calibration,
 * iOS 13+ permission request on first touch, and prefers-reduced-motion guard.
 * Returns a mutable ref for zero-re-render 60/120fps rAF reads.
 */
export function useGyroParallax(enabled = true) {
  const gyroRef = useRef<GyroState>({ gx: 0, gy: 0 });
  const targetRef = useRef<GyroState>({ gx: 0, gy: 0 });

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let baseBeta: number | null = null;
    let baseGamma: number | null = null;
    let listening = false;
    let rafId = 0;
    let lastTime = performance.now();

    const onOrientation = (e: DeviceOrientationEvent) => {
      if (e.beta == null || e.gamma == null) return;
      if (baseBeta === null) baseBeta = e.beta;
      if (baseGamma === null) baseGamma = e.gamma;

      // Subtle +-25deg range mapped to [-1, 1]
      const dGamma = clamp((e.gamma - baseGamma) / 25, -1, 1);
      const dBeta = clamp((e.beta - baseBeta) / 25, -1, 1);

      targetRef.current.gx = dGamma;
      targetRef.current.gy = dBeta;
    };

    const startListening = () => {
      if (listening) return;
      listening = true;
      window.addEventListener('deviceorientation', onOrientation, { passive: true });
    };

    // iOS 13+ requires requestPermission() inside a user gesture
    const maybeRequestPermission = async () => {
      const DOE = window.DeviceOrientationEvent as unknown as {
        requestPermission?: () => Promise<'granted' | 'denied'>;
      };
      if (DOE && typeof DOE.requestPermission === 'function') {
        try {
          const res = await DOE.requestPermission();
          if (res === 'granted') startListening();
        } catch {
          // Ignore denied/unavailable
        }
      } else {
        startListening();
      }
    };

    const DOE = window.DeviceOrientationEvent as unknown as {
      requestPermission?: () => Promise<'granted' | 'denied'>;
    };
    if (DOE && typeof DOE.requestPermission === 'function') {
      window.addEventListener('pointerdown', maybeRequestPermission, {
        once: true,
        passive: true,
      });
    } else if ('DeviceOrientationEvent' in window) {
      startListening();
    }

    // Smooth exponential damping
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const alpha = 1 - Math.exp(-8 * dt);
      gyroRef.current.gx += (targetRef.current.gx - gyroRef.current.gx) * alpha;
      gyroRef.current.gy += (targetRef.current.gy - gyroRef.current.gy) * alpha;
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointerdown', maybeRequestPermission);
      if (listening) {
        window.removeEventListener('deviceorientation', onOrientation);
      }
    };
  }, [enabled]);

  return gyroRef;
}

