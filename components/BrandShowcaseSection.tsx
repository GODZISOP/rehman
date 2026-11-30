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
            PART 3: Product Spotlight — "Meet Relief Sun" annotation card style
            ======================================================== */}
        <ScrollReveal direction="up" delay={100}>
          <div className="relative w-full">

            {/* Section Label */}
            <div className="mb-8 flex items-center gap-3">
              <span className="w-6 h-px bg-neutral-400" />
              <span className="text-[11px] font-bold uppercase tracking-widest text-neutral-500">Featured Product Spotlight</span>
            </div>

            {/* Main Spotlight Card */}
            <div className="relative w-full rounded-[32px] bg-gradient-to-br from-[#f5f3ef] via-[#f9f7f4] to-[#eceae5] border border-white/70 shadow-2xl overflow-hidden">
              
              {/* Subtle inner glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-transparent pointer-events-none" />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 min-h-[480px] sm:min-h-[560px]">

                {/* ---- LEFT SIDE: Text block ---- */}
                <div className="lg:col-span-4 flex flex-col justify-center px-8 sm:px-10 lg:px-12 py-10 lg:py-14">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#7a8575] mb-3 block">
                    Authorized Distributor • Amazon FBA Ready
                  </span>
                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-neutral-900 leading-[1.1]">
                    Meet Relief Sun<br />
                    <span className="font-light italic text-neutral-500">Aqua-Fresh</span>
                  </h3>
                  <p className="mt-4 text-neutral-600 text-xs sm:text-[13px] leading-relaxed max-w-[280px]">
                    Relief Sun Aqua-Fresh offers lightweight, non-greasy UV protection with rice seed water and panthenol — now available for wholesale through Rehman Global Trading LLC.
                  </p>

                  {/* Feature Badges */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {["SPF 50+ PA++++", "Rice Seed Water", "Panthenol"].map((tag) => (
                      <span key={tag} className="px-3 py-1 rounded-full bg-white/80 border border-neutral-200 text-[11px] font-medium text-neutral-700 shadow-sm">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* CTAs */}
                  <div className="mt-8 flex flex-wrap gap-3">
                    <a
                      href="#products"
                      className="px-5 py-2.5 rounded-full bg-[#7a8575] hover:bg-[#687363] text-white text-xs font-medium tracking-wide transition-all duration-200 shadow-sm hover:shadow active:scale-[0.98]"
                    >
                      Add to Wholesale Cart
                    </a>
                    <a
                      href="#contact"
                      className="px-5 py-2.5 rounded-full border border-neutral-300 text-xs font-medium text-neutral-700 hover:bg-white transition-all duration-200 hover:shadow-sm active:scale-[0.98]"
                    >
                      Bulk Inquiry
                    </a>
                  </div>
                </div>

                {/* ---- CENTER: Product Image with radiating annotations ---- */}
                <div className="lg:col-span-5 relative flex items-center justify-center py-10 lg:py-0">
                  
                  {/* Soft radial glow behind product */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-white/60 blur-3xl" />
                  </div>

                  {/* Product image */}
                  <div className="relative z-10 w-[160px] sm:w-[200px] lg:w-[220px] aspect-[9/16] drop-shadow-2xl">
                    <Image
                      src="/showcase/relief-sun-ref.png"
                      alt="Relief Sun Aqua-Fresh UV Protection"
                      fill
                      sizes="220px"
                      className="object-contain"
                      priority
                    />
                  </div>

                  {/* ---- ANNOTATION CALLOUT LABELS (positioned around the product) ---- */}

                  {/* Top-left annotation */}
                  <div className="absolute top-[14%] left-[4%] flex items-center gap-2 group">
                    <div className="flex flex-col items-end">
                      <span className="text-[10px] sm:text-[11px] font-semibold text-neutral-800 leading-tight text-right max-w-[110px]">
                        Hydrating &amp; Calming<br />UV Defense
                      </span>
                      <div className="mt-1 flex items-center gap-1 self-end">
                        <div className="w-8 sm:w-12 h-px bg-neutral-400/60" />
                        <div className="w-1.5 h-1.5 rounded-full bg-[#7a8575] flex-shrink-0" />
                      </div>
                    </div>
                  </div>

                  {/* Top-right annotation */}
                  <div className="absolute top-[14%] right-[4%] flex items-center gap-2 group">
                    <div className="flex flex-col items-start">
                      <div className="mb-1 flex items-center gap-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#7a8575] flex-shrink-0" />
                        <div className="w-8 sm:w-12 h-px bg-neutral-400/60" />
                      </div>
                      <span className="text-[10px] sm:text-[11px] font-semibold text-neutral-800 leading-tight max-w-[100px]">
                        Fast-Absorbing
                      </span>
                    </div>
                  </div>

                  {/* Mid-left annotation */}
                  <div className="absolute top-[42%] left-[2%] flex items-center gap-2">
                    <div className="flex flex-col items-end">
                      <span className="text-[10px] sm:text-[11px] font-semibold text-neutral-800 leading-tight text-right max-w-[90px]">
                        No Greasiness
                      </span>
                      <div className="mt-1 flex items-center gap-1 self-end">
                        <div className="w-10 sm:w-14 h-px bg-neutral-400/60" />
                        <div className="w-1.5 h-1.5 rounded-full bg-[#7a8575] flex-shrink-0" />
                      </div>
                    </div>
                  </div>

                  {/* Mid-right annotation */}
                  <div className="absolute top-[42%] right-[2%] flex items-center gap-2">
                    <div className="flex flex-col items-start">
                      <div className="mb-1 flex items-center gap-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#7a8575] flex-shrink-0" />
                        <div className="w-10 sm:w-14 h-px bg-neutral-400/60" />
                      </div>
                      <span className="text-[10px] sm:text-[11px] font-semibold text-neutral-800 leading-tight max-w-[90px]">
                        Lightweight<br />Texture
                      </span>
                    </div>
                  </div>

                  {/* Bottom-left annotation */}
                  <div className="absolute bottom-[16%] left-[4%] flex items-center gap-2">
                    <div className="flex flex-col items-end">
                      <span className="text-[10px] sm:text-[11px] font-semibold text-neutral-800 leading-tight text-right max-w-[90px]">
                        No White Cast
                      </span>
                      <div className="mt-1 flex items-center gap-1 self-end">
                        <div className="w-8 sm:w-12 h-px bg-neutral-400/60" />
                        <div className="w-1.5 h-1.5 rounded-full bg-[#7a8575] flex-shrink-0" />
                      </div>
                    </div>
                  </div>

                  {/* Bottom-right annotation */}
                  <div className="absolute bottom-[16%] right-[4%] flex items-center gap-2">
                    <div className="flex flex-col items-start">
                      <div className="mb-1 flex items-center gap-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#7a8575] flex-shrink-0" />
                        <div className="w-8 sm:w-12 h-px bg-neutral-400/60" />
                      </div>
                      <span className="text-[10px] sm:text-[11px] font-semibold text-neutral-800 leading-tight max-w-[100px]">
                        Perfect for<br />Daily Use
                      </span>
                    </div>
                  </div>

                </div>

                {/* ---- RIGHT SIDE: Stats / wholesale specs ---- */}
                <div className="lg:col-span-3 flex flex-col justify-center px-6 sm:px-8 lg:px-10 py-10 lg:py-14 border-t lg:border-t-0 lg:border-l border-white/60">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-5 block">
                    Wholesale Specs
                  </span>
                  <div className="flex flex-col gap-5">
                    {[
                      { label: "MOQ", value: "12 Units" },
                      { label: "Margin", value: "38–52%" },
                      { label: "Dispatch", value: "72 hrs" },
                      { label: "FBA Ready", value: "Yes" },
                      { label: "LOA", value: "Included" },
                      { label: "ASIN", value: "Available" },
                    ].map(({ label, value }) => (
                      <div key={label} className="flex items-baseline justify-between gap-2 border-b border-neutral-200/70 pb-3">
                        <span className="text-[11px] text-neutral-500 font-medium">{label}</span>
                        <span className="text-[13px] font-semibold text-neutral-900">{value}</span>
                      </div>
                    ))}
                  </div>

                  <a
                    href="#contact"
                    className="mt-7 inline-flex items-center gap-1.5 text-xs font-medium text-[#7a8575] hover:text-[#687363] underline underline-offset-4 transition-colors"
                  >
                    Request Full Catalog
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>

              </div>
            </div>

          </div>
        </ScrollReveal>

      </div>

    </section>
  );
}
