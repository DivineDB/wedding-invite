import Link from "next/link";
import { HomeHeader } from "@/components/HomeHeader";

export default function HomePage() {
  return (
    <main className="minimal-home-page">
      {/* Subtle handmade cotton-paper grain across the #F7F3EB canvas */}
      <div className="atelier-paper-grain" aria-hidden="true" />

      <HomeHeader />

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
          <div className="minimal-home-actions flex gap-3">
            <Link href="/work" className="home-cta-primary">
              <span>Explore Collection</span>
              <span aria-hidden="true">→</span>
            </Link>
            <Link href="/also-work" className="home-cta-secondary">
              Live Demo
            </Link>
          </div>
        </section>

        <div className="home-bg-alcove w-[88%] max-w-[360px] mx-auto -mt-2 md:w-full md:max-w-none md:mt-0" aria-hidden="true">
          <img
            src="/art/home-alcove.jpg"
            alt=""
            className="home-bg-alcove-img mix-blend-multiply [mask-image:radial-gradient(ellipse_at_center,black_55%,transparent_88%)]"
            draggable={false}
          />
        </div>
      </div>
    </main>
  );
}
