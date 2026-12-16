'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { INVITES_DATA } from '../data/invitesData';
import { useCarouselPhysics } from '../hooks/useCarouselPhysics';
import { Header } from './Header';
import { JewelCase } from './JewelCase';
import { MenuDialog } from './MenuDialog';
import { EditionReader } from './EditionReader';

export function ShowcaseClient() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const caseRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const nudgeRef = useRef<HTMLAnchorElement | null>(null);
  const projectViewRef = useRef<HTMLElement | null>(null);
  const portalWashRef = useRef<HTMLDivElement | null>(null);

  const [menuOpen, setMenuOpen] = useState(false);

  const {
    activeIndex,
    mode,
    isTouchDevice,
    isDraggingCenter,
    stepIndex,
    openCenteredEdition,
    closeEdition,
    selectEditionImmediate,
  } = useCarouselPhysics({
    count: INVITES_DATA.length,
    stageRef,
    caseRefs,
    nudgeRef,
    projectViewRef,
    portalWashRef,
  });

  const isNudgeActive = activeIndex >= INVITES_DATA.length;
  const activeEdition = INVITES_DATA[Math.min(activeIndex, INVITES_DATA.length - 1)];
  const categoryWords = (isNudgeActive ? 'Interactive Suite' : activeEdition.category).split(' ');
  const titleWords = (isNudgeActive ? 'Live Experience' : activeEdition.title).split(' ');

  const handleNextEditionInReader = () => {
    const nextIdx = (activeIndex + 1) % INVITES_DATA.length;
    selectEditionImmediate(nextIdx);
  };

  return (
    <main className="work-index-page edition-work" data-mode={mode}>
      {/* Cotton-rag paper texture & antique-gold hairline viewport frame */}
      <div className="atelier-paper-grain" aria-hidden="true" />
      <div className="atelier-gold-frame" aria-hidden="true">
        <span className="atelier-corner atelier-corner--tl" />
        <span className="atelier-corner atelier-corner--tr" />
        <span className="atelier-corner atelier-corner--bl" />
        <span className="atelier-corner atelier-corner--br" />
      </div>

      {/* Band 1: Top Header */}
      <Header
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((prev) => !prev)}
      />

      {/* Band 2: Project / Invite Info Bar */}
      <section className="project-info" aria-live="polite">
        <div className="project-info-left">
          <AnimatePresence mode="wait" initial={true}>
            <motion.div
              key={isNudgeActive ? 'live-experience' : activeEdition.slug}
              initial="hidden"
              animate="visible"
              exit="exit"
              variants={{
                hidden: {},
                visible: {
                  transition: { staggerChildren: 0.026 },
                },
                exit: {
                  transition: { staggerChildren: 0.012, staggerDirection: -1 },
                },
              }}
            >
              <p id="category">
                {categoryWords.map((word, idx) => (
                  <motion.span
                    key={`${activeEdition.slug}-cat-${idx}`}
                    className="title-word"
                    variants={{
                      hidden: { opacity: 0, y: 6, filter: 'blur(5px)' },
                      visible: {
                        opacity: 1,
                        y: 0,
                        filter: 'blur(0px)',
                        transition: {
                          type: 'spring',
                          stiffness: 380,
                          damping: 30,
                          mass: 0.52,
                        },
                      },
                      exit: {
                        opacity: 0,
                        y: -4,
                        filter: 'blur(4px)',
                        transition: { duration: 0.1, ease: [0.4, 0, 1, 1] },
                      },
                    }}
                  >
                    {word}
                  </motion.span>
                ))}
              </p>
              <h1 id="title">
                {titleWords.map((word, idx) => (
                  <motion.span
                    key={`${activeEdition.slug}-title-${idx}`}
                    className={`title-word${word === '&' ? ' title-ampersand' : ''}`}
                    variants={{
                      hidden: { opacity: 0, y: 10, filter: 'blur(7px)', scale: 0.965 },
                      visible: {
                        opacity: 1,
                        y: 0,
                        filter: 'blur(0px)',
                        scale: 1,
                        transition: {
                          type: 'spring',
                          stiffness: 340,
                          damping: 28,
                          mass: 0.56,
                        },
                      },
                      exit: {
                        opacity: 0,
                        y: -6,
                        filter: 'blur(5px)',
                        transition: { duration: 0.11, ease: [0.4, 0, 1, 1] },
                      },
                    }}
                  >
                    {word}
                  </motion.span>
                ))}
              </h1>
            </motion.div>
          </AnimatePresence>
        </div>
        <span className="project-counter">
          {isNudgeActive
            ? 'LIVE'
            : `${String(activeIndex + 1).padStart(2, '0')} / ${String(INVITES_DATA.length).padStart(2, '0')}`}
        </span>
      </section>

      {/* Band 3: Center 3D Stage */}
      <div
        ref={stageRef}
        id="stage"
        aria-label="Digital invitation editions 3D carousel"
      >
        <div id="albums">
          {INVITES_DATA.map((edition, index) => (
            <JewelCase
              key={edition.slug}
              edition={edition}
              index={index}
              totalCount={INVITES_DATA.length}
              isActive={index === activeIndex}
              isDragging={index === activeIndex && isDraggingCenter}
              caseRef={(el) => {
                caseRefs.current[index] = el;
              }}
            />
          ))}
          <Link
            ref={nudgeRef}
            href="/also-work"
            className="showcase-live-nudge"
            aria-label="Check out how it looks — open live interactive invite"
            onPointerDown={(e) => e.stopPropagation()}
            onPointerUp={(e) => e.stopPropagation()}
          >
            <span className="case-shadow" aria-hidden="true" />
            <div className="showcase-live-nudge-body">
              <span className="showcase-live-nudge-corner showcase-live-nudge-corner--tl" aria-hidden="true" />
              <span className="showcase-live-nudge-corner showcase-live-nudge-corner--tr" aria-hidden="true" />
              <span className="showcase-live-nudge-corner showcase-live-nudge-corner--bl" aria-hidden="true" />
              <span className="showcase-live-nudge-corner showcase-live-nudge-corner--br" aria-hidden="true" />
              <span className="showcase-live-nudge-kicker">✦ LIVE EXPERIENCE</span>
              <span className="showcase-live-nudge-title">Check out how it looks</span>
              <span className="showcase-live-nudge-cta">
                <span>Open Live Invite</span>
                <span aria-hidden="true">→</span>
              </span>
            </div>
          </Link>
        </div>
      </div>

      {/* Band 4: Bottom Footline */}
      <footer className="footline">
        <button
          type="button"
          className="footline-nav-btn"
          aria-label="Previous invite edition"
          disabled={activeIndex === 0}
          onClick={() => stepIndex(-1)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="m14 6-6 6 6 6" />
          </svg>
        </button>

        <div className="footline-instructions">
          <p>Tap to open · Drag to explore</p>
        </div>

        <button
          type="button"
          className="footline-nav-btn"
          aria-label="Next invite edition"
          disabled={activeIndex >= INVITES_DATA.length}
          onClick={() => stepIndex(1)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="m10 6 6 6-6 6" />
          </svg>
        </button>
      </footer>

      {/* Full-Screen Menu Dialog */}
      <MenuDialog
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onNavigateCollection={() => {
          if (mode === 'reading') closeEdition();
        }}
      />

      {/* Edition Reader (Portal Reveal) */}
      <EditionReader
        edition={activeEdition}
        totalCount={INVITES_DATA.length}
        isActive={mode === 'reading'}
        isEntering={mode === 'entering'}
        projectViewRef={projectViewRef}
        portalWashRef={portalWashRef}
        onBackToCollection={closeEdition}
        onNextEdition={handleNextEditionInReader}
        onOpenMenu={() => setMenuOpen(true)}
      />

      {/* Hidden accessible trigger for screen-reader users to open centered invite */}
      <button
        type="button"
        className="sr-only"
        onClick={openCenteredEdition}
      >
        Open {activeEdition.title} invitation
      </button>
    </main>
  );
}

