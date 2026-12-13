import Link from "next/link";

export default function HomePage() {
  return (
    <main className="minimal-home-page">
      {/* Subtle handmade cotton-paper grain across the #F7F3EB canvas */}
      <div className="atelier-paper-grain" aria-hidden="true" />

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

        <nav className="minimal-home-nav" aria-label="Primary">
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
      </header>

      <div className="minimal-home-split">
        <section className="minimal-home-hero">
          <p className="minimal-home-kicker">
            BESPOKE DIGITAL INVITATIONS · HERITAGE &amp; DESTINATION WEDDINGS
          </p>
          <h1 className="minimal-home-title">
            <span className="home-title-line home-title-line--1">
              Luxury wedding invites,
            </span>
            <span className="home-title-line home-title-line--2">
              custom made.
            </span>
          </h1>
          <p className="minimal-home-sub">
            Hand-painted digital suites tailored to every guest—complete with
            bespoke illustrations, WhatsApp previews, and seamless RSVP.
          </p>
          <div className="minimal-home-actions">
            <Link href="/work" className="home-cta-primary">
              <span>Explore Collection</span>
              <span aria-hidden="true">→</span>
            </Link>
            <Link href="/also-work" className="home-cta-secondary">
              View Live Invite
            </Link>
          </div>
        </section>

        <div className="home-bg-alcove" aria-hidden="true">
          <img
            src="/art/home-alcove.jpg"
            alt=""
            className="home-bg-alcove-img"
            draggable={false}
          />
        </div>
      </div>
    </main>
  );
}
