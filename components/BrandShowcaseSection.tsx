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
            PART 3: Product Spotlight — Clean centered annotation card
            ======================================================== */}
        <ScrollReveal direction="up" delay={100}>
          <div className="relative w-full">

            {/* Section Label */}
            <div className="mb-8 flex items-center gap-3">
              <span className="w-6 h-px bg-neutral-400" />
              <span className="text-[11px] font-bold uppercase tracking-widest text-neutral-500">Featured Product Spotlight</span>
            </div>

            {/* Main Spotlight Card — full width, tall, centered product */}
            <div className="relative w-full rounded-[32px] bg-[#f8f7f3] border border-white/80 shadow-xl overflow-hidden px-6 sm:px-10 py-14 sm:py-20">

              {/* Top heading — centered above card */}
              <div className="text-center mb-10 sm:mb-14">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#7a8575] mb-2 block">
                  Authorized Distributor • Amazon FBA Ready
                </span>
                <h3 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-neutral-900 leading-tight">
                  Meet Relief Sun
                </h3>
                <p className="text-xl sm:text-2xl font-light italic text-neutral-400 mt-1">Aqua-Fresh</p>
                <p className="mt-4 text-neutral-500 text-sm max-w-sm mx-auto leading-relaxed">
                  Lightweight, non-greasy UV protection with rice seed water &amp; panthenol. Available wholesale through Rehman Global Trading LLC.
                </p>
              </div>

              {/* Annotation layout — 3 columns: left labels | product | right labels */}
              <div className="grid grid-cols-1 md:grid-cols-[1fr_280px_1fr] lg:grid-cols-[1fr_320px_1fr] gap-0 items-center max-w-5xl mx-auto">

                {/* LEFT annotations */}
                <div className="hidden md:flex flex-col gap-10 items-end pr-6 lg:pr-10">
                  {/* Label 1 */}
                  <div className="flex flex-col items-end gap-1.5">
                    <span className="text-[12px] sm:text-[13px] font-semibold text-neutral-800 text-right leading-snug">
                      Hydrating &amp; Calming<br />UV Defense
                    </span>
                    <div className="flex items-center gap-2 self-end">
                      <div className="w-12 lg:w-20 h-px bg-neutral-300" />
                      <div className="w-2 h-2 rounded-full bg-[#7a8575]" />
                    </div>
                  </div>
                  {/* Label 2 */}
                  <div className="flex flex-col items-end gap-1.5">
                    <span className="text-[12px] sm:text-[13px] font-semibold text-neutral-800 text-right leading-snug">
                      No Greasiness
                    </span>
                    <div className="flex items-center gap-2 self-end">
                      <div className="w-12 lg:w-20 h-px bg-neutral-300" />
                      <div className="w-2 h-2 rounded-full bg-[#7a8575]" />
                    </div>
                  </div>
                  {/* Label 3 */}
                  <div className="flex flex-col items-end gap-1.5">
                    <span className="text-[12px] sm:text-[13px] font-semibold text-neutral-800 text-right leading-snug">
                      No White Cast
                    </span>
                    <div className="flex items-center gap-2 self-end">
                      <div className="w-12 lg:w-20 h-px bg-neutral-300" />
                      <div className="w-2 h-2 rounded-full bg-[#7a8575]" />
                    </div>
                  </div>
                </div>

                {/* CENTER — product image */}
                <div className="flex justify-center items-center relative py-6 md:py-0">
                  {/* soft circular glow */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-56 h-56 sm:w-72 sm:h-72 rounded-full bg-white/70 blur-2xl" />
                  </div>
                  <div className="relative z-10 w-40 sm:w-52 md:w-60 lg:w-72 aspect-[3/5] drop-shadow-2xl">
                    <Image
                      src="/products/studio/item-2.jpg"
                      alt="Featured wholesale product"
                      fill
                      sizes="(max-width: 768px) 160px, 288px"
                      className="object-contain"
                      priority
                    />
                  </div>
                </div>

                {/* RIGHT annotations */}
                <div className="hidden md:flex flex-col gap-10 items-start pl-6 lg:pl-10">
                  {/* Label 4 */}
                  <div className="flex flex-col items-start gap-1.5">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-[#7a8575]" />
                      <div className="w-12 lg:w-20 h-px bg-neutral-300" />
                    </div>
                    <span className="text-[12px] sm:text-[13px] font-semibold text-neutral-800 leading-snug">
                      Fast-Absorbing
                    </span>
                  </div>
                  {/* Label 5 */}
                  <div className="flex flex-col items-start gap-1.5">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-[#7a8575]" />
                      <div className="w-12 lg:w-20 h-px bg-neutral-300" />
                    </div>
                    <span className="text-[12px] sm:text-[13px] font-semibold text-neutral-800 leading-snug">
                      Lightweight Texture
                    </span>
                  </div>
                  {/* Label 6 */}
                  <div className="flex flex-col items-start gap-1.5">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-[#7a8575]" />
                      <div className="w-12 lg:w-20 h-px bg-neutral-300" />
                    </div>
                    <span className="text-[12px] sm:text-[13px] font-semibold text-neutral-800 leading-snug">
                      Perfect for Daily Use
                    </span>
                  </div>
                </div>

                {/* Mobile: show all labels stacked below on small screens */}
                <div className="md:hidden col-span-1 mt-6 flex flex-wrap justify-center gap-3">
                  {["Hydrating &amp; UV Defense", "Fast-Absorbing", "No Greasiness", "Lightweight Texture", "No White Cast", "Perfect for Daily Use"].map((l) => (
                    <span key={l} className="px-3 py-1 rounded-full bg-white border border-neutral-200 text-[11px] font-medium text-neutral-700 shadow-sm" dangerouslySetInnerHTML={{ __html: l }} />
                  ))}
                </div>

              </div>

              {/* Bottom badges + CTA */}
              <div className="mt-12 sm:mt-16 flex flex-col items-center gap-5">
                <div className="flex flex-wrap justify-center gap-2">
                  {["SPF 50+ PA++++", "Rice Seed Water", "Panthenol", "FBA Ready", "LOA Included"].map((tag) => (
                    <span key={tag} className="px-4 py-1.5 rounded-full bg-white border border-neutral-200/80 text-[11px] font-medium text-neutral-600 shadow-sm">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap justify-center gap-3 mt-2">
                  <a
                    href="#products"
                    className="px-7 py-3 rounded-full bg-[#7a8575] hover:bg-[#687363] text-white text-xs font-medium tracking-wide transition-all duration-200 shadow-sm hover:shadow-md active:scale-[0.98]"
                  >
                    Add to Wholesale Cart
                  </a>
                  <a
                    href="#contact"
                    className="px-7 py-3 rounded-full border border-neutral-300 bg-white/60 text-xs font-medium text-neutral-700 hover:bg-white transition-all duration-200 hover:shadow-sm active:scale-[0.98]"
                  >
                    Bulk Inquiry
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
