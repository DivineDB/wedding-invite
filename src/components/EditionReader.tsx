'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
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

const PREGRADED_PLATES = new Set([
  '/collections/harsheel-and-simran/harsheel-01.jpg',
  '/collections/harsheel-and-simran/harsheel-02.jpg',
  '/collections/harsheel-and-simran/harsheel-05.jpg',
  '/collections/harsheel-and-simran/harsheel-09.jpg',
  '/pages/harsheel-01.jpg',
  '/pages/harsheel-02.jpg',
  '/pages/harsheel-05.jpg',
  '/pages/harsheel-09.jpg',
]);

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
 * Builds a deterministic 9x9 toroidal tile assignment so no identical plates
 * sit adjacent horizontally, vertically, or diagonally (including wrap seams).
 */
function buildTileSources(shuffledPool: string[]): string[] {
  const result = new Array<string>(TOTAL_SLOTS).fill('');
  const len = shuffledPool.length;
  if (len === 0) return result;

  for (let r = 0; r < GRID_DIM; r++) {
    for (let c = 0; c < GRID_DIM; c++) {
      const forbidden = new Set<string>();
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = (r + dr + GRID_DIM) % GRID_DIM;
          const nc = (c + dc + GRID_DIM) % GRID_DIM;
          const neighbor = result[nr * GRID_DIM + nc];
          if (neighbor) forbidden.add(neighbor);
        }
      }

      const startIdx = Math.abs(r * 3 + c) % len;
      let chosen = shuffledPool[startIdx];
      for (let offset = 0; offset < len; offset++) {
        const candidate = shuffledPool[(startIdx + offset) % len];
        if (!forbidden.has(candidate)) {
          chosen = candidate;
          break;
        }
      }
      result[r * GRID_DIM + c] = chosen;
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
  const focusedSlotRef = useRef<number>(-1);
  const gyroRef = useGyroParallax(isActive || isEntering);

  // Persistent 9x9 slot sources per edition — never mutated during panning/zooming
  const [slotSources, setSlotSources] = useState<string[]>(() =>
    buildTileSources(edition.galleryImages)
  );
  const [selectedPlateIdx, setSelectedPlateIdx] = useState<number | null>(null);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    setSlotSources(buildTileSources(shuffleArray(edition.galleryImages)));
    setSelectedPlateIdx(null);
    setHasInteracted(false);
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
    startX: 0,
    startY: 0,
    dragDist: 0,
    lastTime: 0,
  });

  const resetView = useCallback(() => {
    const c = camRef.current;
    c.targetX = 0;
    c.targetY = 0;
    c.targetZoom = 1;
    c.vx = 0;
    c.vy = 0;
  }, []);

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
    c.cursorActive = false;
    c.touches.clear();
    c.pinching = false;
  }, [edition.slug, isActive]);

  useEffect(() => {
    if (!isActive) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        if (selectedPlateIdx !== null) {
          setSelectedPlateIdx(null);
        } else {
          onBackToCollection();
        }
      } else if (selectedPlateIdx !== null) {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          setSelectedPlateIdx((prev) =>
            prev === null ? 0 : (prev + 1) % edition.galleryImages.length
          );
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          setSelectedPlateIdx((prev) =>
            prev === null
              ? 0
              : (prev - 1 + edition.galleryImages.length) % edition.galleryImages.length
          );
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [edition.galleryImages.length, isActive, onBackToCollection, selectedPlateIdx]);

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

      const baseCellW = isMobile ? 210 : 296;
      const baseCellH = isMobile ? 294 : 412;
      const gap = (isMobile ? 28 : 42) * c.zoom;
      const cellW = baseCellW * c.zoom;
      const cellH = baseCellH * c.zoom;
      const strideW = cellW + gap;
      const strideH = cellH + gap;

      const arrangeRaw = projectViewRef.current?.style.getPropertyValue('--gallery-arrange');
      const arrange =
        arrangeRaw !== undefined && arrangeRaw !== ''
          ? Math.max(0, Math.min(1, parseFloat(arrangeRaw)))
          : isActive
          ? 1
          : 0;

      const { gx: gyroX, gy: gyroY } = gyroRef.current;

      const centerCol = Math.round(-c.x / strideW);
      const centerRow = Math.round(-c.y / strideH);

      let closestSlotIdx = -1;
      let closestDist2 = Infinity;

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

          const sx = gridCol * strideW + c.x + gyroX * 26 * arrange;
          const sy = gridRow * strideH + c.y + gyroY * 20 * arrange;

          const nx = sx / Math.max(320, vw * 0.55);
          const ny = sy / Math.max(320, vh * 0.55);
          const dist2 = nx * nx + ny * ny;
          const dist = Math.sqrt(dist2);

          if (dist2 < closestDist2) {
            closestDist2 = dist2;
            closestSlotIdx = slotIdx;
          }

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

          const offscreenX = Math.abs(sx) > vw * 0.82 + cellW;
          const offscreenY = Math.abs(sy) > vh * 0.82 + cellH;
          if ((offscreenX || offscreenY) && arrange >= 0.99) {
            if (cellEl.style.opacity !== '0') {
              cellEl.style.opacity = '0';
            }
            continue;
          }
          const focusOpacity = Math.max(0.72, 1 - clamp(dist * 0.34, 0, 0.28));
          cellEl.style.opacity = offscreenX || offscreenY ? '0' : focusOpacity.toFixed(3);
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

      if (closestSlotIdx !== focusedSlotRef.current) {
        if (focusedSlotRef.current !== -1) {
          cellRefs.current[focusedSlotRef.current]?.classList.remove('is-center-focus');
        }
        if (closestSlotIdx !== -1) {
          cellRefs.current[closestSlotIdx]?.classList.add('is-center-focus');
        }
        focusedSlotRef.current = closestSlotIdx;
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
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      if ((e.target as HTMLElement | null)?.closest('button, a')) return;

      const c = camRef.current;
      c.touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
      c.vx = 0;
      c.vy = 0;

      if (c.touches.size === 1) {
        c.pinching = false;
        c.lastX = e.clientX;
        c.lastY = e.clientY;
        c.startX = e.clientX;
        c.startY = e.clientY;
        c.dragDist = 0;
        c.lastTime = performance.now();
        setIsDragging(true);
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
      if (e.pointerType === 'mouse' && !c.touches.has(e.pointerId)) {
        const rect = vp.getBoundingClientRect();
        c.cursorNx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
        c.cursorNy = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
        c.cursorActive = true;
        return;
      }
      if (!c.touches.has(e.pointerId)) return;
      c.touches.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (c.touches.size === 2) {
        setHasInteracted(true);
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
        c.dragDist += Math.hypot(dx, dy);

        if (c.dragDist > 4) {
          setHasInteracted(true);
        }

        c.targetX += dx;
        c.targetY += dy;
        c.vx = c.vx * 0.6 + (dx / dt) * 0.4;
        c.vy = c.vy * 0.6 + (dy / dt) * 0.4;

        c.lastX = e.clientX;
        c.lastY = e.clientY;
        c.lastTime = now;
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      const c = camRef.current;
      if (!c.touches.has(e.pointerId)) return;
      const wasTap = !c.pinching && c.touches.size === 1 && c.dragDist < 8;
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
        setIsDragging(false);
        if (wasTap) {
          const cellEl = (e.target as HTMLElement | null)?.closest<HTMLElement>('.gallery-cell--fisheye');
          const imgSrc = cellEl?.dataset.src;
          if (imgSrc) {
            const idx = edition.galleryImages.indexOf(imgSrc);
            setSelectedPlateIdx(idx >= 0 ? idx : 0);
            setHasInteracted(true);
          }
        }
      }
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      setHasInteracted(true);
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

    const onPointerLeave = () => {
      camRef.current.cursorActive = false;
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
  }, [edition.galleryImages]);

  const selectedPlateSrc =
    selectedPlateIdx !== null ? edition.galleryImages[selectedPlateIdx] : null;
  const selectedPlateCaption =
    selectedPlateIdx !== null
      ? edition.details.galleryCaptions[
          selectedPlateIdx % edition.details.galleryCaptions.length
        ]
      : '';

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
      {/* Top-Left Suite Header & Controls */}
      <div className="gallery-top-bar">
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

        <div className="gallery-suite-badge pointer-events-none">
          <span className="gallery-suite-title">{edition.title}</span>
          <span className="gallery-suite-count">
            {edition.galleryImages.length} Illustrated Plates
          </span>
        </div>
      </div>

      <div
        ref={viewportRef}
        className={`gallery-viewport${isDragging ? ' is-dragging' : ''}`}
        onDoubleClick={(e) => {
          if (!(e.target as HTMLElement | null)?.closest('.gallery-cell--fisheye')) {
            resetView();
          }
        }}
      >
        {slotSources.map((src, i) => (
          <div
            key={i}
            ref={(el) => {
              cellRefs.current[i] = el;
            }}
            data-src={src}
            className="gallery-cell gallery-cell--fisheye"
          >
            <div className="gallery-frame">
              <img
                src={src}
                alt=""
                decoding="async"
                draggable={false}
                className={!PREGRADED_PLATES.has(src) ? 'plate-vibrancy-boost' : undefined}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Onboarding Hint */}
      <div className="gallery-bottom-bar">
        <p
          className={`gallery-hint-pill pointer-events-none${
            hasInteracted ? ' is-hidden' : ''
          }`}
        >
          Drag to explore · Pinch or scroll to zoom
        </p>
      </div>

      {/* Tap-to-Inspect Plate Lightbox */}
      {selectedPlateIdx !== null && selectedPlateSrc && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${edition.title} plate ${selectedPlateIdx + 1}`}
          onClick={() => setSelectedPlateIdx(null)}
        >
          <div
            className="gallery-lightbox-card"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="gallery-lightbox-close"
              aria-label="Close plate preview"
              onClick={() => setSelectedPlateIdx(null)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>

            <div className="gallery-lightbox-media">
              <img
                src={selectedPlateSrc}
                alt={selectedPlateCaption}
                className={
                  !PREGRADED_PLATES.has(selectedPlateSrc) ? 'plate-vibrancy-boost' : undefined
                }
              />
            </div>

            <div className="gallery-lightbox-footer">
              <div className="gallery-lightbox-meta">
                <span className="gallery-lightbox-index">
                  Plate {String(selectedPlateIdx + 1).padStart(2, '0')} /{' '}
                  {String(edition.galleryImages.length).padStart(2, '0')}
                </span>
                <p className="gallery-lightbox-caption">{selectedPlateCaption}</p>
              </div>

              <div className="gallery-lightbox-nav">
                <button
                  type="button"
                  aria-label="Previous plate"
                  onClick={() =>
                    setSelectedPlateIdx(
                      (selectedPlateIdx - 1 + edition.galleryImages.length) %
                        edition.galleryImages.length
                    )
                  }
                >
                  ←
                </button>
                <button
                  type="button"
                  aria-label="Next plate"
                  onClick={() =>
                    setSelectedPlateIdx(
                      (selectedPlateIdx + 1) % edition.galleryImages.length
                    )
                  }
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
