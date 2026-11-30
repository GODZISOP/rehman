"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

export default function BrandShowcaseSection() {
  return (
    <section id="brands" className="relative w-full bg-[#eeeae3] text-neutral-900 py-16 sm:py-24 lg:py-32 px-6 sm:px-10 md:px-14 lg:px-20 overflow-hidden border-t border-neutral-300/60">
      
      <div className="max-w-[1440px] mx-auto flex flex-col gap-20 sm:gap-28 lg:gap-36">

        {/* ========================================================
            PART 1: Top Row - Editorial Intro + Featured Hero Product Jar
            ======================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Text Block */}
          <ScrollReveal direction="left" className="lg:col-span-6 flex flex-col items-start max-w-xl">
            <span className="text-[11px] font-bold text-neutral-500 uppercase tracking-widest block mb-3">
              Rehman Global Trading LLC • Brand Portfolio
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-neutral-900 leading-[1.12]">
              New philosophy <br />
              of selfcare: healthy <br />
              skin&amp;hair
            </h2>

            <div className="mt-6 space-y-3.5 text-neutral-600 text-sm sm:text-[15px] leading-relaxed">
              <p>
                Sage is about conscious simplicity — effective formulas, thoughtful ingredients, and soft textures designed for real everyday life.
              </p>
              <p>
                We believe skincare should support your skin, not overwhelm it, combining modern science with a calm, minimalist approach.
              </p>
            </div>

            <div className="mt-8">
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
            <div className="relative w-full max-w-[480px] aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl bg-neutral-200/60 border border-white/50 group transition-transform duration-500 hover:-translate-y-1">
              <Image
                src="/showcase/jar.jpg"
                alt="Sage Skincare Whipped Soufflé Cream"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-5 left-5 px-3 py-1.5 rounded-full bg-white/85 backdrop-blur-md text-[11px] font-semibold text-neutral-800 tracking-wide border border-white/80 shadow-sm">
                Amber Botanical Jar • 120ml
              </div>
            </div>
          </ScrollReveal>

        </div>

        {/* ========================================================
            PART 2: Middle 3-Column / Asymmetric Composition
            ======================================================== */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-start">
          
          {/* Card 1: Amber Bottle 1 on stone */}
          <ScrollReveal direction="up" delay={50} className="md:col-span-4 flex flex-col">
            <div className="relative w-full aspect-[3/4] rounded-3xl overflow-hidden shadow-xl bg-neutral-200/60 border border-white/50 group transition-transform duration-500 hover:-translate-y-1">
              <Image
                src="/showcase/bottle1.jpg"
                alt="Sage Botanical Face Mist & Toner"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/85 backdrop-blur-md text-[11px] font-medium text-neutral-800 shadow-sm">
                Botanical Elixir
              </div>
            </div>
          </ScrollReveal>

          {/* Card 2: Amber Bottle 2 pump dispenser */}
          <ScrollReveal direction="up" delay={150} className="md:col-span-4 flex flex-col">
            <div className="relative w-full aspect-[3/4] rounded-3xl overflow-hidden shadow-xl bg-neutral-200/60 border border-white/50 group transition-transform duration-500 hover:-translate-y-1">
              <Image
                src="/showcase/bottle2.jpg"
                alt="Sage Nourishing Hair & Body Oil"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/85 backdrop-blur-md text-[11px] font-medium text-neutral-800 shadow-sm">
                Nourishing Oil
              </div>
            </div>
          </ScrollReveal>

          {/* Card 3: Narrative Text + Twin Products Box */}
          <ScrollReveal direction="up" delay={250} className="md:col-span-4 flex flex-col justify-between h-full gap-6">
            <div>
              <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-neutral-900 leading-snug">
                Pure care <br />
                by nature
              </h3>

              <div className="mt-4 space-y-3 text-neutral-600 text-xs sm:text-sm leading-relaxed">
                <p>
                  Thoughtfully crafted formulas designed to bring balance and calm to your daily routine.
                </p>
                <p>
                  Lightweight textures, gentle ingredients, and a minimalist approach help support healthy-looking skin — effortlessly, every day.
                </p>
              </div>
            </div>

            {/* Twin Flatlay Packshot */}
            <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden shadow-lg bg-neutral-200/60 border border-white/50 group mt-2 transition-transform duration-500 hover:-translate-y-1">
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
            PART 3: Product Spotlight — Open layout, no box, theme-matched
            ======================================================== */}
        <ScrollReveal direction="up" delay={100}>
          <div className="relative w-full">

            {/* Section label */}
            <div className="mb-10 flex items-center gap-3">
              <span className="w-6 h-px bg-neutral-400" />
              <span className="text-[11px] font-bold uppercase tracking-widest text-neutral-500">Featured Product</span>
            </div>

            {/* Top heading — left aligned, editorial */}
            <div className="mb-14">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#7a8575] mb-3 block">
                Authorized Distributor • Amazon FBA Ready
              </span>
              <h3 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-neutral-900 leading-[1.05]">
                the act:
              </h3>
              <p className="text-2xl sm:text-3xl font-light italic text-neutral-400 mt-1 tracking-tight">
                Skincare — Radiant Skin Everyday
              </p>
              <p className="mt-5 text-neutral-500 text-sm sm:text-[15px] max-w-md leading-relaxed">
                Premium skincare tube — lightweight, non-greasy formula. Net Wt. 30g.
                Available for wholesale through Rehman Global Trading LLC with FBA prep &amp; LOA included.
              </p>
            </div>

            {/* Annotation layout — no box, open background */}
            <div className="relative grid grid-cols-1 md:grid-cols-[1fr_300px_1fr] lg:grid-cols-[1fr_340px_1fr] gap-0 items-center min-h-[500px] sm:min-h-[600px]">

              {/* Soft ambient glow behind product — blends with page bg */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-white/50 blur-3xl" />
              </div>

              {/* LEFT annotations */}
              <div className="hidden md:flex flex-col justify-center gap-12 lg:gap-16 items-end pr-8 lg:pr-14 h-full py-10">
                {[
                  { text: "Radiant Skin\nFormula", sub: "Clinically tested, daily use" },
                  { text: "No Greasiness", sub: "Absorbs instantly" },
                  { text: "No White Cast", sub: "Even on all skin tones" },
                ].map(({ text, sub }) => (
                  <div key={text} className="flex flex-col items-end gap-2">
                    <span className="text-[13px] sm:text-[14px] font-semibold text-neutral-800 text-right leading-snug whitespace-pre-line">
                      {text}
                    </span>
                    <span className="text-[11px] text-neutral-400 text-right">{sub}</span>
                    <div className="flex items-center gap-2 self-end mt-0.5">
                      <div className="w-16 lg:w-28 h-px bg-neutral-300/80" />
                      <div className="w-2 h-2 rounded-full bg-[#7a8575] flex-shrink-0" />
                    </div>
                  </div>
                ))}
              </div>

              {/* CENTER — product image, no box, floats freely */}
              <div className="relative z-10 flex justify-center items-center py-8 md:py-0">
                <div className="w-44 sm:w-56 md:w-64 lg:w-80 aspect-[2/3] relative drop-shadow-[0_32px_48px_rgba(0,0,0,0.12)]">
                  <Image
                    src="/showcase/the-act-tube.png"
                    alt="the act: Skincare — Radiant Skin Everyday"
                    fill
                    sizes="(max-width: 768px) 176px, 320px"
                    className="object-contain"
                    priority
                  />
                </div>
              </div>

              {/* RIGHT annotations */}
              <div className="hidden md:flex flex-col justify-center gap-12 lg:gap-16 items-start pl-8 lg:pl-14 h-full py-10">
                {[
                  { text: "Fast-Absorbing", sub: "Lightweight texture" },
                  { text: "SPF Protection", sub: "Daily UV defense" },
                  { text: "Perfect for\nDaily Use", sub: "30g travel-ready size" },
                ].map(({ text, sub }) => (
                  <div key={text} className="flex flex-col items-start gap-2">
                    <div className="flex items-center gap-2 mt-0.5">
                      <div className="w-2 h-2 rounded-full bg-[#7a8575] flex-shrink-0" />
                      <div className="w-16 lg:w-28 h-px bg-neutral-300/80" />
                    </div>
                    <span className="text-[13px] sm:text-[14px] font-semibold text-neutral-800 leading-snug whitespace-pre-line">
                      {text}
                    </span>
                    <span className="text-[11px] text-neutral-400">{sub}</span>
                  </div>
                ))}
              </div>

              {/* Mobile labels — pill tags below image */}
              <div className="md:hidden mt-6 flex flex-wrap justify-center gap-2">
                {["Radiant Formula", "Fast-Absorbing", "No Greasiness", "No White Cast", "SPF Protection", "Daily Use"].map((l) => (
                  <span key={l} className="px-3 py-1.5 rounded-full bg-white/70 border border-neutral-200 text-[11px] font-medium text-neutral-700">
                    {l}
                  </span>
                ))}
              </div>

            </div>

            {/* Bottom CTA row — no box, just inline */}
            <div className="mt-12 sm:mt-16 flex flex-wrap items-center gap-4">
              <a
                href="#products"
                className="px-7 py-3 rounded-full bg-[#7a8575] hover:bg-[#687363] text-white text-sm font-medium tracking-wide transition-all duration-200 shadow-sm hover:shadow-md active:scale-[0.98]"
              >
                Add to Wholesale Cart
              </a>
              <a
                href="#contact"
                className="px-7 py-3 rounded-full border border-neutral-400/60 text-sm font-medium text-neutral-700 hover:bg-neutral-100 transition-all duration-200 active:scale-[0.98]"
              >
                Bulk Inquiry
              </a>
              <div className="ml-auto hidden sm:flex flex-wrap gap-2">
                {["FBA Ready", "LOA Included", "Net Wt. 30g"].map((tag) => (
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
