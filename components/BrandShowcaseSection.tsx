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
            PART 3: Bottom Block with Giant "new" Watermark Typography
            ======================================================== */}
        <div className="relative pt-6 sm:pt-10">
          
          {/* Giant Artistic Watermark Serif Typography " n e w " */}
          <div className="absolute -top-12 sm:-top-20 lg:-top-28 left-0 w-full flex justify-between select-none pointer-events-none opacity-30 sm:opacity-40 z-0">
            <span className="font-serif italic text-[110px] sm:text-[180px] md:text-[230px] lg:text-[290px] text-[#9ba896] leading-none">
              n
            </span>
            <span className="font-serif italic text-[110px] sm:text-[180px] md:text-[230px] lg:text-[290px] text-[#9ba896] leading-none">
              e
            </span>
            <span className="font-serif italic text-[110px] sm:text-[180px] md:text-[230px] lg:text-[290px] text-[#9ba896] leading-none">
              w
            </span>
          </div>

          <div className="relative z-10 flex flex-col gap-10 sm:gap-14">
            
            {/* Top Sub-Row: Heading on Left, Trio Pastel Bottles on Right */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              <ScrollReveal direction="left" className="lg:col-span-5 flex flex-col">
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight text-neutral-900 leading-snug">
                  All-in-One <br />
                  Skincare Complex
                </h3>
                <p className="mt-4 text-neutral-600 text-xs sm:text-sm leading-relaxed max-w-md">
                  Multifunctional line distributed by Rehman Global Trading LLC, designed to simplify replenishment without compromising margins.
                </p>
              </ScrollReveal>

              <ScrollReveal direction="right" delay={100} className="lg:col-span-7 flex justify-end">
                <div className="relative w-full max-w-[560px] aspect-[16/9] rounded-3xl overflow-hidden shadow-2xl bg-neutral-200/60 border border-white/50 group transition-transform duration-500 hover:-translate-y-1">
                  <Image
                    src="/showcase/collection.jpg"
                    alt="Sage Tri-Balancing Pastel Set"
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute bottom-4 right-4 px-3 py-1 rounded-full bg-white/85 backdrop-blur-md text-[11px] font-semibold text-neutral-800 shadow-sm">
                    Ceramide Trio Collection
                  </div>
                </div>
              </ScrollReveal>

            </div>

            {/* Bottom Sub-Row: Quad Amber Bottles on Left, Paragraph + CTA on Right */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              <ScrollReveal direction="left" delay={150} className="lg:col-span-6 flex justify-start">
                <div className="relative w-full max-w-[520px] aspect-[16/9] rounded-3xl overflow-hidden shadow-xl bg-neutral-200/60 border border-white/50 group transition-transform duration-500 hover:-translate-y-1">
                  <Image
                    src="/showcase/bottles-row.jpg"
                    alt="Sage Quad Essential Infusions"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </ScrollReveal>

              <ScrollReveal direction="right" delay={200} className="lg:col-span-6 flex flex-col items-start max-w-lg lg:pl-6">
                <p className="text-neutral-600 text-xs sm:text-sm leading-relaxed">
                  Each formula combines hydration, barrier support, and skin-balancing ingredients to work in one effortless step. The collection focuses on smart minimalism — fewer products, more impact, and consistent care for healthy-looking skin.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <a
                    href="#products"
                    className="px-6 py-2.5 rounded-full bg-[#7a8575] hover:bg-[#687363] text-white text-xs sm:text-sm font-medium tracking-wide transition-all duration-200 shadow-sm hover:shadow active:scale-[0.98]"
                  >
                    Explore Full Line
                  </a>
                  <a
                    href="#contact"
                    className="text-xs sm:text-sm font-medium text-neutral-800 hover:text-neutral-950 inline-flex items-center gap-1.5 underline underline-offset-4"
                  >
                    <span>Wholesale Inquiries</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </ScrollReveal>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
