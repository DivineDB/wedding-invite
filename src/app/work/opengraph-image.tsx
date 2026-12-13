import { ImageResponse } from "next/og";

export const alt = "MY INVITE STUDIO — Bespoke Invitation Editions (/work)";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function WorkOpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#ffffff",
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
            paddingBottom: "24px",
          }}
        >
          <span
            style={{
              fontFamily: "monospace",
              fontSize: "16px",
              letterSpacing: "3px",
            }}
          >
            MY INVITE STUDIO — WORK ARCHIVE
          </span>
          <span
            style={{
              fontFamily: "monospace",
              fontSize: "16px",
              letterSpacing: "2px",
              color: "#494949",
            }}
          >
            01 — 04 FLAGSHIP SUITES
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <span
            style={{
              fontFamily: "monospace",
              fontSize: "15px",
              letterSpacing: "2px",
              color: "#494949",
            }}
          >
            3D ENVELOPE EDITIONS · INFINITE GALLERY
          </span>
          <div
            style={{
              fontSize: "78px",
              lineHeight: 0.98,
              letterSpacing: "-2.5px",
            }}
          >
            Curated digital wedding suites.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "24px",
            fontFamily: "monospace",
            fontSize: "15px",
            letterSpacing: "1.5px",
            color: "#494949",
          }}
        >
          <span>01 HARSHEEL &amp; SIMRAN</span>
          <span>02 ABBHI &amp; TARUNIKA</span>
          <span>03 JAIPUR PALACE</span>
          <span>04 HAVELI COURTYARD</span>
        </div>
      </div>
    ),
    { ...size }
  );
}

