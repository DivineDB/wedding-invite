'use client';

import { useEffect, useRef, type CSSProperties } from 'react';
import type { InviteEdition } from '../data/invitesData';

interface JewelCaseProps {
  edition: InviteEdition;
  index: number;
  totalCount: number;
  isActive: boolean;
  isDragging: boolean;
  caseRef: (el: HTMLButtonElement | null) => void;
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

const FLAP_PATH =
  'M 0,0 L 300,0 L 300,14 C 300,32 284,42 268,46 C 278,74 256,96 222,100 C 194,118 170,126 150,134 C 130,126 106,118 78,100 C 44,96 22,74 32,46 C 16,42 0,32 0,14 Z';

const FLAP_EDGE_PATH =
  'M 0,14 C 0,32 16,42 32,46 C 22,74 44,96 78,100 C 106,118 130,126 150,134 C 170,126 194,118 222,100 C 256,96 278,74 268,46 C 284,42 300,32 300,14';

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
    '--edition-ink': edition.paperTextColor ?? '#1f211d',
    '--edition-muted': edition.paperMutedColor ?? '#494949',
    '--edition-accent': edition.accentColor,
    '--disc': edition.discColor,
    '--disc-ink': edition.discInkColor,
  } as CSSProperties;

  const [sheetImg1, sheetImg2, sheetImg3] = edition.emergingSheets;
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (isActive) {
      video.play().catch(() => {});
    } else {
      video.pause();
      if (video.readyState >= 1) {
        video.currentTime = 0;
      }
    }
  }, [isActive]);

  return (
    <button
      ref={caseRef}
      type="button"
      data-index={index}
      data-dark-paper={edition.isDarkPaper ? 'true' : undefined}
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
                <span>DARBAR INVITES</span>
                <span>EDITION {edition.indexLabel}</span>
              </div>
              <div className="barcode" />
            </div>
          </div>
          <div className="envelope-flap-shadow">
            <svg viewBox="0 0 300 142" preserveAspectRatio="none" aria-hidden="true">
              <path d={FLAP_PATH} fill="rgba(16, 18, 16, 0.22)" />
            </svg>
          </div>
          <div className="glass" />
        </div>

        {/* Top Scalloped Indian Wedding Envelope Flap (physically connected 2-sided 3D model) */}
        <div className="envelope-flap" aria-hidden="true">
          <div className="envelope-flap-outer">
            <svg
              className="envelope-flap-svg"
              viewBox="0 0 300 136"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id={`foil-edge-${edition.slug}`} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#a87a24" />
                  <stop offset="26%" stopColor="#f5df94" />
                  <stop offset="50%" stopColor="#c69332" />
                  <stop offset="76%" stopColor="#fff2c2" />
                  <stop offset="100%" stopColor="#996b1a" />
                </linearGradient>
                <linearGradient id={`flap-sheen-${edition.slug}`} x1="15%" y1="0%" x2="85%" y2="100%">
                  <stop offset="0%" stopColor="rgba(255,255,255,0.22)" />
                  <stop offset="45%" stopColor="rgba(255,255,255,0.03)" />
                  <stop offset="100%" stopColor="rgba(20,22,18,0.08)" />
                </linearGradient>
              </defs>
              <path d={FLAP_PATH} fill="var(--edition-paper, #f4f2eb)" />
              <path d={FLAP_PATH} fill={`url(#flap-sheen-${edition.slug})`} />
              <path
                d={FLAP_EDGE_PATH}
                fill="none"
                stroke={`url(#foil-edge-${edition.slug})`}
                strokeWidth="3.2"
                strokeLinejoin="round"
              />
            </svg>
            <span className="envelope-seal" />
          </div>
          <div className="envelope-flap-inner">
            <svg
              className="envelope-flap-svg"
              viewBox="0 0 300 136"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id={`flap-liner-${edition.slug}`} x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#ded6c4" />
                  <stop offset="28%" stopColor="#efe9da" />
                  <stop offset="100%" stopColor="#f7f3e8" />
                </linearGradient>
              </defs>
              <path d={FLAP_PATH} fill={`url(#flap-liner-${edition.slug})`} />
              <path
                d={FLAP_EDGE_PATH}
                fill="none"
                stroke="rgba(198, 147, 50, 0.72)"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        {/* Emerging Invitation Image Cards (strictly behind front cover art) */}
        <div className="envelope-pocket" aria-hidden="true">
          <div className="invite-sheet invite-sheet--left">
            <img
              src={sheetImg3}
              alt=""
              draggable={false}
              className={!PREGRADED_PLATES.has(sheetImg3) ? 'plate-vibrancy-boost' : undefined}
            />
          </div>
          <div className="invite-sheet invite-sheet--right">
            <img
              src={sheetImg2}
              alt=""
              draggable={false}
              className={!PREGRADED_PLATES.has(sheetImg2) ? 'plate-vibrancy-boost' : undefined}
            />
          </div>
          <div className="invite-sheet invite-sheet--center">
            <img
              src={sheetImg1}
              alt=""
              draggable={false}
              className={!PREGRADED_PLATES.has(sheetImg1) ? 'plate-vibrancy-boost' : undefined}
            />
          </div>
        </div>

        {/* Front Envelope Face */}
        <div className="case-lid">
          <div className="case-face case-front">
            <div className="printed printed--split">
              {edition.stickerLabel && (
                <span className="demo-sticker" aria-label={`${edition.stickerLabel} edition`}>
                  <svg
                    className="demo-sticker-star"
                    viewBox="0 0 64 64"
                    fill="none"
                    aria-hidden="true"
                  >
                    <polygon
                      points="62,32 56,36.8 59.7,43.5 52.4,45.6 53.2,53.2 45.6,52.4 43.5,59.7 36.8,56 32,62 27.2,56 20.5,59.7 18.4,52.4 10.8,53.2 11.6,45.6 4.3,43.5 8,36.8 2,32 8,27.2 4.3,20.5 11.6,18.4 10.8,10.8 18.4,11.6 20.5,4.3 27.2,8 32,2 36.8,8 43.5,4.3 45.6,11.6 53.2,10.8 52.4,18.4 59.7,20.5 56,27.2"
                      fill="#5C3A21"
                      stroke="#D4A848"
                      strokeWidth="1.4"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="demo-sticker-text">{edition.stickerLabel}</span>
                </span>
              )}
              <div className="cover-artwork">
                {edition.coverVideo ? (
                  <video
                    ref={videoRef}
                    src={edition.coverVideo}
                    poster={edition.coverImage}
                    loop
                    muted
                    playsInline
                    preload={isActive ? 'auto' : 'metadata'}
                    aria-hidden="true"
                    className="cover-image"
                  />
                ) : (
                  <img
                    src={edition.coverImage}
                    alt=""
                    className="cover-image"
                    loading={index < 4 ? 'eager' : 'lazy'}
                    draggable={false}
                  />
                )}
              </div>

              <div className="cover-copy">
                <div className="cover-row">
                  <h2 className="cover-title">{edition.title}</h2>
                </div>
                <span className="cover-category">
                  {edition.category}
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
