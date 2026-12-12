'use client';

import { useEffect, useMemo, useRef } from 'react';
import type { InviteEdition } from '../data/invitesData';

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
];

const COLS = 7;
const ROWS = 7;
const TOTAL_SLOTS = COLS * ROWS;

function mod(n: number, m: number): number {
  return ((n % m) + m) % m;
}

function deadzone(v: number, dz = 0.12): number {
  const abs = Math.abs(v);
  if (abs <= dz) return 0;
  return Math.sign(v) * ((abs - dz) / (1 - dz));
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
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);

  const camRef = useRef({
    x: 0,
    y: 0,
    targetX: 0,
    targetY: 0,
    // Cursor-driven infinite glide velocity
    cursorNx: 0,
    cursorNy: 0,
    cursorActive: false,
    // Touch/drag inertia
    vx: 0,
    vy: 0,
    dragging: false,
    pointerId: -1,
    lastX: 0,
    lastY: 0,
    lastTime: 0,
  });

  const pool = useMemo(() => GALLERY_POOL, []);

  useEffect(() => {
    const c = camRef.current;
    c.x = 0;
    c.y = 0;
    c.targetX = 0;
    c.targetY = 0;
    c.vx = 0;
    c.vy = 0;
    c.cursorNx = 0;
    c.cursorNy = 0;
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

  // Truly infinite 3D fisheye rAF loop (cursor-movement glide + touch inertia)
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

      const cellW = isMobile ? 220 : 310;
      const cellH = isMobile ? 310 : 430;

      // Cursor movement glides the infinite gallery without needing to click/drag
      if (c.cursorActive && !c.dragging) {
        const gx = deadzone(c.cursorNx, 0.12);
        const gy = deadzone(c.cursorNy, 0.12);
        c.targetX += -gx * 480 * dt;
        c.targetY += -gy * 420 * dt;
      } else if (!c.dragging) {
        c.targetX += c.vx * dt;
        c.targetY += c.vy * dt;
        const friction = Math.exp(-5.5 * dt);
        c.vx *= friction;
        c.vy *= friction;
      }

      const alpha = 1 - Math.exp(-16 * dt);
      c.x += (c.targetX - c.x) * alpha;
      c.y += (c.targetY - c.y) * alpha;

      const arrangeRaw = projectViewRef.current?.style.getPropertyValue('--gallery-arrange');
      const arrange =
        arrangeRaw !== undefined && arrangeRaw !== ''
          ? Math.max(0, Math.min(1, parseFloat(arrangeRaw)))
          : isActive
          ? 1
          : 0;

      const centerCol = Math.round(-c.x / cellW);
      const centerRow = Math.round(-c.y / cellH);

      let idx = 0;
      for (let rOff = -3; rOff <= 3; rOff++) {
        for (let cOff = -3; cOff <= 3; cOff++) {
          const gridCol = centerCol + cOff;
          const gridRow = centerRow + rOff;
          const cellEl = cellRefs.current[idx];
          const imgEl = imgRefs.current[idx];
          const slotIndex = idx;
          idx++;

          if (!cellEl) continue;

          const sx = gridCol * cellW + c.x;
          const sy = gridRow * cellH + c.y;

          const nx = sx / Math.max(320, vw * 0.55);
          const ny = sy / Math.max(320, vh * 0.55);
          const dist2 = nx * nx + ny * ny;
          const dist = Math.sqrt(dist2);

          const rotY = nx * -20;
          const rotX = ny * 16;
          const tz = -dist2 * (isMobile ? 95 : 155);
          const gridScale = Math.max(0.76, 1 - dist * 0.085);

          // When arrange < 1 (opening or closing), cards stack neatly at center and fan/unstack outward
          const stackZ = -(cOff * cOff + rOff * rOff) * 4;
          const stackFan = (cOff * 3.5 + rOff * 1.5) * (1 - arrange);
          const curX = sx * arrange;
          const curY = sy * arrange - (1 - arrange) * 18;
          const curZ = tz * arrange + stackZ * (1 - arrange);
          const curRotY = rotY * arrange;
          const curRotX = rotX * arrange;
          const curScale = 0.88 * (1 - arrange) + gridScale * arrange;

          // Hide outermost wrapping edge completely off-screen so wrap-around is never visible
          const offscreenX = Math.abs(sx) > vw * 0.78 + cellW;
          const offscreenY = Math.abs(sy) > vh * 0.78 + cellH;
          cellEl.style.opacity = offscreenX || offscreenY ? '0' : '1';
          cellEl.style.width = `${cellW}px`;
          cellEl.style.height = `${cellH}px`;
          cellEl.style.transform = `translate(-50%, -50%) perspective(1200px) translate3d(${curX.toFixed(
            1
          )}px, ${curY.toFixed(1)}px, ${curZ.toFixed(
            1
          )}px) rotateY(${curRotY.toFixed(2)}deg) rotateX(${curRotX.toFixed(
            2
          )}deg) rotateZ(${stackFan.toFixed(2)}deg) scale(${curScale.toFixed(4)})`;
          cellEl.style.zIndex = String(
            arrange < 0.99
              ? 120 - (Math.abs(cOff) + Math.abs(rOff)) * 10 - (slotIndex % 3)
              : Math.round(100 - dist * 20)
          );

          if (imgEl) {
            const poolIdx = mod(gridCol * 3 + gridRow * 5, pool.length);
            const targetSrc = pool[poolIdx];
            if (imgEl.dataset.src !== targetSrc) {
              imgEl.dataset.src = targetSrc;
              imgEl.src = targetSrc;
            }
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isActive, isEntering, pool]);

  // Cursor-movement glide (mouse) + touch swipe + wheel
  useEffect(() => {
    const vp = viewportRef.current;
    if (!vp) return;

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') return; // Mouse moves without dragging
      if ((e.target as HTMLElement | null)?.closest('button')) return;

      const c = camRef.current;
      c.dragging = true;
      c.pointerId = e.pointerId;
      c.lastX = e.clientX;
      c.lastY = e.clientY;
      c.lastTime = performance.now();
      c.vx = 0;
      c.vy = 0;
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

      if (!c.dragging || e.pointerId !== c.pointerId) return;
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
    };

    const onPointerLeave = () => {
      camRef.current.cursorActive = false;
    };

    const onPointerUp = (e: PointerEvent) => {
      const c = camRef.current;
      if (!c.dragging || e.pointerId !== c.pointerId) return;
      c.dragging = false;
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const c = camRef.current;
      c.targetX -= e.deltaX;
      c.targetY -= e.deltaY;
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
        {Array.from({ length: TOTAL_SLOTS }).map((_, i) => (
          <div
            key={i}
            ref={(el) => {
              cellRefs.current[i] = el;
            }}
            className="gallery-cell gallery-cell--fisheye"
          >
            <div className="gallery-frame">
              <img
                ref={(el) => {
                  imgRefs.current[i] = el;
                }}
                src={pool[i % pool.length]}
                alt=""
                draggable={false}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
