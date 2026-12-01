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
    : config.theme?.primaryNavy || "#163020";
  const goldStart = "#c98e1f";
  const goldEnd = "#efc35a";

  // Split company name cleanly into two lines matching "Rehman Global" / "Trading LLC"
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
      {/* Custom RG + Globe + Gold Swoosh Monogram */}
      <svg
        viewBox="0 0 124 78"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-[62px] h-[39px] sm:w-[78px] sm:h-[49px] flex-shrink-0 transition-transform duration-300 group-hover:scale-[1.03]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`rg-gold-${variant}`} x1="6" y1="48" x2="118" y2="28" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={goldStart} />
            <stop offset="55%" stopColor={goldEnd} />
            <stop offset="100%" stopColor={goldStart} />
          </linearGradient>
        </defs>

        {/* Gold back-arc behind letters */}
        <path
          d="M11 49 C22 25, 86 20, 114 39"
          stroke={`url(#rg-gold-${variant})`}
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.35"
          fill="none"
        />

        {/* Serif 'R' */}
        <text
          x="6"
          y="56"
          fill={primaryColor}
          fontFamily="Georgia, 'Times New Roman', serif"
          fontWeight="700"
          fontSize="58"
          letterSpacing="-2"
        >
          R
        </text>

        {/* Serif 'G' interlocked to the right */}
        <text
          x="42"
          y="63"
          fill={primaryColor}
          fontFamily="Georgia, 'Times New Roman', serif"
          fontWeight="700"
          fontSize="58"
          letterSpacing="-2"
        >
          G
        </text>

        {/* Wireframe Globe inside the upper-center cavity of 'G' */}
        <g transform="translate(65, 22)" stroke={primaryColor} strokeWidth="1.4" fill="none">
          <circle cx="11" cy="11" r="10.2" fill={isLight ? "#181d15" : "#eeeae3"} fillOpacity="0.65" />
          <ellipse cx="11" cy="11" rx="5" ry="10.2" />
          <line x1="11" y1="0.8" x2="11" y2="21.2" />
          <line x1="1" y1="11" x2="21" y2="11" />
          <path d="M2.8 6.2 C6.5 8, 15.5 8, 19.2 6.2" />
          <path d="M2.8 15.8 C6.5 14, 15.5 14, 19.2 15.8" />
        </g>

        {/* Sweeping Gold Orbit Swoosh across R & G with arrow accent */}
        <path
          d="M5 47 C24 31, 68 31, 113 43 C90 36, 48 36, 9 50 Z"
          fill={`url(#rg-gold-${variant})`}
        />
        <path
          d="M84 36 L91 34.5 L88.5 39.5"
          stroke={`url(#rg-gold-${variant})`}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        {/* Subtle lower tail on left for circular orbit feel */}
        <path
          d="M8 50 C4 53, 5 57, 13 58"
          stroke={`url(#rg-gold-${variant})`}
          strokeWidth="1.6"
          strokeLinecap="round"
          fill="none"
          opacity="0.7"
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
