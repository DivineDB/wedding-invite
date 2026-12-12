'use client';

import type { CSSProperties } from 'react';
import type { InviteEdition } from '../data/invitesData';
import { SvgMotionArt } from './SvgMotionArt';

interface JewelCaseProps {
  edition: InviteEdition;
  index: number;
  totalCount: number;
  isActive: boolean;
  isDragging: boolean;
  caseRef: (el: HTMLButtonElement | null) => void;
}

export function JewelCase({
  edition,
  index,
  totalCount,
  isActive,
  isDragging,
  caseRef,
}: JewelCaseProps) {
  const style = {
    '--ink': edition.inkColor,
    '--edition-paper': edition.paperColor,
    '--edition-accent': edition.accentColor,
    '--disc': edition.discColor,
    '--disc-ink': edition.discInkColor,
  } as CSSProperties;

  const sheetImg1 = '/pages/gallery-01.jpg';
  const sheetImg2 = '/pages/gallery-03.jpg';
  const sheetImg3 = '/pages/gallery-04.jpg';

  return (
    <button
      ref={caseRef}
      type="button"
      data-index={index}
      className={`album${isActive ? ' active' : ''}${isDragging ? ' dragging' : ''}`}
      style={style}
      aria-label={`${edition.title} — ${edition.category} (${edition.year})`}
      aria-current={isActive ? 'true' : undefined}
    >
      <span className="album-hit" aria-hidden="true" />
      <span className="case-shadow" aria-hidden="true" />

      <div className="album-body">
        {/* 3D Thick Envelope Sides */}
        <div className="case-edge" aria-hidden="true">
          <span>
            {edition.title.toUpperCase()} — {edition.year}
          </span>
        </div>
        <div className="case-top" aria-hidden="true" />
        <div className="case-bottom" aria-hidden="true" />
        <div className="case-mouth" aria-hidden="true" />

        {/* Back Cover of Envelope */}
        <div className="case-face case-back" aria-hidden="true">
          <div className="printed back-print">
            <div className="back-top">
              <span>{edition.title}</span>
              <span>{edition.year}</span>
            </div>

            <p className="back-desc">{edition.tagline}</p>

            <ol className="tracklist">
              {edition.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>

            <div className="back-bottom">
              <div className="imprint">
                <span>MY INVITE STUDIO</span>
                <span>EDITION {edition.indexLabel}</span>
              </div>
              <div className="barcode" />
            </div>
          </div>
          <div className="glass" />
        </div>

        {/* Top Envelope Flap (hinged at top edge behind front cover) */}
        <div className="envelope-flap" aria-hidden="true">
          <div className="envelope-flap-inner">
            <span className="envelope-seal" />
          </div>
        </div>

        {/* Emerging Invitation Image Cards (strictly behind front cover art) */}
        <div className="envelope-pocket" aria-hidden="true">
          <div className="invite-sheet invite-sheet--left">
            <img src={sheetImg3} alt="" draggable={false} />
          </div>
          <div className="invite-sheet invite-sheet--right">
            <img src={sheetImg2} alt="" draggable={false} />
          </div>
          <div className="invite-sheet invite-sheet--center">
            <img src={sheetImg1} alt="" draggable={false} />
          </div>
        </div>

        {/* Front Envelope Face */}
        <div className="case-lid">
          <div className="case-face case-front">
            <div className="printed printed--split">
              <div className="cover-artwork">
                <img
                  src={edition.coverImage}
                  alt=""
                  className="cover-image"
                  loading={index < 4 ? 'eager' : 'lazy'}
                  draggable={false}
                />
                <SvgMotionArt
                  theme={edition.svgTheme}
                  active={isActive}
                  accentColor={edition.accentColor}
                />
              </div>

              <div className="cover-copy">
                <div className="cover-row">
                  <h2 className="cover-title">{edition.title}</h2>
                  <span className="cover-index">
                    {edition.indexLabel}/{String(totalCount).padStart(2, '0')}
                  </span>
                </div>
                <span className="cover-category">
                  {edition.category} · {edition.year}
                </span>
              </div>
            </div>
            <div className="glass" />
          </div>
        </div>
      </div>
    </button>
  );
}
