import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#f4f2eb",
          color: "#090909",
        }}
      >
        <svg width="24" height="14" viewBox="0 0 88 48" fill="none">
          <path d="M4 44V4H44V44" stroke="#090909" strokeWidth="5" />
          <path d="M44 14H64V44" stroke="#090909" strokeWidth="5" />
          <path d="M64 29H84V44" stroke="#090909" strokeWidth="5" />
        </svg>
      </div>
    ),
    { ...size }
  );
}

