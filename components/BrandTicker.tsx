"use client";

import React from "react";
import { Sparkles, ShieldCheck, CheckCircle2, Award } from "lucide-react";

export default function BrandTicker() {
  const items = [
    { text: "REHMAN GLOBAL TRADING LLC", icon: Award, highlight: true },
    { text: "AUTHORIZED AMAZON DISTRIBUTOR", icon: ShieldCheck, highlight: false },
    { text: "100% VERIFIED BRAND INVOICES", icon: CheckCircle2, highlight: false },
    { text: "FBA PREP & AWD FULFILLMENT", icon: Sparkles, highlight: false },
    { text: "TIER-1 DIRECT FACTORY MARGINS", icon: ShieldCheck, highlight: false },
    { text: "GUARANTEED CATEGORY UNGATING", icon: CheckCircle2, highlight: true },
  ];

  return (
    <div className="w-full bg-[#20261d] text-neutral-300 py-3.5 sm:py-4 overflow-hidden border-y border-white/10 select-none relative z-20">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...items, ...items, ...items].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="inline-flex items-center gap-3 sm:gap-4 mx-4 sm:mx-6 font-bold text-xs sm:text-sm tracking-wider uppercase"
            >
              <span
                className={
                  item.highlight
                    ? "text-amber-400 font-extrabold"
                    : "text-neutral-200"
                }
              >
                {item.text}
              </span>
              <Icon className="w-3.5 h-3.5 text-amber-500/80 flex-shrink-0" />
            </div>
          );
        })}
      </div>
    </div>
  );
}
