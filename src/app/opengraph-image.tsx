import { ImageResponse } from "next/og";

export const alt = "MY INVITE STUDIO — Luxury Wedding Invites, Custom Made";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function HomeOpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#f4f2eb",
          color: "#090909",
          padding: "64px 72px",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid rgba(37, 39, 34, 0.25)",
            paddingBottom: "28px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <svg width="64" height="35" viewBox="0 0 88 48" fill="none">
              <path d="M4 44V4H44V44" stroke="#090909" strokeWidth="2.5" />
              <path d="M44 14H64V44" stroke="#090909" strokeWidth="2.5" />
              <path d="M64 29H84V44" stroke="#090909" strokeWidth="2.5" />
            </svg>
            <span
              style={{
                fontFamily: "monospace",
                fontSize: "16px",
                letterSpacing: "3px",
              }}
            >
              MY INVITE STUDIO
            </span>
          </div>
          <span
            style={{
              fontFamily: "monospace",
              fontSize: "15px",
              letterSpacing: "2px",
              color: "#494949",
            }}
          >
            BESPOKE DIGITAL EDITIONS · 2026
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "84px",
              lineHeight: 0.98,
              letterSpacing: "-2.5px",
            }}
          >
            Luxury wedding invites, custom made.
          </div>
          <div
            style={{
              fontFamily: "monospace",
              fontSize: "18px",
              letterSpacing: "1.5px",
              color: "#494949",
            }}
          >
            ILLUSTRATED STORIES · GUEST PERSONALIZATION · LIVE RSVP
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(37, 39, 34, 0.25)",
            paddingTop: "22px",
            fontFamily: "monospace",
            fontSize: "14px",
            letterSpacing: "2px",
            color: "#494949",
          }}
        >
          <span>/WORK · /LIVE-INVITE</span>
          <span>PARIS · MUMBAI · NEW YORK</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
