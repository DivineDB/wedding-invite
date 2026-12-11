import { useId } from "react";

type CornerPosition = "tl" | "tr" | "bl" | "br";

const CORNER_ROTATION: Record<CornerPosition, string> = {
  tl: "rotate-0",
  tr: "rotate-90",
  br: "rotate-180",
  bl: "-rotate-90",
};

/**
 * Kolam dot-grid corner flourish in Sindoor Maroon & Antique Gold.
 */
export function KolamCorner({
  position = "tl",
  className = "",
}: {
  position?: CornerPosition;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={`h-8 w-8 ${CORNER_ROTATION[position]} ${className}`}
    >
      {/* Pulli (Kolam grid dots) */}
      <circle cx="8" cy="8" r="1.4" fill="#6E1E1E" fillOpacity="0.65" />
      <circle cx="18" cy="8" r="1.2" fill="#6E1E1E" fillOpacity="0.55" />
      <circle cx="28" cy="8" r="1.1" fill="#C6922C" fillOpacity="0.8" />
      <circle cx="8" cy="18" r="1.2" fill="#6E1E1E" fillOpacity="0.55" />
      <circle cx="18" cy="18" r="1.2" fill="#C6922C" fillOpacity="0.75" />
      <circle cx="8" cy="28" r="1.1" fill="#C6922C" fillOpacity="0.8" />

      {/* Continuous kolam loop */}
      <path
        d="M4 34 C4 25, 12 24, 12 18 C12 12, 6 12, 6 8 C6 4, 12 4, 15 8 C18 12, 18 12, 22 12 C28 12, 28 6, 34 6"
        stroke="#6E1E1E"
        strokeWidth="1.1"
        strokeOpacity="0.55"
        strokeLinecap="round"
      />
      <path
        d="M4 18 C8 18, 12 14, 18 14 C22 14, 24 10, 24 4"
        stroke="#C6922C"
        strokeWidth="0.9"
        strokeOpacity="0.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Repeating diamond-and-circle block-print horizontal border band.
 */
export function BlockPrintBand({
  className = "",
  variant = "maroon",
}: {
  className?: string;
  variant?: "maroon" | "gold";
}) {
  const patternId = useId();
  const strokeMain = variant === "maroon" ? "#6E1E1E" : "#C6922C";
  const accentFill = variant === "maroon" ? "#C6922C" : "#6E1E1E";

  return (
    <div className={`w-full overflow-hidden ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 360 16"
        preserveAspectRatio="xMidYMid slice"
        className="h-4 w-full"
      >
        <defs>
          <pattern
            id={patternId}
            width="24"
            height="16"
            patternUnits="userSpaceOnUse"
          >
            {/* Top and bottom fine hairline */}
            <line
              x1="0"
              y1="1.5"
              x2="24"
              y2="1.5"
              stroke={strokeMain}
              strokeWidth="0.65"
              strokeOpacity="0.45"
            />
            <line
              x1="0"
              y1="14.5"
              x2="24"
              y2="14.5"
              stroke={strokeMain}
              strokeWidth="0.65"
              strokeOpacity="0.45"
            />
            {/* Block-print diamond */}
            <path
              d="M12 3 L18 8 L12 13 L6 8 Z"
              fill="none"
              stroke={strokeMain}
              strokeWidth="1"
              strokeOpacity="0.68"
            />
            {/* Center dot */}
            <circle cx="12" cy="8" r="1.6" fill={accentFill} fillOpacity="0.85" />
            {/* Side connecting circles */}
            <circle cx="0" cy="8" r="1.5" fill={strokeMain} fillOpacity="0.5" />
            <circle cx="24" cy="8" r="1.5" fill={strokeMain} fillOpacity="0.5" />
          </pattern>
        </defs>
        <rect width="360" height="16" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}

/**
 * Lush banana-leaf botanical cluster curving around stationery edges.
 */
export function BananaLeafAccent({
  side = "left",
  className = "",
}: {
  side?: "left" | "right";
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 180"
      fill="none"
      aria-hidden="true"
      className={`${side === "right" ? "-scale-x-100" : ""} ${className}`}
    >
      {/* Primary sweeping banana leaf */}
      <path
        d="M-8 164 C10 112, 34 52, 88 18 C72 68, 48 124, 18 172 Z"
        fill="#2C4026"
        fillOpacity="0.92"
      />
      {/* Central midrib */}
      <path
        d="M-2 164 C18 114, 46 58, 86 20"
        stroke="#E2D4BC"
        strokeWidth="1.1"
        strokeOpacity="0.55"
        strokeLinecap="round"
      />
      {/* Subtle leaf veins */}
      <path
        d="M20 118 L34 108 M31 94 L46 84 M43 72 L58 63 M56 52 L70 44"
        stroke="#E2D4BC"
        strokeWidth="0.7"
        strokeOpacity="0.35"
        strokeLinecap="round"
      />

      {/* Secondary lower leaf */}
      <path
        d="M-12 132 C4 92, 16 54, 44 12 C40 54, 24 102, 2 144 Z"
        fill="#2C4026"
        fillOpacity="0.72"
      />
      <path
        d="M-8 130 C6 92, 20 56, 42 15"
        stroke="#C6922C"
        strokeWidth="0.8"
        strokeOpacity="0.45"
        strokeLinecap="round"
      />

      {/* Small tender bud */}
      <path
        d="M18 174 C36 146, 62 126, 98 116 C78 144, 52 164, 24 178 Z"
        fill="#2C4026"
        fillOpacity="0.82"
      />
    </svg>
  );
}

/**
 * Delicate Sindoor Maroon Kolam Mandala for the gate & sacred header.
 */
export function KolamMandala({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Outer dot ring */}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * 30 * Math.PI) / 180;
        const cx = 60 + Math.cos(angle) * 50;
        const cy = 60 + Math.sin(angle) * 50;
        return (
          <circle
            key={i}
            cx={cx.toFixed(2)}
            cy={cy.toFixed(2)}
            r="1.7"
            fill="#6E1E1E"
            fillOpacity="0.6"
          />
        );
      })}

      {/* 8-petal kolam lotus */}
      {Array.from({ length: 8 }).map((_, i) => (
        <g key={i} transform={`rotate(${i * 45} 60 60)`}>
          <path
            d="M60 18 C68 28, 68 44, 60 52 C52 44, 52 28, 60 18 Z"
            stroke="#6E1E1E"
            strokeWidth="1.15"
            strokeOpacity="0.7"
            fill="#F7F2E7"
            fillOpacity="0.25"
          />
          <circle cx="60" cy="28" r="1.3" fill="#C6922C" />
        </g>
      ))}

      {/* Inner geometric square & diamond */}
      <rect
        x="43"
        y="43"
        width="34"
        height="34"
        stroke="#C6922C"
        strokeWidth="1"
        strokeOpacity="0.8"
      />
      <rect
        x="43"
        y="43"
        width="34"
        height="34"
        transform="rotate(45 60 60)"
        stroke="#6E1E1E"
        strokeWidth="1"
        strokeOpacity="0.65"
      />
      <circle cx="60" cy="60" r="5" fill="#6E1E1E" fillOpacity="0.85" />
      <circle cx="60" cy="60" r="2" fill="#F7F2E7" />
    </svg>
  );
}

