"use client";

import Image from "next/image";
import {
  ArrowUpRight,
  ShieldCheck,
  Truck,
  CheckCircle2,
  Star,
  Sparkles,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import BrandTicker from "@/components/BrandTicker";
import BrandShowcaseSection from "@/components/BrandShowcaseSection";
import ProductShowcaseSection from "@/components/ProductShowcaseSection";
import FbaSection from "@/components/FbaSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import MobileQuickBar from "@/components/MobileQuickBar";
import ScrollReveal from "@/components/ScrollReveal";

export default function Home() {
  return (
    <div className="w-full min-h-screen bg-[#eeeae3] selection:bg-neutral-900 selection:text-white pb-16 lg:pb-0">
      
      {/* SECTION 1: HERO SECTION */}
      <section className="relative w-full min-h-screen overflow-hidden bg-[#dedad3] flex flex-col justify-between">
        
        {/* Background Image: edge-to-edge full width with smooth scaling */}
        <div className="absolute inset-0 pointer-events-none select-none z-0">
          <Image
            src="/hero-bg.jpg"
            alt="Amazon Brand Distribution & Logistics - Rehman Global Trading LLC"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[72%_center] sm:object-[68%_center] md:object-[62%_center] lg:object-[60%_center]"
          />
          {/* Subtle gradient overlays for crystal-clear readability and editorial balance */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#ece9e4]/95 via-[#ece9e4]/85 sm:via-[#ece9e4]/65 to-transparent w-full md:w-[75%] lg:w-[62%]" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-white/30 lg:hidden" />
        </div>

        {/* Top Header / Navigation Bar with Working Links, Cart Button, and Logo */}
        <Navbar />

        {/* Main Hero Content Area */}
        <div className="relative z-10 w-full px-6 sm:px-10 md:px-14 lg:px-20 py-8 sm:py-14 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center flex-1">
          
          {/* Left Column: Bold Typography & CTAs with entrance animations */}
          <div className="lg:col-span-7 xl:col-span-6 flex flex-col items-start max-w-2xl">
            {/* Top Tag Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#dfd9ce]/90 border border-neutral-300/70 text-[11px] font-bold text-neutral-800 uppercase tracking-wider mb-5 shadow-sm backdrop-blur-sm animate-fade-in">
              <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
              <span>Rehman Global Trading LLC • Amazon Brand Distributor</span>
            </div>

            {/* Main Headline - Bold, condensed editorial typography */}
            <h1 className="text-[38px] sm:text-[54px] md:text-[64px] xl:text-[76px] font-black tracking-tight leading-[0.96] text-neutral-900 uppercase">
              DISTRIBUTION
              <span className="block text-neutral-800">FOR HIGH VELOCITY,</span>
              <span className="block text-neutral-700">SCALE &amp; PROFIT</span>
              <span className="block text-neutral-500">ON AMAZON</span>
            </h1>

            {/* Subtitle / Paragraph */}
            <p className="mt-5 sm:mt-6 text-sm sm:text-base text-neutral-700/95 leading-relaxed max-w-lg font-normal">
              Direct manufacturer allocations, verified brand authorizations (LOAs), commercial invoices for 100% ungating, and automated FBA prep to scale your Amazon marketplace catalog.
            </p>

            {/* CTAs */}
            <div className="mt-7 sm:mt-10 flex flex-wrap items-center gap-3.5 sm:gap-4">
              {/* Primary Dark Button with Circular Arrow Pill */}
              <a
                href="#products"
                className="group px-7 py-3.5 rounded-full bg-[#3d4537] hover:bg-[#2c3327] text-white text-xs sm:text-sm font-semibold tracking-wide shadow-lg inline-flex items-center gap-3 transition-all duration-200 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>View Brand Catalog</span>
                <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="w-3.5 h-3.5 text-white" />
                </span>
              </a>

              {/* Secondary Clean Pill Button */}
              <a
                href="#contact"
                className="px-7 py-3.5 rounded-full bg-white/85 hover:bg-white text-neutral-800 text-xs sm:text-sm font-semibold tracking-wide border border-white/90 shadow-sm backdrop-blur-md transition-all duration-200 hover:shadow hover:-translate-y-0.5 active:translate-y-0"
              >
                Request Ungating Pack
              </a>
            </div>
          </div>

          {/* Right Column: Floating Frosted Cards with subtle continuous floating animations */}
          <div className="lg:col-span-5 xl:col-span-6 flex flex-col items-end gap-3.5 sm:gap-4 w-full">
            
            {/* Card 1: Fast Delivery / FBA Fulfillment */}
            <div className="w-full sm:w-[320px] md:w-[340px] p-4 rounded-2xl sm:rounded-3xl bg-white/80 hover:bg-white/95 backdrop-blur-xl border border-white/90 shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1 animate-float-slow">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-neutral-100 flex items-center justify-center text-neutral-800 flex-shrink-0 shadow-inner">
                  <Truck className="w-5 h-5 text-neutral-700" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-bold text-neutral-900 leading-snug">
                    Express FBA Dispatch
                  </h3>
                  <p className="text-xs text-neutral-500 font-medium truncate mt-0.5">
                    Direct shipping to Amazon AWD &amp; FCs
                  </p>
                </div>
              </div>
            </div>

            {/* Card 2: 100% Brand Authorization & Ungating */}
            <div className="w-full sm:w-[320px] md:w-[340px] p-4 rounded-2xl sm:rounded-3xl bg-white/80 hover:bg-white/95 backdrop-blur-xl border border-white/90 shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1 animate-float-delayed">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-neutral-100 flex items-center justify-center text-neutral-800 flex-shrink-0 shadow-inner">
                  <ShieldCheck className="w-5 h-5 text-neutral-700" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-bold text-neutral-900 leading-snug">
                    Guaranteed Brand Ungating
                  </h3>
                  <p className="text-xs text-neutral-500 font-medium truncate mt-0.5">
                    Direct brand invoices &amp; valid LOAs
                  </p>
                </div>
              </div>
            </div>

            {/* Card 3: 100% Authentic Products / Direct Manufacturer */}
            <div className="w-full sm:w-[320px] md:w-[340px] p-4 rounded-2xl sm:rounded-3xl bg-white/80 hover:bg-white/95 backdrop-blur-xl border border-white/90 shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1 animate-float-fast">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-neutral-100 flex items-center justify-center text-neutral-800 flex-shrink-0 shadow-inner">
                  <CheckCircle2 className="w-5 h-5 text-neutral-700" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-bold text-neutral-900 leading-snug">
                    100% Authentic Inventory
                  </h3>
                  <p className="text-xs text-neutral-500 font-medium truncate mt-0.5">
                    Direct from licensed brand manufacturers
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Footer Area inside the Hero: Bottom Indicators & Social Proof Pill */}
        <div className="relative z-20 w-full px-6 sm:px-10 md:px-14 lg:px-20 pb-6 sm:pb-8 flex flex-col-reverse sm:flex-row items-center justify-between gap-4">
          
          {/* Subtle Slider / Pagination Indicators matching the bottom center */}
          <div className="flex items-center gap-2 py-1">
            <span className="w-8 h-1 rounded-full bg-neutral-800 shadow-sm" />
            <span className="w-2.5 h-1 rounded-full bg-neutral-400/60" />
            <span className="w-2.5 h-1 rounded-full bg-neutral-400/60" />
            <span className="w-2.5 h-1 rounded-full bg-neutral-400/60" />
          </div>

          {/* Social Proof Badge matching bottom right of the reference image */}
          <div className="px-4 py-2.5 rounded-full bg-white/85 backdrop-blur-xl border border-white/90 shadow-lg flex items-center gap-3.5">
            {/* Overlapping Seller Avatars */}
            <div className="flex -space-x-2.5 overflow-hidden">
              <img
                className="inline-block h-8 w-8 rounded-full ring-2 ring-white object-cover"
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=faces"
                alt="Seller partner"
              />
              <img
                className="inline-block h-8 w-8 rounded-full ring-2 ring-white object-cover"
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=faces"
                alt="Seller partner"
              />
              <img
                className="inline-block h-8 w-8 rounded-full ring-2 ring-white object-cover"
                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=faces"
                alt="Seller partner"
              />
            </div>

            {/* Metrics */}
            <div className="text-left">
              <div className="text-xs font-bold text-neutral-900 leading-tight">
                2,400+ Active Sellers
              </div>
              <div className="flex items-center gap-1 mt-0.5">
                <span className="text-[11px] font-semibold text-neutral-700">4.9</span>
                <div className="flex items-center text-amber-500">
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                </div>
              </div>
            </div>
          </div>

        </div>

      </section>

      {/* LUXURY INFINITE MARQUEE TICKER */}
      <BrandTicker />

      {/* SECTION 2: EDITORIAL BRAND & SAGE SHOWCASE (With ScrollReveal Entrance) */}
      <BrandShowcaseSection />

      {/* SECTION 3: CATEGORY CARDS, BARE. BESTSELLER BANNER & WHOLESALE CATALOG */}
      <ProductShowcaseSection />

      {/* SECTION 4: AMAZON FBA PREP & BRAND UNGATING INFRASTRUCTURE */}
      <FbaSection />

      {/* SECTION 5: CONTACT & WHOLESALE ACCOUNT APPLICATION */}
      <ContactSection />

      {/* FOOTER */}
      <Footer />

      {/* MOBILE STICKY FLOATING QUICK ACTION BAR */}
      <MobileQuickBar />

    </div>
  );
}
