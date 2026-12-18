import React from "react";

interface TemanNugasLogoProps {
  size?: "sm" | "md" | "lg" | "hero";
  showText?: boolean;
  showTagline?: boolean;
  className?: string;
}

export function TemanNugasLogo({
  size = "md",
  showText = true,
  showTagline = false,
  className = "",
}: TemanNugasLogoProps) {
  const iconDimensions = {
    sm: "h-8 w-8",
    md: "h-10 w-10",
    lg: "h-14 w-14",
    hero: "h-24 w-24 md:h-28 md:w-28",
  }[size];

  const titleClasses = {
    sm: "text-sm tracking-[0.22em]",
    md: "text-base tracking-[0.26em]",
    lg: "text-xl tracking-[0.28em]",
    hero: "text-2xl md:text-3xl tracking-[0.35em]",
  }[size];

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Geometric TN Monogram matching brand palette (#5CA6E6, #C984CE, #4AC9AC, #E8E2A6) */}
      <svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconDimensions} shrink-0 drop-shadow-[0_0_16px_rgba(92,166,230,0.28)]`}
        aria-label="Logo Teman Nugas"
      >
        <defs>
          <clipPath id="tn-monogram-clip">
            {/* Outer T + N intertwined geometric ribbon */}
            <path d="M16 18 H84 L74 30 H44 V38 H66 L94 72 V34 L106 18 V102 H88 L56 62 V96 L32 114 V44 H16 V18 Z" />
          </clipPath>
        </defs>

        {/* Base geometric facets */}
        <g>
          {/* Left Blue Wing of T */}
          <polygon points="14,18 62,18 46,38 32,38 32,74 14,74" fill="#5CA6E6" />
          {/* Top-Right Lilac Hook of T & upper inner N */}
          <polygon points="62,18 88,18 72,38 50,38" fill="#C984CE" />
          {/* Left Lower Stem Lilac */}
          <polygon points="32,70 48,54 48,96 32,112" fill="#C984CE" />
          {/* Center & Inner Mint Teal */}
          <polygon
            points="44,44 62,38 92,74 92,32 106,18 106,58 92,72 92,94 60,58 60,96 44,112"
            fill="#4AC9AC"
          />
          {/* Upper-Right & Bottom-Diagonal Cream Yellow */}
          <polygon points="92,34 106,18 106,66 92,74" fill="#E8E2A6" />
          <polygon points="58,64 76,84 92,102 74,102 52,78" fill="#E8E2A6" />
          {/* Bottom-Right Lilac Corner */}
          <polygon points="88,76 106,64 106,102 88,102" fill="#C984CE" />
          {/* Diagonal Lilac Accent */}
          <polygon points="56,34 68,34 86,56 76,62" fill="#C984CE" />
        </g>

        {/* Inner Dark Cutout Lines creating the crisp ribbon outline look from the logo */}
        <path
          d="M23 26 H64 M23 26 V32 H39 V98"
          stroke="#0B0C0E"
          strokeWidth="5.5"
          strokeLinecap="square"
        />
        <path
          d="M52 94 V46 L94 94 V34"
          stroke="#0B0C0E"
          strokeWidth="5.5"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        {/* Clean crisp dark framing separator */}
        <polygon
          points="45,42 57,38 78,62 66,66"
          fill="#0B0C0E"
          opacity="0.22"
        />
      </svg>

      {showText && (
        <div className="flex flex-col leading-none">
          <span
            className={`font-sans font-semibold text-white uppercase ${titleClasses}`}
          >
            TEMANNUGAS
          </span>
          {showTagline && (
            <span className="mt-1.5 text-[10px] font-medium tracking-[0.26em] text-zinc-400 uppercase">
              YOUR DIGITAL &amp; ACADEMIC PARTNER
            </span>
          )}
        </div>
      )}
    </div>
  );
}
