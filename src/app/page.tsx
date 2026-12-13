import Link from "next/link";

export default function HomePage() {
  return (
    <main className="minimal-home-page">
      <header className="portfolio-header work-index-header">
        <Link href="/" className="brand-link" aria-label="MY INVITE STUDIO home">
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
        </Link>

        <nav className="minimal-home-nav" aria-label="Primary">
          <Link href="/work" className="minimal-nav-btn">
            WORK
          </Link>
          <Link href="/also-work" className="minimal-nav-btn">
            LIVE INVITE
          </Link>
          <a
            href="mailto:studio@myinvitestudio.com?subject=Custom%20Wedding%20Invitation%20Commission"
            className="minimal-nav-btn"
          >
            INQUIRE
          </a>
        </nav>
      </header>

      <section className="minimal-home-hero">
        <p className="minimal-home-kicker">
          BESPOKE DIGITAL EDITIONS · DESTINATION &amp; HERITAGE WEDDINGS
        </p>
        <h1 className="minimal-home-title">
          Luxury wedding invites,
          <br />
          custom made.
        </h1>
        <p className="minimal-home-sub">
          Hand-illustrated multi-page suites with guest-name personalization,
          WhatsApp-ready link previews, and live RSVP collection.
        </p>
        <div className="minimal-home-actions">
          <Link href="/work" className="minimal-cta-btn">
            Explore Work →
          </Link>
          <Link href="/also-work" className="minimal-cta-btn minimal-cta-btn--ghost">
            Live Invite →
          </Link>
          <a
            href="mailto:studio@myinvitestudio.com?subject=Custom%20Wedding%20Invitation%20Commission"
            className="minimal-cta-btn minimal-cta-btn--ghost"
          >
            Inquire
          </a>
        </div>
      </section>
    </main>
  );
}
