"use client";

import React from "react";
import { useSiteConfig } from "@/context/SiteConfigContext";

const DEFAULT_HERO_TITLE = "WHOLESALE TRADE, E-COMMERCE & PRODUCT SOURCING ON AMAZON";

export default function KineticHeroTitle() {
  const { config } = useSiteConfig();
  const customTitle = (config.heroTitle || "").trim();
  const isDefault =
    !customTitle ||
    customTitle.toUpperCase() === DEFAULT_HERO_TITLE;

  if (!isDefault) {
    return (
      <h1 className="text-left font-black tracking-tight uppercase leading-[0.98] sm:leading-[0.95] text-[29px] xs:text-[34px] sm:text-[48px] md:text-[58px] xl:text-[68px] select-none break-words">
        <span className="block animate-text-shimmer">{customTitle}</span>
      </h1>
    );
  }

  return (
    <h1 className="text-left font-black tracking-tight uppercase leading-[0.96] sm:leading-[0.94] text-[29px] xs:text-[34px] sm:text-[50px] md:text-[62px] xl:text-[74px] select-none break-words">
      {/* Line 1: WHOLESALE TRADE, */}
      <span className="block animate-text-shimmer">
        WHOLESALE TRADE,
      </span>

      {/* Line 2: E-COMMERCE & */}
      <span className="block text-neutral-800 hover:text-amber-800 transition-colors duration-300">
        E-COMMERCE &amp;
      </span>

      {/* Line 3: PRODUCT SOURCING */}
      <span className="block text-neutral-700 hover:text-neutral-900 transition-colors duration-300">
        PRODUCT SOURCING
      </span>

      {/* Line 4: ON AMAZON */}
      <span className="inline-flex items-center gap-3 text-neutral-500 hover:text-neutral-700 transition-colors duration-300">
        <span>ON AMAZON</span>
        <span className="w-3.5 h-3.5 rounded-full bg-emerald-500 animate-pulse shadow-sm" />
      </span>
    </h1>
  );
}
