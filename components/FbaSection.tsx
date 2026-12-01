"use client";

import React from "react";
import { ShieldCheck, Truck, CheckCircle2, ArrowRight, FileCheck, Layers } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import { useSiteConfig } from "@/context/SiteConfigContext";

export default function FbaSection() {
  const { config } = useSiteConfig();
  const aboutCards = config.about?.cards || [];
  const companyName = config.companyName || "Rehman Global Trading LLC";

  const steps = [
    {
      step: "01",
      title: aboutCards[0]?.title || "Wholesale Trade & Distribution",
      desc:
        aboutCards[0]?.description ||
        "Engaging in wholesale trade and distribution of consumer goods and lawful products with authorized brand and supplier partners.",
      badge: aboutCards[0]?.badge || "Consumer Goods & Lawful Products",
      icon: FileCheck,
    },
    {
      step: "02",
      title: aboutCards[1]?.title || "Product Sourcing & General Trading",
      desc:
        aboutCards[1]?.description ||
        "Product sourcing, import, export, and general trading of consumer goods across verified supply channels.",
      badge: aboutCards[1]?.badge || "Consumer Goods & Lawful Products",
      icon: Layers,
    },
    {
      step: "03",
      title: aboutCards[2]?.title || "E-Commerce & Retail Sales",
      desc:
        aboutCards[2]?.description ||
        "Operating e-commerce and retail sales on Amazon under the Amazon FBA Wholesale model using inventory sourced from brands and distributors.",
      badge: aboutCards[2]?.badge || "Consumer Goods & Lawful Products",
      icon: ShieldCheck,
    },
    {
      step: "04",
      title: aboutCards[3]?.title || "Private Label Branding",
      desc:
        aboutCards[3]?.description ||
        config.about?.sourcingNote ||
        "Building and managing private label consumer product branding alongside our wholesale and retail operations.",
      badge: aboutCards[3]?.badge || "Consumer Goods & Lawful Products",
      icon: Truck,
    },
  ];

  return (
    <section id="fba" className="relative w-full bg-[#f6f3ed] text-neutral-900 py-12 sm:py-24 lg:py-32 px-4 sm:px-10 md:px-14 lg:px-20 border-t border-neutral-300/60 overflow-hidden">
      <div className="max-w-[1440px] mx-auto flex flex-col gap-10 sm:gap-16">
        
        {/* Header */}
        <ScrollReveal direction="up" className="flex flex-col items-center text-center max-w-3xl mx-auto">
          <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-neutral-500 block mb-2">
            {config.about?.eyebrow || "Scope of Services & Operations"}
          </span>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-neutral-900 tracking-tight leading-tight">
            {config.about?.heading || "Wholesale Trade, E-Commerce & Product Sourcing"}
          </h2>
          <p className="mt-3 sm:mt-4 text-xs sm:text-base text-neutral-600 leading-relaxed">
            {config.about?.mission ||
              `${companyName} engages in wholesale trade, product sourcing, e-commerce, retail sales, private label branding, distribution, import, export, and general trading of consumer goods and other lawful products.`}
          </p>
        </ScrollReveal>

        {/* 4 Core Activity Cards */}
        <div id="ungating" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {steps.map((st, idx) => {
            const Icon = st.icon;
            return (
              <ScrollReveal
                key={st.step}
                direction="up"
                delay={idx * 100}
                className="h-full"
              >
                <div className="p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-white border border-neutral-200/80 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center justify-between mb-4 sm:mb-6">
                      <span className="text-[11px] sm:text-xs font-mono font-black text-amber-700 bg-amber-50 px-2 sm:px-2.5 py-1 rounded-lg border border-amber-200/60">
                        0{idx + 1}
                      </span>
                      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl bg-neutral-100 flex items-center justify-center text-neutral-800">
                        <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-neutral-700" />
                      </div>
                    </div>

                    <h3 className="text-sm sm:text-base font-bold text-neutral-900 leading-snug">
                      {st.title}
                    </h3>

                    <p className="text-xs text-neutral-600 mt-2 sm:mt-2.5 leading-relaxed">
                      {st.desc}
                    </p>
                  </div>

                  <div className="mt-5 sm:mt-6 pt-3.5 sm:pt-4 border-t border-neutral-100 flex items-center gap-1.5 text-xs font-bold text-neutral-800">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{st.badge}</span>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Banner Callout */}
        <ScrollReveal direction="scale">
          <div className="p-6 sm:p-10 rounded-2xl sm:rounded-3xl bg-[#2d3329] text-white flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6 shadow-xl">
            <div className="max-w-xl text-center md:text-left">
              <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest block mb-1">
                {config.about?.bannerEyebrow || "Brands, Suppliers & Trade Partners"}
              </span>
              <h3 className="text-lg sm:text-2xl font-bold leading-tight">
                {config.about?.bannerTitle ||
                  `Partner with ${companyName} for wholesale trade, product sourcing, and Amazon e-commerce retail.`}
              </h3>
            </div>

            <a
              href="#contact"
              className="px-7 py-3.5 rounded-full bg-white text-neutral-900 hover:bg-neutral-100 text-xs sm:text-sm font-bold tracking-wide shadow-md transition-all flex items-center gap-2 flex-shrink-0"
            >
              <span>{config.about?.ctaButton || "Connect With Us"}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
