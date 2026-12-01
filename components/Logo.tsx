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
  const hasLlc = /\bLLC\b/i.test(rawName);
  const displayMain = rawName.replace(/\s*\bLLC\b\s*$/i, "").trim().toUpperCase();
  const displayTagline = config.tagline || "Trading LLC • Amazon FBA Wholesale";

  return (
    <div className="flex items-center gap-3 select-none group">
      {/* Custom Uploaded Logo OR Geometric Monogram Emblem */}
      {config.logo ? (
        <div className="relative h-9 sm:h-11 max-w-[140px] flex items-center justify-center flex-shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={config.logo}
            alt={rawName}
            className="h-full w-auto max-w-full object-contain rounded-lg"
          />
        </div>
      ) : (
        <div
          className="relative w-9 h-9 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl p-[1.5px] shadow-md transition-transform duration-300 group-hover:scale-105 flex-shrink-0"
          style={{
            background: `linear-gradient(135deg, ${config.theme?.primaryNavy || "#2a3026"}, #0f140d)`,
          }}
        >
          <div className="w-full h-full rounded-[10px] sm:rounded-[14px] bg-[#22281e] flex items-center justify-center relative overflow-hidden border border-white/10">
            <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-amber-400/20 blur-md pointer-events-none" />
            <div className="absolute -bottom-3 -left-3 w-8 h-8 rounded-full bg-emerald-400/20 blur-md pointer-events-none" />

            <svg
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5 sm:w-6 sm:h-6 text-white drop-shadow"
            >
              <path
                d="M16 3L27 9.5V22.5L16 29L5 22.5V9.5L16 3Z"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
                className="text-neutral-400 opacity-60"
              />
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
      )}

      {/* Typography */}
      <div className="flex flex-col min-w-0">
        <div className="flex items-center gap-1 sm:gap-1.5">
          <span
            className={`font-black tracking-tight text-sm sm:text-lg uppercase leading-tight truncate ${
              isLight ? "text-white" : "text-neutral-900"
            }`}
          >
            {displayMain || "REHMAN GLOBAL"}
          </span>
          {hasLlc && (
            <span className="text-[8px] sm:text-[9px] font-bold px-1 sm:px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-600 border border-amber-500/30 uppercase tracking-wide flex-shrink-0">
              LLC
            </span>
          )}
        </div>
        <span
          className={`text-[8px] sm:text-[9.5px] font-semibold uppercase tracking-[0.14em] sm:tracking-[0.18em] leading-tight truncate max-w-[170px] sm:max-w-none ${
            isLight ? "text-neutral-400" : "text-neutral-500"
          }`}
        >
          {displayTagline}
        </span>
      </div>
    </div>
  );
}
