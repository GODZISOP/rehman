"use client";

import React from "react";

export default function KineticHeroTitle() {
  return (
    <h1 className="text-left font-black tracking-tight uppercase leading-[0.96] sm:leading-[0.94] text-[29px] xs:text-[34px] sm:text-[50px] md:text-[62px] xl:text-[76px] select-none break-words">
      {/* Line 1: AMAZON FBA */}
      <span className="block animate-text-shimmer">
        AMAZON FBA
      </span>

      {/* Line 2: WHOLESALE */}
      <span className="block text-neutral-800 hover:text-amber-800 transition-colors duration-300">
        WHOLESALE
      </span>

      {/* Line 3: SOURCING FROM */}
      <span className="block text-neutral-700 hover:text-neutral-900 transition-colors duration-300">
        SOURCING FROM
      </span>

      {/* Line 4: BRANDS & SUPPLIERS */}
      <span className="inline-flex items-center gap-3 text-neutral-500 hover:text-neutral-700 transition-colors duration-300">
        <span>BRANDS &amp; SUPPLIERS</span>
        <span className="w-3.5 h-3.5 rounded-full bg-emerald-500 animate-pulse shadow-sm" />
      </span>
    </h1>
  );
}
