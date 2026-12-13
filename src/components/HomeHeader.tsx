'use client';

import { useState } from 'react';
import Link from 'next/link';
import { MenuDialog } from './MenuDialog';

export function HomeHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="minimal-home-header">
        <Link href="/" className="brand-link" aria-label="Darbar Invites home">
          <div className="brand-mark brand-mark--horizontal">
            <svg
              className="brand-symbol brand-symbol--monogram"
              viewBox="0 0 44 44"
              fill="none"
              aria-hidden="true"
            >
              <rect
                x="3"
                y="3"
                width="38"
                height="38"
                rx="2"
                stroke="currentColor"
                strokeWidth="0.9"
                opacity="0.35"
              />
              <path
                d="M13 11V33M13 11H22.5C28.8 11 32.5 15.2 32.5 22C32.5 28.8 28.8 33 22.5 33H13"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M16.5 14.5V29.5M16.5 14.5H22C26.2 14.5 28.8 17.5 28.8 22C28.8 26.5 26.2 29.5 22 29.5H16.5"
                stroke="currentColor"
                strokeWidth="0.85"
                opacity="0.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M10.5 11H15.5M10.5 33H15.5"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>
            <div className="brand-wordmark">
              <span className="brand-wordmark-title">Darbar Invites</span>
              <span className="brand-wordmark-sub">Wedding Collection</span>
            </div>
          </div>
        </Link>

        {/* Desktop inline navigation (>= 768px) */}
        <nav className="minimal-home-nav hidden md:flex" aria-label="Primary">
          <Link href="/work" className="minimal-nav-btn">
            WORK
          </Link>
          <Link href="/also-work" className="minimal-nav-btn">
            LIVE INVITE
          </Link>
          <a
            href="mailto:studio@darbarinvites.com?subject=Custom%20Wedding%20Invitation%20Commission"
            className="minimal-nav-btn"
          >
            INQUIRE
          </a>
        </nav>

        {/* Mobile MENU + trigger (< 768px) matching Showcase header */}
        <button
          type="button"
          className={`collection-menu-trigger flex md:hidden${menuOpen ? ' is-open' : ''}`}
          aria-haspopup="dialog"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className="menu-label-track" aria-hidden="true">
            <span className="menu-label-inner">
              <span>MENU</span>
              <span>CLOSE</span>
            </span>
          </span>
          <span className="sr-only">{menuOpen ? 'Close menu' : 'Open menu'}</span>
          <span className="menu-plus-icon" aria-hidden="true">
            <span />
            <span />
          </span>
        </button>
      </header>

      <MenuDialog
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onNavigateCollection={() => setMenuOpen(false)}
      />
    </>
  );
}

