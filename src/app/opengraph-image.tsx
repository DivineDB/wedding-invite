import { ImageResponse } from "next/og";
import { weddingConfig } from "@/config/wedding";

export const alt = `${weddingConfig.couple.groomFirst} & ${weddingConfig.couple.brideFirst} — Wedding Invitation`;

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#D8C7A8",
          padding: "32px",
          fontFamily: "Georgia, serif",
        }}
      >
        {/* Outer Cotton-Paper Stationery Card */}
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#F7F2E7",
            border: "2px solid #D8C7A8",
            padding: "16px",
          }}
        >
          {/* Inner Terracotta & Cobalt Hairline Frame */}
          <div
            style={{
              width: "100%",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              border: "1.5px solid #7A281D",
              padding: "28px 48px",
              textAlign: "center",
            }}
          >
            {/* Terracotta Wax Seal Monogram */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "88px",
                height: "88px",
                borderRadius: "9999px",
                backgroundColor: "#7A281D",
                border: "2px solid #C6922C",
                color: "#F7F2E7",
                fontSize: "28px",
                fontWeight: 600,
                letterSpacing: "2px",
                marginBottom: "18px",
              }}
            >
              {weddingConfig.couple.monogram}
            </div>

            {/* Cobalt Indigo Micro-Label */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "16px",
                marginBottom: "12px",
              }}
            >
              <div
                style={{
                  width: "40px",
                  height: "1.5px",
                  backgroundColor: "#1E3A8A",
                }}
              />
              <div
                style={{
                  display: "flex",
                  fontSize: "15px",
                  letterSpacing: "5px",
                  color: "#1E3A8A",
                  fontFamily: "sans-serif",
                  fontWeight: 700,
                }}
              >
                SHUBH VIVAH · ROYAL INVITATION
              </div>
              <div
                style={{
                  width: "40px",
                  height: "1.5px",
                  backgroundColor: "#1E3A8A",
                }}
              />
            </div>

            {/* Terracotta Couple Names */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "20px",
                fontSize: "84px",
                fontWeight: 500,
                color: "#7A281D",
                lineHeight: 1.05,
                marginBottom: "18px",
              }}
            >
              <span>{weddingConfig.couple.brideFirst}</span>
              <span style={{ color: "#C6922C", fontStyle: "italic" }}>&amp;</span>
              <span>{weddingConfig.couple.groomFirst}</span>
            </div>

            {/* Divider */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "12px",
                marginBottom: "18px",
              }}
            >
              <div
                style={{
                  width: "70px",
                  height: "1.5px",
                  backgroundColor: "#DFD3BE",
                }}
              />
              <div
                style={{
                  width: "7px",
                  height: "7px",
                  borderRadius: "9999px",
                  backgroundColor: "#8A3B2B",
                }}
              />
              <div
                style={{
                  width: "70px",
                  height: "1.5px",
                  backgroundColor: "#DFD3BE",
                }}
              />
            </div>

            {/* Dates & Venues */}
            <div
              style={{
                display: "flex",
                fontSize: "22px",
                color: "#1C1917",
                letterSpacing: "2px",
                fontFamily: "sans-serif",
                fontWeight: 600,
                marginBottom: "8px",
              }}
            >
              FEBRUARY 19 – 21, 2027 · SHAHDOL &amp; SATARA
            </div>
            <div
              style={{
                display: "flex",
                fontSize: "19px",
                color: "#1E3A8A",
                fontStyle: "italic",
                marginBottom: "10px",
              }}
            >
              {weddingConfig.locationsDisplay}
            </div>
            <div
              style={{
                display: "flex",
                fontSize: "15px",
                color: "#7A281D",
                fontFamily: "sans-serif",
                fontWeight: 700,
                letterSpacing: "3px",
              }}
            >
              {weddingConfig.couple.hashtag}
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
