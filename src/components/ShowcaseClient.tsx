'use client';

import { useRef, useState } from 'react';
import { INVITES_DATA } from '../data/invitesData';
import { useCarouselPhysics } from '../hooks/useCarouselPhysics';
import { useScrambleText } from '../hooks/useScrambleText';
import { Header } from './Header';
import { JewelCase } from './JewelCase';
import { MenuDialog } from './MenuDialog';
import { EditionReader } from './EditionReader';

export function ShowcaseClient() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const caseRefs = useRef<(HTMLButtonElement | null)[]>([]);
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
    projectViewRef,
    portalWashRef,
  });

  const activeEdition = INVITES_DATA[activeIndex];
  const scrambledCategory = useScrambleText(
    `${activeEdition.category.toUpperCase()} / ${activeEdition.year}`
  );
  const scrambledTitle = useScrambleText(activeEdition.title);

  const handleNextEditionInReader = () => {
    const nextIdx = (activeIndex + 1) % INVITES_DATA.length;
    selectEditionImmediate(nextIdx);
  };

  return (
    <main className="work-index-page edition-work" data-mode={mode}>
      {/* Band 1: Top Header */}
      <Header
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((prev) => !prev)}
        onLogoClick={() => {
          if (mode === 'reading') {
            closeEdition();
          } else {
            selectEditionImmediate(0);
          }
        }}
      />

      {/* Band 2: Project / Invite Info Bar */}
      <section className="project-info" aria-live="polite">
        <div className="project-info-left">
          <p id="category">{scrambledCategory}</p>
          <h1 id="title">{scrambledTitle}</h1>
        </div>
        <span className="project-counter">
          {String(activeIndex + 1).padStart(2, '0')} /{' '}
          {String(INVITES_DATA.length).padStart(2, '0')}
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
          {isTouchDevice ? (
            <>
              <p>Swipe to browse · Tap to open</p>
              <p>Drag the case to turn it</p>
            </>
          ) : (
            <>
              <p>Click to select · Click the centred invite to open</p>
              <p>Drag the case to turn it</p>
            </>
          )}
        </div>

        <button
          type="button"
          className="footline-nav-btn"
          aria-label="Next invite edition"
          disabled={activeIndex === INVITES_DATA.length - 1}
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

