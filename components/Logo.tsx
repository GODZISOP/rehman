"use client";

import React from "react";

interface LogoProps {
  variant?: "dark" | "light";
  size?: "sm" | "md" | "lg";
}

export default function Logo({ variant = "dark", size = "md" }: LogoProps) {
  const isLight = variant === "light";

  return (
    <div className="flex items-center gap-3 select-none group">
      {/* Sleek Modern Monogram Emblem */}
      <div className="relative w-9 h-9 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-gradient-to-br from-[#2a3026] via-[#1c2219] to-[#0f140d] p-[1.5px] shadow-md transition-transform duration-300 group-hover:scale-105 flex-shrink-0">
        <div className="w-full h-full rounded-[10px] sm:rounded-[14px] bg-[#22281e] flex items-center justify-center relative overflow-hidden border border-white/10">
          {/* Subtle gold/emerald geometric glow */}
          <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-amber-400/20 blur-md pointer-events-none" />
          <div className="absolute -bottom-3 -left-3 w-8 h-8 rounded-full bg-emerald-400/20 blur-md pointer-events-none" />

          {/* SVG Interlocking Geometric Emblem */}
          <svg
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-5 h-5 sm:w-6 sm:h-6 text-white drop-shadow"
          >
            {/* Outer Hexagon / Shield */}
            <path
              d="M16 3L27 9.5V22.5L16 29L5 22.5V9.5L16 3Z"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinejoin="round"
              className="text-neutral-400 opacity-60"
            />
            {/* Letter 'R' and 'G' Interlocking Wings */}
            <path
              d="M11 10H16C18.2 10 20 11.8 20 14C20 16.2 18.2 18 16 18H11V10Z"
              stroke="#e2b96f"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M15 18L20 23"
              stroke="#e2b96f"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M21 19.5C20.5 21 18.8 22.5 16 22.5C12.4 22.5 9.5 19.6 9.5 16C9.5 12.4 12.4 9.5 16 9.5"
              stroke="#ffffff"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      {/* Typography */}
      <div className="flex flex-col min-w-0">
        <div className="flex items-center gap-1 sm:gap-1.5">
          <span
            className={`font-black tracking-tight text-sm sm:text-lg uppercase leading-tight truncate ${
              isLight ? "text-white" : "text-neutral-900"
            }`}
          >
            REHMAN GLOBAL
          </span>
          <span className="text-[8px] sm:text-[9px] font-bold px-1 sm:px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-600 border border-amber-500/30 uppercase tracking-wide flex-shrink-0">
            LLC
          </span>
        </div>
        <span
          className={`text-[8px] sm:text-[9.5px] font-semibold uppercase tracking-[0.14em] sm:tracking-[0.18em] leading-tight truncate max-w-[170px] sm:max-w-none ${
            isLight ? "text-neutral-400" : "text-neutral-500"
          }`}
        >
          Trading LLC • Amazon Distributor
        </span>
      </div>
    </div>
  );
}
