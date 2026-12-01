"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  ShieldCheck,
  Truck,
  CheckCircle2,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import BrandTicker from "@/components/BrandTicker";
import BrandShowcaseSection from "@/components/BrandShowcaseSection";
import ProductShowcaseSection from "@/components/ProductShowcaseSection";
import FbaSection from "@/components/FbaSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import MobileQuickBar from "@/components/MobileQuickBar";
import KineticHeroTitle from "@/components/KineticHeroTitle";
import AdminPanel from "@/admin/AdminPanel";
import { useSiteConfig } from "@/context/SiteConfigContext";

function checkIsAdminHashOrQuery() {
  if (typeof window === "undefined") return false;
  const params = new URLSearchParams(window.location.search);
  const hash = window.location.hash.toLowerCase();
  return (
    hash.startsWith("#admin") ||
    hash.startsWith("#/admin") ||
    params.has("admin")
  );
}

export default function Home() {
  const { config, refresh } = useSiteConfig();
  const [isAdminHash, setIsAdminHash] = useState(false);

  useEffect(() => {
    setIsAdminHash(checkIsAdminHashOrQuery());
    const onRoute = () => setIsAdminHash(checkIsAdminHashOrQuery());
    window.addEventListener("hashchange", onRoute);
    window.addEventListener("popstate", onRoute);
    return () => {
      window.removeEventListener("hashchange", onRoute);
      window.removeEventListener("popstate", onRoute);
    };
  }, []);

  if (isAdminHash) {
    return (
      <AdminPanel
        onExitAdmin={(targetSlug?: string) => {
          const nextUrl = targetSlug ? `/?site=${encodeURIComponent(targetSlug)}` : "/";
          window.history.pushState({}, "", nextUrl);
          setIsAdminHash(false);
          refresh();
          window.scrollTo({ top: 0 });
        }}
      />
    );
  }

  const pageBg = config.theme?.bgLight || "#eeeae3";
  const primaryBg = config.theme?.primaryNavy || "#3d4537";

  return (
    <div
      style={{ backgroundColor: pageBg }}
      className="w-full min-h-screen selection:bg-neutral-900 selection:text-white pb-24 lg:pb-0 relative overflow-x-hidden"
    >
      
      {/* Ambient Pulsing Lighting Orbs for depth */}
      <div className="absolute top-20 left-10 w-96 h-96 rounded-full bg-amber-400/15 blur-[120px] pointer-events-none animate-ambient-orb" />
      <div className="absolute top-96 right-10 w-96 h-96 rounded-full bg-emerald-500/10 blur-[130px] pointer-events-none animate-ambient-orb" />

      {/* SECTION 1: HERO SECTION */}
      <section className="relative w-full min-h-screen overflow-hidden bg-[#dedad3] flex flex-col justify-between">
        
        {/* Background Image: edge-to-edge full width with smooth scaling */}
        <div className="absolute inset-0 pointer-events-none select-none z-0">
          <Image
            src="/hero-bg.jpg"
            alt="Rehman Global Trading LLC - Wholesale Trade & E-Commerce"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[65%_center] sm:object-[62%_center] md:object-center transition-transform duration-1000 hover:scale-105"
          />
          {/* Subtle gradient overlays for crystal-clear readability without covering the RG box */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#ece9e4]/95 via-[#ece9e4]/80 sm:via-[#ece9e4]/60 to-transparent w-full md:w-[65%] lg:w-[54%]" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-white/30 lg:hidden" />
        </div>

        {/* Top Header / Navigation Bar with Working Links, Cart Button, and Logo */}
        <Navbar />

        {/* Main Hero Content Area */}
        <div className="relative z-10 w-full px-4 sm:px-10 md:px-14 lg:px-20 py-6 sm:py-14 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center flex-1">
          
          {/* Left Column: Kinetic Animated Typography & CTAs */}
          <div className="lg:col-span-7 xl:col-span-6 flex flex-col items-start max-w-2xl">
            {/* Top Tag Pill with Pulsing Live Dot */}
            <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-[#dfd9ce]/95 border border-neutral-300/80 text-[10px] sm:text-[11px] font-bold text-neutral-800 uppercase tracking-wider mb-4 sm:mb-5 shadow-sm backdrop-blur-md max-w-full truncate">
              <span className="relative flex h-2 w-2 flex-shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600" />
              </span>
              <span className="truncate">
                {config.eyebrowStandard || "Rehman Global Trading LLC • E-Commerce & Wholesale Trading"}
              </span>
            </div>

            {/* Kinetic Animated Headline */}
            <KineticHeroTitle />

            {/* Subtitle / Paragraph */}
            <p className="mt-4 sm:mt-6 text-xs sm:text-base text-neutral-700/95 leading-relaxed max-w-lg font-normal">
              {config.heroSubtitle ||
                "Rehman Global Trading LLC engages in wholesale trade, product sourcing, e-commerce, retail sales, private label branding, distribution, import, export, and general trading of consumer goods and other lawful products."}
            </p>

            {/* CTAs with Shine Beam Sweep Animation */}
            <div className="mt-6 sm:mt-10 flex flex-wrap items-center gap-3 sm:gap-4 w-full sm:w-auto">
              {/* Primary Dark Button with Circular Arrow Pill & Shine Sweep */}
              <a
                href="#products"
                style={{ backgroundColor: primaryBg }}
                className="shine-button group px-6 sm:px-7 py-3 sm:py-3.5 rounded-full hover:opacity-95 text-white text-xs sm:text-sm font-semibold tracking-wide shadow-lg inline-flex items-center justify-center gap-3 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 active:translate-y-0 w-full xs:w-auto text-center"
              >
                <span>View Product Focus</span>
                <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-white/20 flex items-center justify-center transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">
                  <ArrowUpRight className="w-3.5 h-3.5 text-white" />
                </span>
              </a>

              {/* Secondary Clean Pill Button */}
              <a
                href="#contact"
                className="px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-white/90 hover:bg-white text-neutral-800 text-xs sm:text-sm font-semibold tracking-wide border border-white/90 shadow-sm backdrop-blur-md transition-all duration-300 hover:shadow-md hover:-translate-y-1 active:translate-y-0 w-full xs:w-auto text-center"
              >
                Partner With Us
              </a>
            </div>
          </div>

          {/* Right Column: Floating Frosted Cards reflecting official business scope */}
          <div className="lg:col-span-5 xl:col-span-6 flex flex-col items-center sm:items-end gap-3 sm:gap-4 w-full">
            
            {/* Card 1: Wholesale Trade & Distribution */}
            <div className="w-full sm:w-[320px] md:w-[340px] p-3.5 sm:p-4 rounded-2xl sm:rounded-3xl bg-white/85 hover:bg-white backdrop-blur-xl border border-white/95 shadow-md sm:shadow-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-1.5 animate-float-slow group cursor-pointer">
              <div className="flex items-center gap-3 sm:gap-3.5">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-amber-50 group-hover:bg-amber-100 flex items-center justify-center text-amber-700 flex-shrink-0 shadow-inner transition-colors">
                  <Truck className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs sm:text-sm font-bold text-neutral-900 leading-snug">
                      {config.heroCards?.[0]?.title || "Wholesale Trade & Distribution"}
                    </h3>
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  </div>
                  <p className="text-[11px] sm:text-xs text-neutral-500 font-medium truncate mt-0.5">
                    {config.heroCards?.[0]?.subtitle || "Consumer goods & general trading"}
                  </p>
                </div>
              </div>
            </div>

            {/* Card 2: E-Commerce & Retail Sales */}
            <div className="w-full sm:w-[320px] md:w-[340px] p-3.5 sm:p-4 rounded-2xl sm:rounded-3xl bg-white/85 hover:bg-white backdrop-blur-xl border border-white/95 shadow-md sm:shadow-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-1.5 animate-float-delayed group cursor-pointer">
              <div className="flex items-center gap-3 sm:gap-3.5">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-emerald-50 group-hover:bg-emerald-100 flex items-center justify-center text-emerald-700 flex-shrink-0 shadow-inner transition-colors">
                  <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs sm:text-sm font-bold text-neutral-900 leading-snug">
                      {config.heroCards?.[1]?.title || "E-Commerce & Retail Sales"}
                    </h3>
                  </div>
                  <p className="text-[11px] sm:text-xs text-neutral-500 font-medium truncate mt-0.5">
                    {config.heroCards?.[1]?.subtitle || "Amazon FBA wholesale & brand retail"}
                  </p>
                </div>
              </div>
            </div>

            {/* Card 3: Sourcing, Private Label & Import/Export */}
            <div className="w-full sm:w-[320px] md:w-[340px] p-3.5 sm:p-4 rounded-2xl sm:rounded-3xl bg-white/85 hover:bg-white backdrop-blur-xl border border-white/95 shadow-md sm:shadow-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-1.5 animate-float-fast group cursor-pointer">
              <div className="flex items-center gap-3 sm:gap-3.5">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-blue-50 group-hover:bg-blue-100 flex items-center justify-center text-blue-700 flex-shrink-0 shadow-inner transition-colors">
                  <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs sm:text-sm font-bold text-neutral-900 leading-snug">
                      {config.heroCards?.[2]?.title || "Sourcing, Private Label & Trade"}
                    </h3>
                  </div>
                  <p className="text-[11px] sm:text-xs text-neutral-500 font-medium truncate mt-0.5">
                    {config.heroCards?.[2]?.subtitle || "Product sourcing, import & export"}
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Footer Area inside the Hero */}
        <div className="relative z-20 w-full px-4 sm:px-10 md:px-14 lg:px-20 pb-4 sm:pb-8 flex flex-col-reverse sm:flex-row items-center justify-between gap-3 sm:gap-4">
          
          {/* Subtle Slider / Pagination Indicators */}
          <div className="flex items-center gap-2 py-1">
            <span className="w-7 sm:w-8 h-1.5 rounded-full bg-neutral-900 shadow-sm" />
            <span className="w-2.5 h-1.5 rounded-full bg-neutral-400/60" />
            <span className="w-2.5 h-1.5 rounded-full bg-neutral-400/60" />
            <span className="w-2.5 h-1.5 rounded-full bg-neutral-400/60" />
          </div>

          {/* Factual Entity Pill */}
          <div className="px-4 py-2 rounded-full bg-white/90 backdrop-blur-xl border border-white/90 shadow-md flex items-center gap-2.5 cursor-default">
            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
            <span className="text-[11px] sm:text-xs font-bold text-neutral-900">
              {config.companyName || "Rehman Global Trading LLC"} • Amazon FBA Wholesale
            </span>
          </div>

        </div>

      </section>

      {/* LUXURY INFINITE MARQUEE TICKER */}
      <BrandTicker />

      {/* SECTION 2: EDITORIAL BRAND & SAGE SHOWCASE (With ScrollReveal Entrance) */}
      <BrandShowcaseSection />

      {/* SECTION 3: CATEGORY CARDS, BARE. BESTSELLER BANNER & WHOLESALE CATALOG */}
      <ProductShowcaseSection />

      {/* SECTION 4: AMAZON FBA WHOLESALE BUSINESS MODEL */}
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
