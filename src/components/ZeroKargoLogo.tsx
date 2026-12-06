import React from "react";

interface ZeroKargoLogoProps {
  variant?: "light" | "dark";
  className?: string;
}

/**
 * Zero Kargo Transport Logistics — Corporate Vector Signage Logo
 * - "ZERO" in Dynamic Red (#D9383A / #FF5356 on dark)
 * - "KARGO" in Corporate Navy (#1B2A6B / #FFFFFF on dark)
 * - "TRANSPORT LOGISTICS" underneath
 * - Top-left modern truck cab silhouette & top-right ascending cargo airplane silhouette
 */
export function ZeroKargoLogo({
  variant = "light",
  className = "h-12 w-auto",
}: ZeroKargoLogoProps) {
  const isDark = variant === "dark";
  const primaryColor = isDark ? "#FFFFFF" : "#1B2A6B";
  const accentColor = isDark ? "#F04749" : "#D9383A";
  const subtitleColor = isDark ? "#CBD5E1" : "#1B2A6B";
  const dividerColor = isDark ? "rgba(255,255,255,0.22)" : "rgba(27,42,107,0.18)";

  return (
    <svg
      viewBox="0 0 284 82"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Zero Kargo Transport Logistics"
    >
      {/* Top-Left: Modern European Semi-Truck Cab Silhouette */}
      <g transform="translate(2, 4)">
        {/* Trailer edge hint */}
        <rect x="0" y="7" width="10" height="12" rx="1.2" fill={accentColor} />
        {/* Cab main body */}
        <path
          d="M12 4.5C12 3.1 13.1 2 14.5 2H26.5C28.3 2 29.8 3.2 30.3 4.9L32.8 12.2C33.1 13.1 33.2 14 33.2 15V19H12V4.5Z"
          fill={primaryColor}
        />
        {/* Windshield cutout */}
        <path
          d="M21 4.6H26.1C27 4.6 27.8 5.2 28.1 6.1L29.6 10.6H21V4.6Z"
          fill={isDark ? "#131F52" : "#FFFFFF"}
        />
        {/* Front grille accent */}
        <rect x="27.2" y="13.2" width="4.4" height="1.4" rx="0.6" fill={accentColor} />
        <rect x="27.2" y="15.5" width="4.4" height="1.2" rx="0.6" fill={isDark ? "#131F52" : "#FFFFFF"} opacity="0.7" />
        {/* Wheels */}
        <circle cx="7" cy="20.2" r="2.7" fill={primaryColor} />
        <circle cx="7" cy="20.2" r="1.1" fill={isDark ? "#131F52" : "#FFFFFF"} />
        <circle cx="25.5" cy="20.2" r="2.7" fill={primaryColor} />
        <circle cx="25.5" cy="20.2" r="1.1" fill={isDark ? "#131F52" : "#FFFFFF"} />
      </g>

      {/* Connecting Sleek Motion Line from Truck toward Airplane */}
      <path
        d="M42 20.5H174C190 20.5 202 18.2 216 13.8"
        stroke={accentColor}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M42 24H136"
        stroke={primaryColor}
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.35"
      />

      {/* Top-Right: Ascending Cargo Airplane Silhouette */}
      <g transform="translate(214, 0) rotate(-14 34 15)">
        <path
          d="M4 17.5L15 15.2L29 12.6L21.5 2.5L26.2 2L38.2 11.4L53.5 9.2C56.8 8.7 60.2 9.4 61 10.8C61.5 11.8 59.5 13.4 55.6 14.3L39.6 16.9L31.4 25.4L27.4 25.8L31.2 17.8L16.5 19.8L10.8 23.6L8 23.8L10.5 19.6L4 18.8V17.5Z"
          fill={primaryColor}
        />
        {/* Subtle red wingtip/tail accent */}
        <path
          d="M21.5 2.5L26.2 2L30.5 5.4L24.8 6.1L21.5 2.5Z"
          fill={accentColor}
        />
      </g>

      {/* Main Wordmark: ZERO (Red) KARGO (Navy) */}
      <text
        x="2"
        y="57"
        fontFamily="var(--font-display), 'Plus Jakarta Sans', 'Segoe UI', system-ui, sans-serif"
        fontWeight="800"
        fontSize="36"
        letterSpacing="-0.8"
      >
        <tspan fill={accentColor}>ZERO</tspan>
        <tspan fill={primaryColor} dx="9">
          KARGO
        </tspan>
      </text>

      {/* Thin Architectural Divider Rule */}
      <line x1="3" y1="63.5" x2="244" y2="63.5" stroke={dividerColor} strokeWidth="1" />

      {/* Subtitle: TRANSPORT LOGISTICS */}
      <text
        x="4"
        y="77"
        fill={subtitleColor}
        fontFamily="var(--font-body), 'Inter', 'Segoe UI', system-ui, sans-serif"
        fontWeight="700"
        fontSize="11.2"
        letterSpacing="5.4"
      >
        TRANSPORT LOGISTICS
      </text>
    </svg>
  );
}
