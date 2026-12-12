'use client';

interface HeaderProps {
  menuOpen: boolean;
  onToggleMenu: () => void;
  onLogoClick?: () => void;
}

export function Header({ menuOpen, onToggleMenu, onLogoClick }: HeaderProps) {
  return (
    <header className="portfolio-header work-index-header">
      <a
        href="#invites"
        className="brand-link"
        aria-label="MY INVITE STUDIO home"
        onClick={(e) => {
          if (onLogoClick) {
            e.preventDefault();
            onLogoClick();
          }
        }}
      >
        <div className="brand-mark brand-mark--horizontal">
          <svg
            className="brand-symbol"
            viewBox="0 0 88 48"
            fill="none"
            aria-hidden="true"
          >
            <path d="M4 44V4H44V44" stroke="currentColor" strokeWidth="2" />
            <path d="M44 14H64V44" stroke="currentColor" strokeWidth="2" />
            <path d="M64 29H84V44" stroke="currentColor" strokeWidth="2" />
          </svg>
          <div className="brand-wordmark">
            <span>MY INVITE</span>
            <span>STUDIO</span>
          </div>
        </div>
      </a>

      <button
        type="button"
        className={`collection-menu-trigger${menuOpen ? ' is-open' : ''}`}
        aria-haspopup="dialog"
        aria-expanded={menuOpen}
        onClick={onToggleMenu}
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
  );
}

