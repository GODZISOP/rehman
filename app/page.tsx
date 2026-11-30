"use client";

import Image from "next/image";
import {
  ArrowUpRight,
  ShieldCheck,
  Truck,
  CheckCircle2,
  Star,
  Sparkles,
  Zap,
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
import KineticHeroTitle from "@/components/KineticHeroTitle";

export default function Home() {
  return (
    <div className="w-full min-h-screen bg-[#eeeae3] selection:bg-neutral-900 selection:text-white pb-16 lg:pb-0 relative overflow-x-hidden">
      
      {/* Ambient Pulsing Lighting Orbs for depth */}
      <div className="absolute top-20 left-10 w-96 h-96 rounded-full bg-amber-400/15 blur-[120px] pointer-events-none animate-ambient-orb" />
      <div className="absolute top-96 right-10 w-96 h-96 rounded-full bg-emerald-500/10 blur-[130px] pointer-events-none animate-ambient-orb" />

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
            className="object-cover object-[72%_center] sm:object-[68%_center] md:object-[62%_center] lg:object-[60%_center] transition-transform duration-1000 hover:scale-105"
          />
          {/* Subtle gradient overlays for crystal-clear readability and editorial balance */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#ece9e4]/95 via-[#ece9e4]/85 sm:via-[#ece9e4]/65 to-transparent w-full md:w-[75%] lg:w-[62%]" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-white/30 lg:hidden" />
        </div>

        {/* Top Header / Navigation Bar with Working Links, Cart Button, and Logo */}
        <Navbar />

        {/* Main Hero Content Area */}
        <div className="relative z-10 w-full px-6 sm:px-10 md:px-14 lg:px-20 py-8 sm:py-14 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center flex-1">
          
          {/* Left Column: Kinetic Animated Typography & CTAs */}
          <div className="lg:col-span-7 xl:col-span-6 flex flex-col items-start max-w-2xl">
            {/* Top Tag Pill with Pulsing Live Dot */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#dfd9ce]/95 border border-neutral-300/80 text-[11px] font-bold text-neutral-800 uppercase tracking-wider mb-5 shadow-sm backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600" />
              </span>
              <span>Rehman Global Trading LLC • Authorized Amazon Distributor</span>
            </div>

            {/* Kinetic Animated Headline with dynamic flipping text & metallic shimmer */}
            <KineticHeroTitle />

            {/* Subtitle / Paragraph */}
            <p className="mt-5 sm:mt-6 text-sm sm:text-base text-neutral-700/95 leading-relaxed max-w-lg font-normal">
              Direct manufacturer allocations, verified brand authorizations (LOAs), commercial invoices for 100% ungating, and automated FBA prep to scale your Amazon marketplace catalog.
            </p>

            {/* CTAs with Shine Beam Sweep Animation */}
            <div className="mt-7 sm:mt-10 flex flex-wrap items-center gap-3.5 sm:gap-4">
              {/* Primary Dark Button with Circular Arrow Pill & Shine Sweep */}
              <a
                href="#products"
                className="shine-button group px-7 py-3.5 rounded-full bg-[#3d4537] hover:bg-[#2c3327] text-white text-xs sm:text-sm font-semibold tracking-wide shadow-lg inline-flex items-center gap-3 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 active:translate-y-0"
              >
                <span>View Brand Catalog</span>
                <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">
                  <ArrowUpRight className="w-3.5 h-3.5 text-white" />
                </span>
              </a>

              {/* Secondary Clean Pill Button */}
              <a
                href="#contact"
                className="px-7 py-3.5 rounded-full bg-white/90 hover:bg-white text-neutral-800 text-xs sm:text-sm font-semibold tracking-wide border border-white/90 shadow-sm backdrop-blur-md transition-all duration-300 hover:shadow-md hover:-translate-y-1 active:translate-y-0"
              >
                Request Ungating Pack
              </a>
            </div>
          </div>

          {/* Right Column: Floating Frosted Cards with Continuous Smooth Movement */}
          <div className="lg:col-span-5 xl:col-span-6 flex flex-col items-end gap-3.5 sm:gap-4 w-full">
            
            {/* Card 1: Fast Delivery / FBA Fulfillment */}
            <div className="w-full sm:w-[320px] md:w-[340px] p-4 rounded-2xl sm:rounded-3xl bg-white/85 hover:bg-white backdrop-blur-xl border border-white/95 shadow-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-1.5 animate-float-slow group cursor-pointer">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-amber-50 group-hover:bg-amber-100 flex items-center justify-center text-amber-700 flex-shrink-0 shadow-inner transition-colors">
                  <Truck className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-neutral-900 leading-snug">
                      Express FBA Dispatch
                    </h3>
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  </div>
                  <p className="text-xs text-neutral-500 font-medium truncate mt-0.5">
                    Direct shipping to Amazon AWD &amp; FCs
                  </p>
                </div>
              </div>
            </div>

            {/* Card 2: 100% Brand Authorization & Ungating */}
            <div className="w-full sm:w-[320px] md:w-[340px] p-4 rounded-2xl sm:rounded-3xl bg-white/85 hover:bg-white backdrop-blur-xl border border-white/95 shadow-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-1.5 animate-float-delayed group cursor-pointer">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 group-hover:bg-emerald-100 flex items-center justify-center text-emerald-700 flex-shrink-0 shadow-inner transition-colors">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-neutral-900 leading-snug">
                      Guaranteed Brand Ungating
                    </h3>
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
                      100% Pass
                    </span>
                  </div>
                  <p className="text-xs text-neutral-500 font-medium truncate mt-0.5">
                    Direct brand invoices &amp; valid LOAs
                  </p>
                </div>
              </div>
            </div>

            {/* Card 3: 100% Authentic Products / Direct Manufacturer */}
            <div className="w-full sm:w-[320px] md:w-[340px] p-4 rounded-2xl sm:rounded-3xl bg-white/85 hover:bg-white backdrop-blur-xl border border-white/95 shadow-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-1.5 animate-float-fast group cursor-pointer">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 group-hover:bg-blue-100 flex items-center justify-center text-blue-700 flex-shrink-0 shadow-inner transition-colors">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-neutral-900 leading-snug">
                      100% Authentic Inventory
                    </h3>
                    <span className="text-[10px] font-bold text-amber-600">
                      Tier-1
                    </span>
                  </div>
                  <p className="text-xs text-neutral-500 font-medium truncate mt-0.5">
                    Direct from licensed brand factories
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
            <span className="w-8 h-1.5 rounded-full bg-neutral-900 shadow-sm" />
            <span className="w-2.5 h-1.5 rounded-full bg-neutral-400/60" />
            <span className="w-2.5 h-1.5 rounded-full bg-neutral-400/60" />
            <span className="w-2.5 h-1.5 rounded-full bg-neutral-400/60" />
          </div>

          {/* Social Proof Badge matching bottom right with interactive scale */}
          <div className="px-4 py-2.5 rounded-full bg-white/90 backdrop-blur-xl border border-white/90 shadow-lg flex items-center gap-3.5 transition-transform hover:scale-105 cursor-default">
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
