'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useGyroParallax } from './useGyroParallax';

export type ShowcaseMode = 'collection' | 'opening' | 'entering' | 'reading';

interface UseCarouselPhysicsOptions {
  count: number;
  stageRef: React.RefObject<HTMLDivElement | null>;
  caseRefs: React.MutableRefObject<(HTMLButtonElement | null)[]>;
  nudgeRef?: React.RefObject<HTMLAnchorElement | null>;
  projectViewRef: React.RefObject<HTMLElement | null>;
  portalWashRef: React.RefObject<HTMLDivElement | null>;
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

function quinticSmoothstep(t: number): number {
  const x = clamp(t, 0, 1);
  return x * x * x * (x * (x * 6 - 15) + 10);
}

function smoothstep(t: number): number {
  const x = clamp(t, 0, 1);
  return x * x * (3 - 2 * x);
}

function quinticEaseOut(t: number): number {
  const x = clamp(t, 0, 1);
  return 1 - Math.pow(1 - x, 5);
}

/**
 * Velocity-preserving cubic Hermite interpolation on [0, 1].
 */
function hermite(t: number, p0: number, v0: number, p1: number, v1: number): number {
  const u = clamp(t, 0, 1);
  const u2 = u * u;
  const u3 = u2 * u;
  const h00 = 2 * u3 - 3 * u2 + 1;
  const h10 = u3 - 2 * u2 + u;
  const h01 = -2 * u3 + 3 * u2;
  const h11 = u3 - u2;
  return h00 * p0 + h10 * v0 + h01 * p1 + h11 * v1;
}

export function useCarouselPhysics({
  count,
  stageRef,
  caseRefs,
  nudgeRef,
  projectViewRef,
  portalWashRef,
}: UseCarouselPhysicsOptions) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mode, setMode] = useState<ShowcaseMode>('collection');
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [isDraggingCenter, setIsDraggingCenter] = useState(false);

  const activeIndexRef = useRef(0);
  const modeRef = useRef<ShowcaseMode>('collection');
  const gyroRef = useGyroParallax(true);

  // Physics & animation state stored in mutable ref for zero-re-render 60/120fps rAF loop
  const stateRef = useRef({
    position: 0,
    targetPosition: 0,
    velocity: 0,
    snapActive: false,
    snapStartTime: 0,
    snapDuration: 400,
    snapFrom: 0,
    snapFromVel: 0,
    snapTo: 0,

    // Interactive 3D turn & tilt on the centered case
    turn: 0,
    targetTurn: 0,
    tilt: 0,
    targetTilt: 0,
    springActive: false,
    springStartTime: 0,
    springFromTurn: 0,
    springFromTilt: 0,
    springToTurn: 0,
    lastTurnInteractionTime: 0,

    // Entry reveal
    mountTime: 0,
    revealDone: false,

    // Opening / Entering / Reading choreography (top-opening envelope + emerging pages)
    seqStartTime: 0,
    openFromTurn: 0,
    openFromTilt: 0,
    openTargetTurn: 180,
    pick: 0,
    flap: 0,
    sheetPull: 0,
    sheetLift: 0,
    portalCenterX: 0,
    portalCenterY: 0,
    portalStartRadius: 24,
    portalMaxRadius: 1600,
    closingFromReading: false,

    // Pointer drag state
    pointerDown: false,
    pointerMode: 'none' as 'none' | 'carousel' | 'turn',
    pointerId: -1,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastY: 0,
    lastMoveTime: 0,
    totalDragDist: 0,
    startTurn: 0,
    startTilt: 0,
    targetIndexOnClick: -1,
  });

  useEffect(() => {
    setIsTouchDevice(
      typeof window !== 'undefined' &&
        (window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window)
    );
  }, []);

  const updateActiveIndex = useCallback(
    (next: number) => {
      const clamped = clamp(Math.round(next), 0, count - 1);
      if (clamped !== activeIndexRef.current) {
        activeIndexRef.current = clamped;
        setActiveIndex(clamped);
      }
    },
    [count]
  );

  const snapToIndex = useCallback(
    (target: number, initialVelocity = 0) => {
      const s = stateRef.current;
      const clamped = clamp(Math.round(target), 0, count - 1);
      const dist = Math.abs(clamped - s.position);
      s.snapActive = true;
      s.snapStartTime = performance.now();
      s.snapDuration = clamp(420 + dist * 45, 420, 540);
      s.snapFrom = s.position;
      s.snapFromVel = clamp(initialVelocity * (s.snapDuration / 1000), -3.2, 3.2);
      s.snapTo = clamped;
      s.targetPosition = clamped;
      updateActiveIndex(clamped);
    },
    [count, updateActiveIndex]
  );

  const stepIndex = useCallback(
    (delta: number) => {
      if (modeRef.current !== 'collection') return;
      const s = stateRef.current;
      s.targetTurn = 0;
      s.targetTilt = 0;
      s.springActive = false;
      snapToIndex(activeIndexRef.current + delta, delta * 1.1);
    },
    [snapToIndex]
  );

  const openCenteredEdition = useCallback(() => {
    if (modeRef.current !== 'collection') return;
    const s = stateRef.current;
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    modeRef.current = 'opening';
    setMode('opening');
    s.seqStartTime = performance.now();
    s.openFromTurn = s.turn;
    s.openFromTilt = s.tilt;
    s.openTargetTurn = Math.round((s.turn - 180) / 360) * 360 + 180;
    s.closingFromReading = false;
    s.springActive = false;

    if (reduced) {
      s.pick = 1;
      s.flap = 178;
      s.sheetPull = 1;
      s.sheetLift = 1;
      s.turn = 0;
      s.tilt = 0;
      modeRef.current = 'reading';
      setMode('reading');
      if (projectViewRef.current) {
        projectViewRef.current.style.clipPath = 'none';
      }
      if (portalWashRef.current) {
        portalWashRef.current.style.opacity = '0';
      }
    }
  }, [portalWashRef, projectViewRef]);

  const closeEdition = useCallback(() => {
    if (modeRef.current !== 'reading') return;
    // Move focus back to the active jewel-case before aria-hidden is set on #project-view
    const activeEl = caseRefs.current[activeIndexRef.current];
    if (document.activeElement instanceof HTMLElement && projectViewRef.current?.contains(document.activeElement)) {
      activeEl?.focus({ preventScroll: true });
    }
    const s = stateRef.current;
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced) {
      s.pick = 0;
      s.flap = 0;
      s.sheetPull = 0;
      s.sheetLift = 0;
      modeRef.current = 'collection';
      setMode('collection');
      return;
    }

    // Measure emerging decorated page center for reverse portal shrink
    const sheetEl = activeEl?.querySelector('.invite-sheet--front') as HTMLElement | null;
    if (sheetEl) {
      const rect = sheetEl.getBoundingClientRect();
      s.portalCenterX = rect.left + rect.width / 2;
      s.portalCenterY = rect.top + rect.height / 2;
      s.portalStartRadius = Math.max(24, Math.min(rect.width, rect.height) * 0.25);
    } else {
      s.portalCenterX = window.innerWidth / 2;
      s.portalCenterY = window.innerHeight / 2;
      s.portalStartRadius = 24;
    }
    s.portalMaxRadius = Math.hypot(
      Math.max(s.portalCenterX, window.innerWidth - s.portalCenterX),
      Math.max(s.portalCenterY, window.innerHeight - s.portalCenterY)
    );

    s.closingFromReading = true;
    s.seqStartTime = performance.now();
    modeRef.current = 'entering';
    setMode('entering');
  }, [caseRefs]);

  // Select a specific index directly (e.g. from menu or next edition)
    const selectEditionImmediate = useCallback(
    (index: number) => {
      const clamped = clamp(index, 0, count - 1);
      const s = stateRef.current;
      s.position = clamped;
      s.targetPosition = clamped;
      s.velocity = 0;
      s.snapActive = false;
      s.turn = 0;
      s.targetTurn = 0;
      s.tilt = 0;
      s.targetTilt = 0;
      updateActiveIndex(clamped);
    },
    [count, updateActiveIndex]
  );

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (modeRef.current !== 'collection') return;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepIndex(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepIndex(1);
      } else if (e.key === 'Enter') {
        const activeTag = document.activeElement?.tagName;
        if (activeTag !== 'BUTTON' && activeTag !== 'A') {
          openCenteredEdition();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [openCenteredEdition, stepIndex]);

  // Wheel / trackpad horizontal or vertical scrolling
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    let wheelAccum = 0;
    let wheelTimer: number | null = null;

    const onWheel = (e: WheelEvent) => {
      if (modeRef.current !== 'collection') return;
      e.preventDefault();
      const s = stateRef.current;
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      s.snapActive = false;
      s.targetPosition = clamp(s.targetPosition + delta * 0.0022, -0.35, count - 0.65);
      updateActiveIndex(s.targetPosition);

      wheelAccum += delta;
      if (wheelTimer) window.clearTimeout(wheelTimer);
      wheelTimer = window.setTimeout(() => {
        snapToIndex(Math.round(s.targetPosition), clamp(wheelAccum * 0.004, -2, 2));
        wheelAccum = 0;
      }, 110);
    };

    stage.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      stage.removeEventListener('wheel', onWheel);
      if (wheelTimer) window.clearTimeout(wheelTimer);
    };
  }, [count, snapToIndex, stageRef, updateActiveIndex]);

  // Pointer drag/swipe on stage + 3D turn/tilt on centered case
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const onPointerDown = (e: PointerEvent) => {
      if (modeRef.current !== 'collection') return;
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      if ((e.target as HTMLElement | null)?.closest('.showcase-live-nudge')) return;

      const s = stateRef.current;
      s.pointerDown = true;
      s.pointerId = e.pointerId;
      s.startX = e.clientX;
      s.startY = e.clientY;
      s.lastX = e.clientX;
      s.lastY = e.clientY;
      s.lastMoveTime = performance.now();
      s.totalDragDist = 0;
      s.velocity = 0;

      // Check if pointer landed on a specific case
      const caseBtn = (e.target as HTMLElement | null)?.closest<HTMLButtonElement>('.album');
      const clickedIdx = caseBtn ? Number(caseBtn.dataset.index ?? -1) : -1;
      s.targetIndexOnClick = clickedIdx;

      if (clickedIdx === activeIndexRef.current && clickedIdx !== -1) {
        s.pointerMode = 'turn';
        s.startTurn = s.targetTurn;
        s.startTilt = s.targetTilt;
        s.springActive = false;
        setIsDraggingCenter(true);
      } else {
        s.pointerMode = 'carousel';
        s.snapActive = false;
        s.targetPosition = s.position;
      }

      try {
        stage.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if capture is unavailable
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const s = stateRef.current;
      if (!s.pointerDown || e.pointerId !== s.pointerId) return;

      const now = performance.now();
      const dt = Math.max(1, now - s.lastMoveTime);
      const dx = e.clientX - s.lastX;
      const dy = e.clientY - s.lastY;
      s.totalDragDist += Math.hypot(dx, dy);

      if (s.pointerMode === 'turn') {
        s.targetTurn = s.startTurn + (e.clientX - s.startX) * 0.42;
        // Account for 180deg Y-turn so vertical drag always follows screen up/down naturally
        const facingSign = Math.cos((s.targetTurn * Math.PI) / 180) >= 0 ? -1 : 1;
        s.targetTilt = clamp(s.targetTilt + dy * 0.28 * facingSign, -32, 32);
        s.lastTurnInteractionTime = now;
      } else if (s.pointerMode === 'carousel') {
        const stageW = stage.clientWidth || 1000;
        const deltaPos = -dx / Math.max(220, stageW * 0.32);
        s.targetPosition = clamp(s.targetPosition + deltaPos, -0.35, count - 0.65);
        const instantVel = (deltaPos / dt) * 1000;
        s.velocity = s.velocity * 0.65 + instantVel * 0.35;
        updateActiveIndex(s.targetPosition);
      }

      s.lastX = e.clientX;
      s.lastY = e.clientY;
      s.lastMoveTime = now;
    };

    const onPointerUp = (e: PointerEvent) => {
      const s = stateRef.current;
      if (!s.pointerDown || e.pointerId !== s.pointerId) return;
      s.pointerDown = false;
      setIsDraggingCenter(false);

      try {
        stage.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore
      }

      const wasClick = s.totalDragDist < 8;

      if (wasClick && s.targetIndexOnClick !== -1) {
        if (s.targetIndexOnClick === activeIndexRef.current) {
          openCenteredEdition();
        } else {
          s.targetTurn = 0;
          s.targetTilt = 0;
          snapToIndex(s.targetIndexOnClick, 0);
        }
      } else if (s.pointerMode === 'carousel') {
        const projected = s.targetPosition + s.velocity * 0.14;
        snapToIndex(Math.round(projected), s.velocity);
      } else if (s.pointerMode === 'turn') {
        s.lastTurnInteractionTime = performance.now();
      }

      s.pointerMode = 'none';
    };

    stage.addEventListener('pointerdown', onPointerDown);
    stage.addEventListener('pointermove', onPointerMove);
    stage.addEventListener('pointerup', onPointerUp);
    stage.addEventListener('pointercancel', onPointerUp);

    return () => {
      stage.removeEventListener('pointerdown', onPointerDown);
      stage.removeEventListener('pointermove', onPointerMove);
      stage.removeEventListener('pointerup', onPointerUp);
      stage.removeEventListener('pointercancel', onPointerUp);
    };
  }, [count, openCenteredEdition, snapToIndex, stageRef, updateActiveIndex]);

  // Main requestAnimationFrame physics & DOM transform loop
  useEffect(() => {
    const s = stateRef.current;
    s.mountTime = 0;
    s.revealDone = false;
    let rafId = 0;
    let lastFrameTime = 0;
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const bodyEls = caseRefs.current.map(
      (el) => (el?.querySelector('.album-body') as HTMLElement | null) ?? null
    );
    const shadowEls = caseRefs.current.map(
      (el) => (el?.querySelector('.case-shadow') as HTMLElement | null) ?? null
    );

    const frame = (now: number) => {
      if (s.mountTime === 0) {
        s.mountTime = now;
        lastFrameTime = now;
      }
      const dt = Math.min(0.05, (now - lastFrameTime) / 1000);
      lastFrameTime = now;

      if (modeRef.current === 'reading') {
        rafId = requestAnimationFrame(frame);
        return;
      }

      const dampPosAlpha = 1 - Math.exp(-15 * dt);
      const dampTurnAlpha = 1 - Math.exp(-13 * dt);

      // 1. Carousel snap interpolation (Hermite) or smooth exponential follow
      if (s.snapActive) {
        const t = (now - s.snapStartTime) / s.snapDuration;
        if (t >= 1) {
          s.position = s.snapTo;
          s.targetPosition = s.snapTo;
          s.velocity = 0;
          s.snapActive = false;
        } else {
          s.position = hermite(t, s.snapFrom, s.snapFromVel, s.snapTo, 0);
        }
      } else {
        const diff = s.targetPosition - s.position;
        s.position = Math.abs(diff) < 0.0005 ? s.targetPosition : s.position + diff * dampPosAlpha;
      }

      // 2. Centered 3D turn/tilt smooth damping & spring-back after 1000ms idle
      if (
        modeRef.current === 'collection' &&
        !s.pointerDown &&
        (Math.abs(s.targetTurn) > 0.05 || Math.abs(s.targetTilt) > 0.05)
      ) {
        if (!s.springActive && now - s.lastTurnInteractionTime > 1000) {
          s.springActive = true;
          s.springStartTime = now;
          s.springFromTurn = s.turn;
          s.springFromTilt = s.tilt;
          s.springToTurn = Math.round(s.turn / 360) * 360;
        }
        if (s.springActive) {
          const st = (now - s.springStartTime) / 820;
          if (st >= 1) {
            s.turn = 0;
            s.targetTurn = 0;
            s.tilt = 0;
            s.targetTilt = 0;
            s.springActive = false;
          } else {
            const ease = quinticSmoothstep(st);
            s.turn = s.springFromTurn + (s.springToTurn - s.springFromTurn) * ease;
            s.targetTurn = s.turn;
            s.tilt = s.springFromTilt * (1 - ease);
            s.targetTilt = s.tilt;
          }
        }
      } else if (!s.springActive) {
        s.turn += (s.targetTurn - s.turn) * dampTurnAlpha;
        s.tilt += (s.targetTilt - s.tilt) * dampTurnAlpha;
      }

      // 3. Opening -> Entering -> Reading (Turn 180deg -> Open inward flap -> Emerge pages)
      if (modeRef.current === 'opening') {
        const elapsed = now - s.seqStartTime;
        // Phase A: Lift & turn envelope smoothly from current angle to 180deg (0 - 620ms)
        const turnT = clamp(elapsed / 620, 0, 1);
        const easedTurn = quinticSmoothstep(turnT);
        s.pick = easedTurn;
        s.turn = s.openFromTurn + (s.openTargetTurn - s.openFromTurn) * easedTurn;
        s.targetTurn = s.turn;
        s.tilt = s.openFromTilt * (1 - easedTurn);
        s.targetTilt = s.tilt;

        // Phase B: Envelope flap unseals & folds flat to 180deg (220ms - 700ms)
        const flapT = clamp((elapsed - 220) / 480, 0, 1);
        s.flap = 180 * quinticSmoothstep(flapT);

        // Phase C: Cards fly straight out as a bundle (560ms - 1160ms) then fan out around the envelope (820ms - 1340ms)
        const pullT = clamp((elapsed - 560) / 600, 0, 1);
        s.sheetPull = quinticSmoothstep(pullT);
        const liftT = clamp((elapsed - 820) / 520, 0, 1);
        s.sheetLift = quinticSmoothstep(liftT);

        if (elapsed >= 1340) {
          s.seqStartTime = now;
          modeRef.current = 'entering';
          setMode('entering');
          if (projectViewRef.current) {
            projectViewRef.current.style.setProperty('--gallery-arrange', '0');
          }
        }
      } else if (modeRef.current === 'entering') {
        const elapsed = now - s.seqStartTime;

        if (!s.closingFromReading) {
          // Smoothly crossfade in while unstacking cards from center into the 3D fisheye grid
          const fadeT = quinticSmoothstep(clamp(elapsed / 420, 0, 1));
          const arrangeT = quinticSmoothstep(clamp(elapsed / 780, 0, 1));
          if (projectViewRef.current) {
            projectViewRef.current.style.clipPath = 'none';
            projectViewRef.current.style.opacity = fadeT.toFixed(3);
            projectViewRef.current.style.setProperty('--gallery-arrange', arrangeT.toFixed(4));
          }
          if (elapsed >= 780) {
            if (projectViewRef.current) {
              projectViewRef.current.style.opacity = '1';
              projectViewRef.current.style.setProperty('--gallery-arrange', '1');
            }
            modeRef.current = 'reading';
            setMode('reading');
          }
        } else {
          // Gather gallery cards back into center stack -> un-fan & tuck pages in -> close flap -> turn 180deg back to front
          const gatherT = quinticSmoothstep(clamp(elapsed / 540, 0, 1));
          const fadeOutT = quinticSmoothstep(clamp((elapsed - 220) / 340, 0, 1));
          if (projectViewRef.current) {
            projectViewRef.current.style.clipPath = 'none';
            projectViewRef.current.style.setProperty('--gallery-arrange', (1 - gatherT).toFixed(4));
            projectViewRef.current.style.opacity = (1 - fadeOutT).toFixed(3);
          }

          if (elapsed >= 380) {
            const unliftT = clamp((elapsed - 380) / 400, 0, 1);
            s.sheetLift = 1 - quinticSmoothstep(unliftT);
          }

          if (elapsed >= 440) {
            const tuckT = clamp((elapsed - 440) / 480, 0, 1);
            s.sheetPull = 1 - quinticSmoothstep(tuckT);
          }

          if (elapsed >= 780) {
            const closeFlapT = clamp((elapsed - 780) / 440, 0, 1);
            s.flap = 180 * (1 - quinticSmoothstep(closeFlapT));
          }

          if (elapsed >= 1020) {
            const turnBackT = clamp((elapsed - 1020) / 580, 0, 1);
            const easedBack = quinticSmoothstep(turnBackT);
            s.turn = s.openTargetTurn * (1 - easedBack);
            s.targetTurn = s.turn;
            s.pick = 1 - easedBack;
          }

          if (elapsed >= 1600) {
            s.flap = 0;
            s.sheetPull = 0;
            s.sheetLift = 0;
            s.pick = 0;
            s.turn = 0;
            s.targetTurn = 0;
            s.closingFromReading = false;
            modeRef.current = 'collection';
            setMode('collection');
          }
        }
      }

      // 4. Update all jewel-case DOM transforms & shadows
      const stageEl = stageRef.current;
      const stageH = stageEl?.clientHeight || 500;
      const stageW = stageEl?.clientWidth || 1200;
      const firstCase = caseRefs.current[0];
      const caseSize = firstCase?.offsetWidth || Math.min(336, Math.max(210, Math.min(stageW * 0.58, stageH * 0.5)));
      const spacing =
        stageW < 768
          ? Math.max(caseSize * 1.12, stageW * 0.66)
          : Math.max(caseSize * 0.85, Math.min(stageW * 0.22, 275));
      const baseScale = stageW < 640 ? 0.86 : 0.92;

      for (let i = 0; i < count; i++) {
        const el = caseRefs.current[i];
        if (!el) continue;

        const offset = i - s.position;
        const absOffset = Math.abs(offset);
        const isCentered = i === activeIndexRef.current;

        // Entry reveal (760ms quintic smoothstep + 70ms stagger outward from center, 40ms lead-in)
        let reveal = 1;
        if (!reduced && !s.revealDone) {
          const staggerDelay = 40 + absOffset * 70;
          const rt = clamp((now - s.mountTime - staggerDelay) / 760, 0, 1);
          reveal = quinticSmoothstep(rt);
        }
        if (i === count - 1 && now - s.mountTime > 40 + 760 + count * 70) {
          s.revealDone = true;
        }

        const focusWeight = 1 - smoothstep(clamp(absOffset, 0, 1));
        const revealScale = 0.9 + 0.1 * reveal;
        const scale = baseScale * (1 + 0.12 * focusWeight) * revealScale;

        // Fan out & angle inward; nudge active envelope slightly down as decorated pages emerge from top
        const sheetPull = isCentered ? s.sheetPull : 0;
        const sheetLift = isCentered ? s.sheetLift : 0;
        const flapDeg = isCentered ? s.flap : 0;
        const x = offset * spacing;
        const revealY = (1 - reveal) * stageH * 0.22;
        const revealRotX = (1 - reveal) * 10;
        const revealRotY = (1 - reveal) * Math.sign(offset || 1) * 18;

        const fanRotY = clamp(offset, -1, 1) * (stageW < 768 ? -22 : -48);
        const turnY = isCentered ? s.turn : 0;
        const tiltX = isCentered ? s.tilt : 0;
        const shelfGyroActive = modeRef.current === 'collection' && !s.pointerDown;
        const gyroRotY = shelfGyroActive
          ? isCentered
            ? gyroRef.current.gx * 11
            : gyroRef.current.gx * 3.5
          : 0;
        const gyroRotX = shelfGyroActive
          ? isCentered
            ? -gyroRef.current.gy * 8
            : -gyroRef.current.gy * 2.5
          : 0;
        const gyroShiftX = shelfGyroActive && isCentered ? gyroRef.current.gx * 10 : 0;
        const gyroShiftY = shelfGyroActive && isCentered ? gyroRef.current.gy * 7 : 0;

        // Pick & neighbor fade during opening
        const pickZ = isCentered ? s.pick * 26 : -absOffset * 35;
        const pickY = isCentered ? s.pick * 8 + sheetPull * (stageH * 0.11) : 0;
        const neighborDropY = !isCentered ? s.pick * 36 : 0;
        const opacity = isCentered
          ? reveal
          : Math.max(0, (1 - clamp((absOffset - 3.6) * 0.55, 0, 1)) * reveal * (1 - s.pick * 0.92));

        const totalRotY = fanRotY + turnY + revealRotY + gyroRotY;
        const totalRotX = tiltX + revealRotX + gyroRotX;

        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(Math.round(100 - absOffset * 10 + (isCentered ? 50 : 0)));
        el.style.pointerEvents = opacity > 0.15 && absOffset < 3.5 ? 'auto' : 'none';
        el.style.transform = `translate3d(${(x + gyroShiftX).toFixed(2)}px, ${(
          revealY +
          pickY +
          neighborDropY +
          gyroShiftY
        ).toFixed(2)}px, ${pickZ.toFixed(2)}px) scale(${scale.toFixed(4)})`;

        // Apply perspective(2400px) + 3D rotation directly on .album-body
        const bodyEl = bodyEls[i] ?? (el.querySelector('.album-body') as HTMLElement | null);
        if (bodyEl) {
          bodyEl.style.transform = `perspective(2400px) rotateY(${totalRotY.toFixed(2)}deg) rotateX(${totalRotX.toFixed(2)}deg)`;
        }

        // CSS variables for top-opening flap, emerging decorated pages & reflective gold foil angle
        const flapZOffset = -0.6 + quinticSmoothstep(clamp((flapDeg - 85) / 85, 0, 1)) * 14.6;
        el.style.setProperty('--flap', flapDeg.toFixed(2));
        el.style.setProperty('--flap-z', `${flapZOffset.toFixed(2)}px`);
        el.style.setProperty('--sheet-pull', sheetPull.toFixed(4));
        el.style.setProperty('--sheet-lift', sheetLift.toFixed(4));
        el.style.setProperty('--pocket-opacity', clamp(flapDeg / 35, 0, 1).toFixed(3));
        const foilAngle = 122 + totalRotY * 1.8 - totalRotX * 1.4;
        el.style.setProperty('--foil-angle', `${foilAngle.toFixed(1)}deg`);

        // Dynamic ground shadow (exact reference rotateX(60deg) + scale contraction on angled cards)
        const shadowEl = shadowEls[i] ?? (el.querySelector('.case-shadow') as HTMLElement | null);
        if (shadowEl) {
          const shadowX = clamp(Math.sin((totalRotY * Math.PI) / 180) * 21.25, -24, 24);
          const shadowY = clamp(s.pick * 10 + totalRotX * 0.2, -8, 16);
          const shadowScaleX =
            Math.max(0.55, 1 - Math.abs(Math.sin((totalRotY * Math.PI) / 180)) * 0.34);
          const shadowScaleY = 1 - s.pick * 0.15;
          const shadowOpacity = clamp(0.65 * opacity * (1 - s.pick * 0.25), 0, 0.72);
          shadowEl.style.opacity = shadowOpacity.toFixed(3);
          shadowEl.style.transform = `translate(${shadowX.toFixed(2)}px, ${shadowY.toFixed(2)}px) rotateX(60deg) scale(${shadowScaleX.toFixed(4)}, ${shadowScaleY.toFixed(4)})`;
        }
      }

      // Position decorated Live Invite nudge card with exact same envelope physics
      const nudgeEl = nudgeRef?.current;
      if (nudgeEl) {
        const nudgeOffset = count - s.position;
        const nudgeAbs = Math.abs(nudgeOffset);

        let nudgeReveal = 1;
        if (!reduced && !s.revealDone) {
          const staggerDelay = 40 + nudgeAbs * 70;
          const rt = clamp((now - s.mountTime - staggerDelay) / 760, 0, 1);
          nudgeReveal = quinticSmoothstep(rt);
        }

        const nudgeFocus = 1 - smoothstep(clamp(nudgeAbs, 0, 1));
        const nudgeScale = baseScale * (1 + 0.12 * nudgeFocus) * (0.9 + 0.1 * nudgeReveal);
        const nudgeX = nudgeOffset * (stageW < 768 ? spacing * 0.88 : spacing);
        const nudgeRevealY = (1 - nudgeReveal) * stageH * 0.22;
        const nudgeRevealRotX = (1 - nudgeReveal) * 10;
        const nudgeRevealRotY = (1 - nudgeReveal) * Math.sign(nudgeOffset || 1) * 18;
        const nudgeFanRotY = clamp(nudgeOffset, -1, 1) * (stageW < 768 ? -16 : -32);
        const nudgeShelfGyro = modeRef.current === 'collection' && !s.pointerDown;
        const nudgeGyroY = nudgeShelfGyro ? gyroRef.current.gx * 3.5 : 0;
        const nudgeGyroX = nudgeShelfGyro ? -gyroRef.current.gy * 2.5 : 0;
        const nudgeTotalRotY = nudgeFanRotY + nudgeRevealRotY + nudgeGyroY;
        const nudgeTotalRotX = nudgeRevealRotX + nudgeGyroX;
        const nudgeOpacity = Math.max(
          0,
          (1 - clamp((nudgeAbs - 3.6) * 0.55, 0, 1)) * nudgeReveal * (1 - s.pick * 0.92)
        );

        nudgeEl.style.opacity = nudgeOpacity.toFixed(3);
        nudgeEl.style.zIndex = nudgeAbs <= 1.2 ? '160' : String(Math.round(100 - nudgeAbs * 10));
        nudgeEl.style.pointerEvents =
          nudgeOpacity > 0.15 && nudgeAbs < 3.5 ? 'auto' : 'none';
        nudgeEl.style.transform = `translate3d(${nudgeX.toFixed(2)}px, ${(
          nudgeRevealY +
          s.pick * 36
        ).toFixed(2)}px, ${(-nudgeAbs * 8).toFixed(2)}px) scale(${nudgeScale.toFixed(4)})`;

        const nudgeBodyEl = nudgeEl.querySelector('.showcase-live-nudge-body') as HTMLElement | null;
        if (nudgeBodyEl) {
          nudgeBodyEl.style.transform = `perspective(2400px) rotateY(${nudgeTotalRotY.toFixed(2)}deg) rotateX(${nudgeTotalRotX.toFixed(2)}deg)`;
        }

        const nudgeShadowEl = nudgeEl.querySelector('.case-shadow') as HTMLElement | null;
        if (nudgeShadowEl) {
          const sx = clamp(Math.sin((nudgeTotalRotY * Math.PI) / 180) * 21.25, -24, 24);
          const sy = clamp(s.pick * 10 + nudgeTotalRotX * 0.2, -8, 16);
          const ssx = Math.max(0.55, 1 - Math.abs(Math.sin((nudgeTotalRotY * Math.PI) / 180)) * 0.34);
          const ssy = 1 - s.pick * 0.15;
          const sop = clamp(0.65 * nudgeOpacity * (1 - s.pick * 0.25), 0, 0.72);
          nudgeShadowEl.style.opacity = sop.toFixed(3);
          nudgeShadowEl.style.transform = `translate(${sx.toFixed(2)}px, ${sy.toFixed(2)}px) rotateX(60deg) scale(${ssx.toFixed(4)}, ${ssy.toFixed(4)})`;
        }
      }

      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafId);
  }, [caseRefs, count, gyroRef, nudgeRef, portalWashRef, projectViewRef, stageRef]);

  return {
    activeIndex,
    mode,
    isTouchDevice,
    isDraggingCenter,
    stepIndex,
    openCenteredEdition,
    closeEdition,
    selectEditionImmediate,
  };
}

