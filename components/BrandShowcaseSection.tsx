"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import { useSiteConfig } from "@/context/SiteConfigContext";

export default function BrandShowcaseSection() {
  const { config } = useSiteConfig();
  const companyName = config.companyName || "Rehman Global Trading LLC";

  return (
    <section id="brands" className="relative w-full bg-[#eeeae3] text-neutral-900 py-12 sm:py-24 lg:py-32 px-4 sm:px-10 md:px-14 lg:px-20 overflow-hidden border-t border-neutral-300/60">
      
      <div className="max-w-[1440px] mx-auto flex flex-col gap-14 sm:gap-24 lg:gap-32">

        {/* ========================================================
            PART 1: Top Row - Editorial Intro + Featured Hero Product Jar
            ======================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          
          {/* Left Text Block */}
          <ScrollReveal direction="left" className="lg:col-span-6 flex flex-col items-start max-w-xl">
            <span className="text-[10px] sm:text-[11px] font-bold text-neutral-500 uppercase tracking-widest block mb-2 sm:mb-3">
              {companyName} • Brand Portfolio
            </span>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-medium tracking-tight text-neutral-900 leading-[1.15] sm:leading-[1.12]">
              New philosophy <br />
              of selfcare: healthy <br />
              skin&amp;hair
            </h2>

            <div className="mt-4 sm:mt-6 space-y-3 text-neutral-600 text-xs sm:text-[15px] leading-relaxed">
              <p>
                Sage is about conscious simplicity — effective formulas, thoughtful ingredients, and soft textures designed for real everyday life.
              </p>
              <p>
                We believe skincare should support your skin, not overwhelm it, combining modern science with a calm, minimalist approach.
              </p>
            </div>

            <div className="mt-6 sm:mt-8">
              <a
                href="#products"
                className="px-6 py-2.5 rounded-full bg-[#7a8575] hover:bg-[#687363] text-white text-xs sm:text-sm font-medium tracking-wide transition-all duration-200 shadow-sm hover:shadow active:scale-[0.98] inline-block"
              >
                More about Sage
              </a>
            </div>
          </ScrollReveal>

          {/* Right Product Jar Card */}
          <ScrollReveal direction="right" delay={150} className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[480px] aspect-[4/3] rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl sm:shadow-2xl bg-neutral-200/60 border border-white/50 group transition-transform duration-500 hover:-translate-y-1">
              <Image
                src="/showcase/jar.jpg"
                alt="Sage Skincare Whipped Soufflé Cream"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 sm:bottom-5 sm:left-5 px-3 py-1.5 rounded-full bg-white/85 backdrop-blur-md text-[10px] sm:text-[11px] font-semibold text-neutral-800 tracking-wide border border-white/80 shadow-sm">
                Amber Botanical Jar • 120ml
              </div>
            </div>
          </ScrollReveal>

        </div>

        {/* ========================================================
            PART 2: Middle 3-Column / Asymmetric Composition
            ======================================================== */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 lg:gap-8 items-start">
          
          {/* Card 1: Amber Bottle 1 on stone */}
          <ScrollReveal direction="up" delay={50} className="md:col-span-4 flex flex-col">
            <div className="relative w-full aspect-[3/4] rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg sm:shadow-xl bg-neutral-200/60 border border-white/50 group transition-transform duration-500 hover:-translate-y-1">
              <Image
                src="/showcase/bottle1.jpg"
                alt="Sage Botanical Face Mist & Toner"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/85 backdrop-blur-md text-[10px] sm:text-[11px] font-medium text-neutral-800 shadow-sm">
                Botanical Elixir
              </div>
            </div>
          </ScrollReveal>

          {/* Card 2: Amber Bottle 2 pump dispenser */}
          <ScrollReveal direction="up" delay={150} className="md:col-span-4 flex flex-col">
            <div className="relative w-full aspect-[3/4] rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg sm:shadow-xl bg-neutral-200/60 border border-white/50 group transition-transform duration-500 hover:-translate-y-1">
              <Image
                src="/showcase/bottle2.jpg"
                alt="Sage Nourishing Hair & Body Oil"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/85 backdrop-blur-md text-[10px] sm:text-[11px] font-medium text-neutral-800 shadow-sm">
                Nourishing Oil
              </div>
            </div>
          </ScrollReveal>

          {/* Card 3: Narrative Text + Twin Products Box */}
          <ScrollReveal direction="up" delay={250} className="md:col-span-4 flex flex-col justify-between h-full gap-5 sm:gap-6">
            <div>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-medium tracking-tight text-neutral-900 leading-snug">
                Pure care <br />
                by nature
              </h3>

              <div className="mt-3 sm:mt-4 space-y-2.5 sm:space-y-3 text-neutral-600 text-xs sm:text-sm leading-relaxed">
                <p>
                  Thoughtfully crafted formulas designed to bring balance and calm to your daily routine.
                </p>
                <p>
                  Lightweight textures, gentle ingredients, and a minimalist approach help support healthy-looking skin — effortlessly, every day.
                </p>
              </div>
            </div>

            {/* Twin Flatlay Packshot */}
            <div className="relative w-full aspect-[16/10] rounded-xl sm:rounded-2xl overflow-hidden shadow-md sm:shadow-lg bg-neutral-200/60 border border-white/50 group mt-2 transition-transform duration-500 hover:-translate-y-1">
              <Image
                src="/showcase/tubes.jpg"
                alt="Sage Daily Restoration Essentials"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </ScrollReveal>

        </div>

        {/* ========================================================
            PART 3: Product Spotlight — Open layout, stagger animations
            ======================================================== */}
        <ScrollReveal direction="up" delay={100}>
          <div className="relative w-full">

            {/* Section label */}
            <div className="mb-6 sm:mb-10 flex items-center gap-3">
              <span className="w-6 h-px bg-neutral-400" />
              <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-neutral-500">Featured Product</span>
            </div>

            {/* Top heading — left aligned, editorial */}
            <div className="mb-8 sm:mb-10">
              <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] text-[#7a8575] mb-2 sm:mb-3 block">
                {companyName} • Product Category Focus
              </span>
              <h3 className="text-3xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-neutral-900 leading-[1.08] sm:leading-[1.05]">
                the act:
              </h3>
              <p className="text-xl sm:text-2xl md:text-3xl font-light italic text-neutral-400 mt-1 tracking-tight">
                Skincare — Radiant Skin Everyday
              </p>
              <p className="mt-3 sm:mt-5 text-neutral-500 text-xs sm:text-[15px] max-w-md leading-relaxed">
                Everyday personal care &amp; skincare essentials (Net Wt. 30g) — an example of the consumer product categories {companyName} sources from brands and distributors for Amazon retail.
              </p>
            </div>

            {/* Annotation layout — 3-col: left | big product | right */}
            <div className="relative grid grid-cols-1 md:grid-cols-[1fr_360px_1fr] lg:grid-cols-[1fr_440px_1fr] gap-0 items-center min-h-0 md:min-h-[580px] lg:min-h-[660px]">

              {/* LEFT annotations — groups 1,2,3 — dot then line then text */}
              <div className="hidden md:flex flex-col justify-center gap-12 lg:gap-18 items-end pr-6 lg:pr-10 h-full py-8">

                {/* Group 1 */}
                <div className="annot-g1 flex flex-col items-end gap-1.5">
                  <span className="annot-text text-[13px] sm:text-[14px] font-semibold text-neutral-800 text-right leading-snug">
                    Radiant Skin Formula
                  </span>
                  <span className="annot-text text-[11px] text-neutral-400 text-right" style={{animationDelay:"1.15s"}}>
                    Clinically tested, daily use
                  </span>
                  <div className="flex items-center gap-1.5 self-end mt-1">
                    <div className="annot-line-l h-px bg-neutral-300/90 w-14 lg:w-22 overflow-hidden" />
                    <div className="annot-dot w-2.5 h-2.5 rounded-full bg-[#7a8575] flex-shrink-0" />
                  </div>
                </div>

                {/* Group 2 */}
                <div className="annot-g2 flex flex-col items-end gap-1.5">
                  <span className="annot-text text-[13px] sm:text-[14px] font-semibold text-neutral-800 text-right leading-snug">
                    No Greasiness
                  </span>
                  <span className="annot-text text-[11px] text-neutral-400 text-right" style={{animationDelay:"2.15s"}}>
                    Absorbs instantly
                  </span>
                  <div className="flex items-center gap-1.5 self-end mt-1">
                    <div className="annot-line-l h-px bg-neutral-300/90 w-14 lg:w-22 overflow-hidden" />
                    <div className="annot-dot w-2.5 h-2.5 rounded-full bg-[#7a8575] flex-shrink-0" />
                  </div>
                </div>

                {/* Group 3 */}
                <div className="annot-g3 flex flex-col items-end gap-1.5">
                  <span className="annot-text text-[13px] sm:text-[14px] font-semibold text-neutral-800 text-right leading-snug">
                    No White Cast
                  </span>
                  <span className="annot-text text-[11px] text-neutral-400 text-right" style={{animationDelay:"3.15s"}}>
                    Even on all skin tones
                  </span>
                  <div className="flex items-center gap-1.5 self-end mt-1">
                    <div className="annot-line-l h-px bg-neutral-300/90 w-14 lg:w-22 overflow-hidden" />
                    <div className="annot-dot w-2.5 h-2.5 rounded-full bg-[#7a8575] flex-shrink-0" />
                  </div>
                </div>

              </div>

              {/* CENTER — BIGGER product image, transparent PNG, no box */}
              <div className="relative z-10 flex justify-center items-center py-4 sm:py-6 md:py-0">
                <div className="w-48 sm:w-64 md:w-[320px] lg:w-[380px] aspect-[2/3] relative drop-shadow-[0_24px_40px_rgba(0,0,0,0.12)] sm:drop-shadow-[0_40px_60px_rgba(0,0,0,0.13)]">
                  <Image
                    src="/showcase/the-act-tube.png"
                    alt="the act: Skincare — Radiant Skin Everyday"
                    fill
                    sizes="(max-width: 640px) 192px, (max-width: 1024px) 320px, 380px"
                    className="object-contain"
                    priority
                  />
                </div>
              </div>

              {/* RIGHT annotations — groups 4,5,6 */}
              <div className="hidden md:flex flex-col justify-center gap-12 lg:gap-18 items-start pl-6 lg:pl-10 h-full py-8">

                {/* Group 4 */}
                <div className="annot-g4 flex flex-col items-start gap-1.5">
                  <div className="flex items-center gap-1.5 mt-1">
                    <div className="annot-dot w-2.5 h-2.5 rounded-full bg-[#7a8575] flex-shrink-0" />
                    <div className="annot-line-r h-px bg-neutral-300/90 w-14 lg:w-22 overflow-hidden" />
                  </div>
                  <span className="annot-text text-[13px] sm:text-[14px] font-semibold text-neutral-800 leading-snug">
                    Fast-Absorbing
                  </span>
                  <span className="annot-text text-[11px] text-neutral-400" style={{animationDelay:"1.45s"}}>
                    Lightweight texture
                  </span>
                </div>

                {/* Group 5 */}
                <div className="annot-g5 flex flex-col items-start gap-1.5">
                  <div className="flex items-center gap-1.5 mt-1">
                    <div className="annot-dot w-2.5 h-2.5 rounded-full bg-[#7a8575] flex-shrink-0" />
                    <div className="annot-line-r h-px bg-neutral-300/90 w-14 lg:w-22 overflow-hidden" />
                  </div>
                  <span className="annot-text text-[13px] sm:text-[14px] font-semibold text-neutral-800 leading-snug">
                    SPF Protection
                  </span>
                  <span className="annot-text text-[11px] text-neutral-400" style={{animationDelay:"2.45s"}}>
                    Daily UV defense
                  </span>
                </div>

                {/* Group 6 */}
                <div className="annot-g6 flex flex-col items-start gap-1.5">
                  <div className="flex items-center gap-1.5 mt-1">
                    <div className="annot-dot w-2.5 h-2.5 rounded-full bg-[#7a8575] flex-shrink-0" />
                    <div className="annot-line-r h-px bg-neutral-300/90 w-14 lg:w-22 overflow-hidden" />
                  </div>
                  <span className="annot-text text-[13px] sm:text-[14px] font-semibold text-neutral-800 leading-snug">
                    Perfect for Daily Use
                  </span>
                  <span className="annot-text text-[11px] text-neutral-400" style={{animationDelay:"3.45s"}}>
                    30g travel-ready size
                  </span>
                </div>

              </div>

              {/* Mobile — pill badges */}
              <div className="md:hidden mt-4 flex flex-wrap justify-center gap-2">
                {[
                  "Radiant Skin Formula",
                  "Fast-Absorbing",
                  "No Greasiness",
                  "No White Cast",
                  "SPF Daily Defense",
                  "Perfect for Daily Use",
                ].map((l) => (
                  <span key={l} className="px-3 py-1.5 rounded-full bg-white/70 border border-neutral-300/80 text-[11px] font-medium text-neutral-700 shadow-sm flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#7a8575]" />
                    <span>{l}</span>
                  </span>
                ))}
              </div>

            </div>

            {/* Bottom CTA */}
            <div className="mt-8 sm:mt-14 flex flex-wrap items-center gap-3 sm:gap-4">
              <a
                href="#products"
                className="w-full xs:w-auto text-center px-6 sm:px-7 py-3 rounded-full bg-[#7a8575] hover:bg-[#687363] text-white text-xs sm:text-sm font-medium tracking-wide transition-all duration-200 shadow-sm hover:shadow-md active:scale-[0.98]"
              >
                Explore Product Focus
              </a>
              <a
                href="#contact"
                className="w-full xs:w-auto text-center px-6 sm:px-7 py-3 rounded-full border border-neutral-400/60 text-xs sm:text-sm font-medium text-neutral-700 hover:bg-neutral-100 transition-all duration-200 active:scale-[0.98]"
              >
                Partner With Us
              </a>
              <div className="ml-auto hidden sm:flex flex-wrap gap-2">
                {["Amazon FBA Wholesale", "Skincare Category", "Net Wt. 30g"].map((tag) => (
                  <span key={tag} className="px-3 py-1.5 rounded-full border border-neutral-300 text-[11px] font-medium text-neutral-500">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </ScrollReveal>

      </div>

    </section>
  );
}
