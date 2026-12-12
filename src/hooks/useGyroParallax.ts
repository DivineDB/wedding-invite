'use client';

import { useEffect, useRef } from 'react';

interface GyroState {
  gx: number;
  gy: number;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

// Module-level shared gyro state so permission granted on envelope tap
// is immediately active when the gallery opens (zero extra drag needed).
const sharedTarget: GyroState = { gx: 0, gy: 0 };
const sharedSmoothed: GyroState = { gx: 0, gy: 0 };
let baseBeta: number | null = null;
let baseGamma: number | null = null;
let isListening = false;
let gestureBound = false;
let sharedRafId = 0;
let activeSubscribers = 0;

function onOrientation(e: DeviceOrientationEvent) {
  if (e.beta == null || e.gamma == null) return;
  if (baseBeta === null) baseBeta = e.beta;
  if (baseGamma === null) baseGamma = e.gamma;

  sharedTarget.gx = clamp((e.gamma - baseGamma) / 18, -1, 1);
  sharedTarget.gy = clamp((e.beta - baseBeta) / 18, -1, 1);
}

function startSharedListening() {
  if (isListening || typeof window === 'undefined') return;
  isListening = true;
  window.addEventListener('deviceorientation', onOrientation, { passive: true });
}

function ensureGesturePermission() {
  if (typeof window === 'undefined' || isListening || gestureBound) return;
  const DOE = window.DeviceOrientationEvent as unknown as {
    requestPermission?: () => Promise<'granted' | 'denied'>;
  };

  if (DOE && typeof DOE.requestPermission === 'function') {
    gestureBound = true;
    const onGesture = async () => {
      try {
        const res = await DOE.requestPermission!();
        if (res === 'granted') {
          startSharedListening();
          cleanupGesture();
        }
      } catch {
        // Keep listener if not yet in valid user gesture
      }
    };
    const cleanupGesture = () => {
      window.removeEventListener('pointerdown', onGesture, true);
      window.removeEventListener('touchend', onGesture, true);
      window.removeEventListener('click', onGesture, true);
    };
    window.addEventListener('pointerdown', onGesture, { capture: true, passive: true });
    window.addEventListener('touchend', onGesture, { capture: true, passive: true });
    window.addEventListener('click', onGesture, { capture: true, passive: true });
  } else if ('DeviceOrientationEvent' in window) {
    startSharedListening();
  }
}

function ensureSharedRaf() {
  if (sharedRafId || typeof window === 'undefined') return;
  let lastTime = performance.now();
  const tick = (now: number) => {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    const alpha = 1 - Math.exp(-8 * dt);
    sharedSmoothed.gx += (sharedTarget.gx - sharedSmoothed.gx) * alpha;
    sharedSmoothed.gy += (sharedTarget.gy - sharedSmoothed.gy) * alpha;
    if (activeSubscribers > 0) {
      sharedRafId = requestAnimationFrame(tick);
    } else {
      sharedRafId = 0;
    }
  };
  sharedRafId = requestAnimationFrame(tick);
}

/**
 * Shared mobile DeviceOrientation (gyroscope) parallax hook.
 * Calibrates on first reading, requests iOS permission on first tap anywhere
 * (including tapping the envelope), and immediately streams to the gallery.
 */
export function useGyroParallax(enabled = true) {
  const gyroRef = useRef<GyroState>(sharedSmoothed);

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gyroRef.current = sharedSmoothed;
    activeSubscribers++;
    ensureGesturePermission();
    ensureSharedRaf();

    return () => {
      activeSubscribers = Math.max(0, activeSubscribers - 1);
    };
  }, [enabled]);

  return gyroRef;
}
