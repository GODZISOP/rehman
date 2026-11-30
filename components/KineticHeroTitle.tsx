"use client";

import React, { useState, useEffect } from "react";

export default function KineticHeroTitle() {
  const dynamicPhrases = [
    "FOR HIGH VELOCITY,",
    "FOR VERIFIED BRAND LOAs,",
    "FOR MAXIMUM +69% MARGINS,",
    "FOR AMAZON AWD SCALE,",
  ];

  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % dynamicPhrases.length);
        setFade(true);
      }, 350);
    }, 3200);

    return () => clearInterval(interval);
  }, [dynamicPhrases.length]);

  return (
    <div className="flex flex-col select-none">
      {/* Line 1: DISTRIBUTION with Shimmering Gradient */}
      <span className="text-[38px] sm:text-[54px] md:text-[64px] xl:text-[76px] font-black tracking-tight leading-[0.96] uppercase animate-text-shimmer">
        DISTRIBUTION
      </span>

      {/* Line 2: Dynamic Animated Flipper */}
      <div className="h-[42px] sm:h-[58px] md:h-[68px] xl:h-[80px] overflow-hidden flex items-center">
        <span
          className={`text-[36px] sm:text-[52px] md:text-[62px] xl:text-[72px] font-black tracking-tight leading-[0.96] uppercase text-[#7c2d12] transition-all duration-300 transform ${
            fade
              ? "opacity-100 translate-y-0"
              : "opacity-0 -translate-y-4 scale-95"
          }`}
        >
          {dynamicPhrases[index]}
        </span>
      </div>

      {/* Line 3: SCALE & PROFIT */}
      <span className="text-[38px] sm:text-[54px] md:text-[64px] xl:text-[76px] font-black tracking-tight leading-[0.96] uppercase text-neutral-800 hover:text-neutral-950 transition-colors">
        SCALE &amp; PROFIT
      </span>

      {/* Line 4: ON AMAZON with glowing indicator */}
      <div className="flex items-center gap-3">
        <span className="text-[38px] sm:text-[54px] md:text-[64px] xl:text-[76px] font-black tracking-tight leading-[0.96] uppercase text-neutral-500 hover:text-neutral-700 transition-colors">
          ON AMAZON
        </span>
        <span className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-amber-500 animate-ping inline-block" />
      </div>
    </div>
  );
}
