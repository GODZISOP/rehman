"use client";

import React from "react";
import { useSiteConfig } from "@/context/SiteConfigContext";

interface LogoProps {
  variant?: "dark" | "light";
  size?: "sm" | "md" | "lg";
}

export default function Logo({ variant = "dark" }: LogoProps) {
  const isLight = variant === "light";
  const { config } = useSiteConfig();

  const rawName = config.companyName || "Rehman Global Trading LLC";
  const primaryColor = isLight
    ? "#f5f2eb"
    : config.theme?.primaryNavy || "#113422";
  const goldStart = "#e39d12";
  const goldEnd = "#f7c22e";

  const words = rawName.trim().split(/\s+/);
  const line1 = words.length > 2 ? words.slice(0, 2).join(" ") : rawName;
  const line2 = words.length > 2 ? words.slice(2).join(" ") : "";

  if (config.logo) {
    return (
      <div className="flex items-center gap-3 select-none group">
        <div className="relative h-10 sm:h-12 max-w-[180px] flex items-center justify-center flex-shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={config.logo}
            alt={rawName}
            className="h-full w-auto max-w-full object-contain"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-2.5 sm:gap-3.5 select-none group">
      {/* Exact RG + Globe + Dual Gold Swoosh Monogram matching the box logo */}
      <svg
        viewBox="0 0 152 102"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-[72px] h-[49px] sm:w-[90px] sm:h-[60px] flex-shrink-0 transition-transform duration-300 group-hover:scale-[1.03]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`rg-gold-a-${variant}`} x1="2" y1="80" x2="118" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={goldStart} />
            <stop offset="55%" stopColor={goldEnd} />
            <stop offset="100%" stopColor={goldStart} />
          </linearGradient>
          <linearGradient id={`rg-gold-b-${variant}`} x1="84" y1="78" x2="146" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={goldStart} />
            <stop offset="55%" stopColor={goldEnd} />
            <stop offset="100%" stopColor={goldStart} />
          </linearGradient>
        </defs>

        {/* Sweeping Serif 'R' with graceful curved lower leg */}
        <path
          d="M11 16 H39 C54 16 62 23 62 34 C62 43 56 49 46 51.5 C53 56 60 68 72 86 C64 81 55 71 45 57 C41 52 38 51 32 51 H27 V84 L33 86 V89 H10 V86 L16 84 V21 L10 19 V16 Z M27 23 V44 H37 C46 44 51 40 51 33.5 C51 27 46 23 37 23 H27 Z"
          fill={primaryColor}
        />

        {/* Sweeping Serif 'G' shifted right for clean breathing gap from 'R' */}
        <g transform="translate(14, 0)">
          <path
            d="M44 21 C57 11 77 7 97 10 C102 11 107 12 111 13 L113 8 L115 26 L112 26 C106 18 96 14 82 14 C61 14 48 29 48 51 C48 73 63 87 84 87 C92 87 98 85 102 82 V61 L93 58 V55 H120 V58 L113 61 V85 C104 92 92 95 79 95 C52 95 36 77 36 52 C36 39 39 29 44 21 Z"
            fill={primaryColor}
          />

          {/* Wireframe Globe inside 'G' */}
          <g transform="translate(65, 22)" stroke={primaryColor} strokeWidth="2.1" fill="none">
            <circle cx="20" cy="20" r="18.5" />
            <ellipse cx="20" cy="20" rx="9" ry="18.5" />
            <line x1="20" y1="1.5" x2="20" y2="38.5" />
            <line x1="1.5" y1="20" x2="38.5" y2="20" />
            <path d="M5.5 10.5 C12 13.5, 28 13.5, 34.5 10.5" />
            <path d="M5.5 29.5 C12 26.5, 28 26.5, 34.5 29.5" />
          </g>
        </g>

        {/* Gold Orbit Swoosh 1: Sweeping from lower-left across R & G */}
        <path
          d="M3 80 C-2 66, 20 52, 62 47 C88 44, 108 46, 122 50 C104 50, 82 51, 56 56 C24 62, 6 73, 10 85 C6 84, 4 82, 3 80 Z"
          fill={`url(#rg-gold-a-${variant})`}
        />

        {/* Gold Orbit Swoosh 2: Wrapping around the right side & back under G */}
        <path
          d="M129 36 C147 41, 151 52, 140 63 C128 75, 105 81, 83 80 C102 76, 122 69, 132 58 C140 49, 137 41, 129 36 Z"
          fill={`url(#rg-gold-b-${variant})`}
        />
      </svg>

      {/* Crisp Vertical Divider */}
      <div
        className="w-[1.5px] h-8 sm:h-10 flex-shrink-0 rounded-full opacity-75"
        style={{ backgroundColor: primaryColor }}
      />

      {/* Stacked Serif Company Name */}
      <div className="flex flex-col justify-center min-w-0">
        <span
          className="font-serif font-bold tracking-tight text-[15px] sm:text-[19px] leading-[1.08] truncate"
          style={{
            color: primaryColor,
            fontFamily: "Georgia, 'Times New Roman', serif",
          }}
        >
          {line1}
        </span>
        {line2 && (
          <span
            className="font-serif font-bold tracking-tight text-[15px] sm:text-[19px] leading-[1.08] truncate"
            style={{
              color: primaryColor,
              fontFamily: "Georgia, 'Times New Roman', serif",
            }}
          >
            {line2}
          </span>
        )}
      </div>
    </div>
  );
}
