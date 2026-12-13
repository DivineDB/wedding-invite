'use client';

import { useEffect, useRef, useState } from 'react';
import type { InviteEdition } from '../data/invitesData';
import { useGyroParallax } from '../hooks/useGyroParallax';

interface EditionReaderProps {
  edition: InviteEdition;
  totalCount: number;
  isActive: boolean;
  isEntering: boolean;
  projectViewRef: React.RefObject<HTMLElement | null>;
  portalWashRef: React.RefObject<HTMLDivElement | null>;
  onBackToCollection: () => void;
  onNextEdition: () => void;
  onOpenMenu: () => void;
}

const GALLERY_POOL = [
  '/pages/gallery-01.jpg',
  '/pages/gallery-02.jpg',
  '/pages/gallery-03.jpg',
  '/pages/gallery-04.jpg',
  '/pages/gallery-05.jpg',
  '/pages/indigo-01.png',
  '/pages/indigo-02.png',
  '/pages/indigo-03.png',
  '/pages/indigo-04.png',
  '/pages/indigo-05.png',
  '/covers/cover-01.jpg',
  '/covers/cover-02.jpg',
  '/covers/cover-03.jpg',
  '/covers/cover-04.jpg',
  '/covers/cover-05.jpg',
  '/covers/cover-06.jpg',
];

const GRID_DIM = 9;
const HALF_DIM = 4;
const TOTAL_SLOTS = GRID_DIM * GRID_DIM;

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function mod(n: number, m: number): number {
  return ((n % m) + m) % m;
}

function deadzone(v: number, dz = 0.12): number {
  const abs = Math.abs(v);
  if (abs <= dz) return 0;
  return Math.sign(v) * ((abs - dz) / (1 - dz));
}

function shuffleArray<T>(arr: readonly T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Builds a deterministic 9x9 tile assignment from the randomized 16-image pool
 * such that no two horizontally or vertically adjacent tiles (including wrap) match.
 */
function buildTileSources(shuffledPool: string[]): string[] {
  const result = new Array<string>(TOTAL_SLOTS);
  for (let r = 0; r < GRID_DIM; r++) {
    for (let c = 0; c < GRID_DIM; c++) {
      let idx = (r * 5 + c * 3) % shuffledPool.length;
      const left = c > 0 ? result[r * GRID_DIM + (c - 1)] : null;
      const up = r > 0 ? result[(r - 1) * GRID_DIM + c] : null;
      let guard = 0;
      while (
        (shuffledPool[idx] === left || shuffledPool[idx] === up) &&
        guard < shuffledPool.length
      ) {
        idx = (idx + 1) % shuffledPool.length;
        guard++;
      }
      result[r * GRID_DIM + c] = shuffledPool[idx];
    }
  }
  return result;
}

export function EditionReader({
  edition,
  isActive,
  isEntering,
  projectViewRef,
  onBackToCollection,
}: EditionReaderProps) {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const cellRefs = useRef<(HTMLDivElement | null)[]>([]);
  const gyroRef = useGyroParallax(isActive || isEntering);

  // Persistent 9x9 slot sources per edition — never mutated during panning/zooming
  const [slotSources, setSlotSources] = useState<string[]>(() =>
    buildTileSources(edition.galleryImages)
  );

  useEffect(() => {
    setSlotSources(buildTileSources(shuffleArray(edition.galleryImages)));
  }, [edition.slug, edition.galleryImages]);

  const camRef = useRef({
    x: 0,
    y: 0,
    zoom: 1,
    targetX: 0,
    targetY: 0,
    targetZoom: 1,
    cursorNx: 0,
    cursorNy: 0,
    cursorActive: false,
    vx: 0,
    vy: 0,
    touches: new Map<number, { x: number; y: number }>(),
    pinching: false,
    pinchStartDist: 0,
    pinchStartZoom: 1,
    lastMidX: 0,
    lastMidY: 0,
    lastX: 0,
    lastY: 0,
    lastTime: 0,
  });

  useEffect(() => {
    const c = camRef.current;
    c.x = 0;
    c.y = 0;
    c.zoom = 1;
    c.targetX = 0;
    c.targetY = 0;
    c.targetZoom = 1;
    c.vx = 0;
    c.vy = 0;
    c.cursorNx = 0;
    c.cursorNy = 0;
    c.touches.clear();
    c.pinching = false;
  }, [edition.slug]);

  useEffect(() => {
    if (!isActive) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onBackToCollection();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isActive, onBackToCollection]);

  // Truly infinite 3D fisheye rAF loop with persistent 9x9 toroidal slots
  useEffect(() => {
    if (!isActive && !isEntering) return;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const c = camRef.current;
      const vp = viewportRef.current;
      const vw = vp?.clientWidth || window.innerWidth;
      const vh = vp?.clientHeight || window.innerHeight;
      const isMobile = vw < 768;
      const isTouching = c.touches.size > 0;

      if (c.cursorActive && !isTouching) {
        const gx = deadzone(c.cursorNx, 0.12);
        const gy = deadzone(c.cursorNy, 0.12);
        c.targetX += -gx * 480 * dt;
        c.targetY += -gy * 420 * dt;
      } else if (!isTouching) {
        c.targetX += c.vx * dt;
        c.targetY += c.vy * dt;
        const friction = Math.exp(-5.5 * dt);
        c.vx *= friction;
        c.vy *= friction;
      }

      const alpha = 1 - Math.exp(-16 * dt);
      c.x += (c.targetX - c.x) * alpha;
      c.y += (c.targetY - c.y) * alpha;
      c.zoom += (c.targetZoom - c.zoom) * alpha;

      const baseCellW = isMobile ? 220 : 310;
      const baseCellH = isMobile ? 310 : 430;
      const cellW = baseCellW * c.zoom;
      const cellH = baseCellH * c.zoom;

      const arrangeRaw = projectViewRef.current?.style.getPropertyValue('--gallery-arrange');
      const arrange =
        arrangeRaw !== undefined && arrangeRaw !== ''
          ? Math.max(0, Math.min(1, parseFloat(arrangeRaw)))
          : isActive
          ? 1
          : 0;

      const { gx: gyroX, gy: gyroY } = gyroRef.current;

      const centerCol = Math.round(-c.x / cellW);
      const centerRow = Math.round(-c.y / cellH);

      for (let rOff = -HALF_DIM; rOff <= HALF_DIM; rOff++) {
        for (let cOff = -HALF_DIM; cOff <= HALF_DIM; cOff++) {
          const gridCol = centerCol + cOff;
          const gridRow = centerRow + rOff;

          // Persistent toroidal slot index — img.src NEVER swaps during pan/zoom!
          const slotRow = mod(gridRow, GRID_DIM);
          const slotCol = mod(gridCol, GRID_DIM);
          const slotIdx = slotRow * GRID_DIM + slotCol;
          const cellEl = cellRefs.current[slotIdx];
          if (!cellEl) continue;

          const sx = gridCol * cellW + c.x + gyroX * 26 * arrange;
          const sy = gridRow * cellH + c.y + gyroY * 20 * arrange;

          const nx = sx / Math.max(320, vw * 0.55);
          const ny = sy / Math.max(320, vh * 0.55);
          const dist2 = nx * nx + ny * ny;
          const dist = Math.sqrt(dist2);

          const rotY = nx * -20 + gyroX * 4 * arrange;
          const rotX = ny * 16 - gyroY * 3 * arrange;
          const tz = -dist2 * (isMobile ? 95 : 155);
          const gridScale = Math.max(0.76, 1 - dist * 0.085);

          const stackZ = -(cOff * cOff + rOff * rOff) * 4;
          const stackFan = (cOff * 3.5 + rOff * 1.5) * (1 - arrange);
          const curX = sx * arrange;
          const curY = sy * arrange - (1 - arrange) * 18;
          const curZ = tz * arrange + stackZ * (1 - arrange);
          const curRotY = rotY * arrange;
          const curRotX = rotX * arrange;
          const curScale = 0.88 * (1 - arrange) + gridScale * arrange;

          const offscreenX = Math.abs(sx) > vw * 0.78 + cellW;
          const offscreenY = Math.abs(sy) > vh * 0.78 + cellH;
          cellEl.style.opacity = offscreenX || offscreenY ? '0' : '1';
          cellEl.style.width = `${cellW.toFixed(1)}px`;
          cellEl.style.height = `${cellH.toFixed(1)}px`;
          cellEl.style.transform = `translate(-50%, -50%) perspective(1200px) translate3d(${curX.toFixed(
            1
          )}px, ${curY.toFixed(1)}px, ${curZ.toFixed(
            1
          )}px) rotateY(${curRotY.toFixed(2)}deg) rotateX(${curRotX.toFixed(
            2
          )}deg) rotateZ(${stackFan.toFixed(2)}deg) scale(${curScale.toFixed(4)})`;
          cellEl.style.zIndex = String(
            arrange < 0.99
              ? 120 - (Math.abs(cOff) + Math.abs(rOff)) * 10 - (slotIdx % 3)
              : Math.round(100 - dist * 20)
          );
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [gyroRef, isActive, isEntering, projectViewRef]);

  // Multi-touch pinch-to-zoom + 1-finger pan + desktop cursor-glide + wheel zoom
  useEffect(() => {
    const vp = viewportRef.current;
    if (!vp) return;

    const getPinchMetrics = () => {
      const pts = Array.from(camRef.current.touches.values());
      const [p1, p2] = pts;
      return {
        dist: Math.hypot(p2.x - p1.x, p2.y - p1.y),
        midX: (p1.x + p2.x) / 2,
        midY: (p1.y + p2.y) / 2,
      };
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') return;
      if ((e.target as HTMLElement | null)?.closest('button')) return;

      const c = camRef.current;
      c.touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
      c.vx = 0;
      c.vy = 0;

      if (c.touches.size === 1) {
        c.pinching = false;
        c.lastX = e.clientX;
        c.lastY = e.clientY;
        c.lastTime = performance.now();
      } else if (c.touches.size === 2) {
        c.pinching = true;
        const { dist, midX, midY } = getPinchMetrics();
        c.pinchStartDist = Math.max(10, dist);
        c.pinchStartZoom = c.targetZoom;
        c.lastMidX = midX;
        c.lastMidY = midY;
      }

      try {
        vp.setPointerCapture(e.pointerId);
      } catch {
        // Ignore
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const c = camRef.current;
      if (e.pointerType === 'mouse') {
        const rect = vp.getBoundingClientRect();
        c.cursorNx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
        c.cursorNy = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
        c.cursorActive = true;
        return;
      }

      if (!c.touches.has(e.pointerId)) return;
      c.touches.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (c.touches.size === 2) {
        const { dist, midX, midY } = getPinchMetrics();
        const prevZoom = c.targetZoom;
        const nextZoom = clamp(c.pinchStartZoom * (dist / c.pinchStartDist), 0.55, 2.2);
        const zoomRatio = nextZoom / prevZoom;

        c.targetX = c.targetX * zoomRatio + (midX - c.lastMidX);
        c.targetY = c.targetY * zoomRatio + (midY - c.lastMidY);
        c.targetZoom = nextZoom;

        c.lastMidX = midX;
        c.lastMidY = midY;
      } else if (c.touches.size === 1 && !c.pinching) {
        const now = performance.now();
        const dt = Math.max(0.004, (now - c.lastTime) / 1000);
        const dx = e.clientX - c.lastX;
        const dy = e.clientY - c.lastY;

        c.targetX += dx;
        c.targetY += dy;
        c.vx = c.vx * 0.6 + (dx / dt) * 0.4;
        c.vy = c.vy * 0.6 + (dy / dt) * 0.4;

        c.lastX = e.clientX;
        c.lastY = e.clientY;
        c.lastTime = now;
      }
    };

    const onPointerLeave = () => {
      camRef.current.cursorActive = false;
    };

    const onPointerUp = (e: PointerEvent) => {
      const c = camRef.current;
      if (!c.touches.has(e.pointerId)) return;
      c.touches.delete(e.pointerId);

      try {
        vp.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore
      }

      if (c.touches.size === 1) {
        const remaining = Array.from(c.touches.values())[0];
        c.pinching = false;
        c.lastX = remaining.x;
        c.lastY = remaining.y;
        c.lastTime = performance.now();
      } else if (c.touches.size === 0) {
        c.pinching = false;
      }
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const c = camRef.current;
      if (e.ctrlKey || e.metaKey) {
        const prevZoom = c.targetZoom;
        const nextZoom = clamp(prevZoom - e.deltaY * 0.0025, 0.55, 2.2);
        const ratio = nextZoom / prevZoom;
        c.targetX *= ratio;
        c.targetY *= ratio;
        c.targetZoom = nextZoom;
      } else {
        c.targetX -= e.deltaX;
        c.targetY -= e.deltaY;
      }
    };

    vp.addEventListener('pointerdown', onPointerDown);
    vp.addEventListener('pointermove', onPointerMove);
    vp.addEventListener('pointerleave', onPointerLeave);
    vp.addEventListener('pointerup', onPointerUp);
    vp.addEventListener('pointercancel', onPointerUp);
    vp.addEventListener('wheel', onWheel, { passive: false });

    return () => {
      vp.removeEventListener('pointerdown', onPointerDown);
      vp.removeEventListener('pointermove', onPointerMove);
      vp.removeEventListener('pointerleave', onPointerLeave);
      vp.removeEventListener('pointerup', onPointerUp);
      vp.removeEventListener('pointercancel', onPointerUp);
      vp.removeEventListener('wheel', onWheel);
    };
  }, []);

  return (
    <section
      ref={projectViewRef}
      id="project-view"
      className={`project-view gallery-reader${isActive ? ' is-open' : ''}${
        isEntering ? ' is-entering' : ''
      }`}
      aria-hidden={!isActive && !isEntering}
      aria-label={`${edition.title} infinite 3D fisheye gallery`}
    >
      <button
        type="button"
        className="gallery-close-btn"
        aria-label="Back to collection"
        onClick={onBackToCollection}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>
      </button>

      <div ref={viewportRef} className="gallery-viewport">
        {slotSources.map((src, i) => (
          <div
            key={i}
            ref={(el) => {
              cellRefs.current[i] = el;
            }}
            className="gallery-cell gallery-cell--fisheye"
          >
            <div className="gallery-frame">
              <img src={src} alt="" decoding="sync" draggable={false} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
