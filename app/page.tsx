"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  ShieldCheck,
  Truck,
  CheckCircle2,
} from "lucide-react";
import Navbar from "@/components/Navbar";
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
      className="w-full min-h-screen selection:bg-neutral-900 selection:text-white pb-20 lg:pb-0 relative overflow-x-hidden"
    >
      {/* SECTION 1: HERO SECTION (Sized to fit viewport cleanly) */}
      <section className="relative w-full min-h-[100svh] lg:h-[100svh] lg:min-h-[620px] lg:max-h-[840px] overflow-hidden bg-[#dedad3] flex flex-col justify-between">
        
        {/* Background Image */}
        <div className="absolute inset-0 pointer-events-none select-none z-0">
          <Image
            src="/hero-bg.jpg"
            alt="Rehman Global Trading LLC - Wholesale Trade & E-Commerce"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[65%_center] sm:object-[62%_center] md:object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#ece9e4]/95 via-[#ece9e4]/80 sm:via-[#ece9e4]/62 to-transparent w-full md:w-[64%] lg:w-[54%]" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-white/25 lg:hidden" />
        </div>

        {/* Top Header / Navigation Bar */}
        <Navbar />

        {/* Main Hero Content Area */}
        <div className="relative z-10 w-full px-4 sm:px-10 md:px-14 lg:px-20 py-6 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center flex-1">
          
          {/* Left Column: Headline, Description & CTAs */}
          <div className="lg:col-span-7 xl:col-span-6 flex flex-col items-start max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/85 border border-neutral-300/80 text-[10px] sm:text-[11px] font-semibold text-neutral-700 uppercase tracking-wider mb-3 sm:mb-4 shadow-sm max-w-full truncate">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 flex-shrink-0" />
              <span className="truncate">
                {config.eyebrowStandard || "Rehman Global Trading LLC • E-Commerce & Wholesale Trading"}
              </span>
            </div>

            <KineticHeroTitle />

            <p className="mt-3 sm:mt-4 text-xs sm:text-[15px] text-neutral-700 leading-relaxed max-w-lg">
              {config.heroSubtitle ||
                "Rehman Global Trading LLC engages in wholesale trade, product sourcing, e-commerce, retail sales, private label branding, distribution, import, export, and general trading of consumer goods and other lawful products."}
            </p>

            <div className="mt-5 sm:mt-7 flex flex-wrap items-center gap-3 w-full sm:w-auto">
              <Link
                href="/products"
                style={{ backgroundColor: primaryBg }}
                className="group px-6 py-3 rounded-full hover:opacity-95 text-white text-xs sm:text-sm font-semibold tracking-wide shadow-sm inline-flex items-center justify-center gap-2.5 transition-opacity w-full xs:w-auto text-center"
              >
                <span>View Products</span>
                <ArrowUpRight className="w-4 h-4 text-white/90 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <a
                href="#contact"
                className="px-6 py-3 rounded-full bg-white/90 hover:bg-white text-neutral-800 text-xs sm:text-sm font-semibold tracking-wide border border-neutral-200/80 shadow-sm transition-colors w-full xs:w-auto text-center"
              >
                Partner With Us
              </a>
            </div>
          </div>

          {/* Right Column: 3 Clean Scope Cards */}
          <div className="lg:col-span-5 xl:col-span-6 flex flex-col items-center sm:items-end gap-2.5 sm:gap-3 w-full">
            
            {/* Card 1 */}
            <div className="w-full sm:w-[310px] md:w-[330px] p-3.5 rounded-2xl bg-white/90 hover:bg-white backdrop-blur-md border border-neutral-200/70 shadow-sm transition-all duration-200 hover:shadow-md">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-amber-50 flex items-center justify-center text-amber-700 flex-shrink-0">
                  <Truck className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-xs sm:text-sm font-bold text-neutral-900 leading-snug truncate">
                    {config.heroCards?.[0]?.title || "Wholesale Trade & Distribution"}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-neutral-500 truncate mt-0.5">
                    {config.heroCards?.[0]?.subtitle || "Consumer goods & general trading"}
                  </p>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="w-full sm:w-[310px] md:w-[330px] p-3.5 rounded-2xl bg-white/90 hover:bg-white backdrop-blur-md border border-neutral-200/70 shadow-sm transition-all duration-200 hover:shadow-md">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-700 flex-shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-xs sm:text-sm font-bold text-neutral-900 leading-snug truncate">
                    {config.heroCards?.[1]?.title || "E-Commerce & Retail Sales"}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-neutral-500 truncate mt-0.5">
                    {config.heroCards?.[1]?.subtitle || "Amazon FBA wholesale & brand retail"}
                  </p>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="w-full sm:w-[310px] md:w-[330px] p-3.5 rounded-2xl bg-white/90 hover:bg-white backdrop-blur-md border border-neutral-200/70 shadow-sm transition-all duration-200 hover:shadow-md">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center text-blue-700 flex-shrink-0">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-xs sm:text-sm font-bold text-neutral-900 leading-snug truncate">
                    {config.heroCards?.[2]?.title || "Sourcing, Private Label & Trade"}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-neutral-500 truncate mt-0.5">
                    {config.heroCards?.[2]?.subtitle || "Product sourcing, import & export"}
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Bottom Entity Strip */}
        <div className="relative z-20 w-full px-4 sm:px-10 md:px-14 lg:px-20 pb-4 sm:pb-5 flex items-center justify-end">
          <div className="px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-neutral-200/80 shadow-sm flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
            <span className="text-[11px] font-semibold text-neutral-800">
              {config.companyName || "Rehman Global Trading LLC"} • Amazon FBA Wholesale
            </span>
          </div>
        </div>

      </section>

      {/* SECTION 2: BRAND SHOWCASE */}
      <BrandShowcaseSection />

      {/* SECTION 3: FEATURED PRODUCTS (From Admin Panel) */}
      <ProductShowcaseSection />

      {/* SECTION 3: SCOPE OF SERVICES & OPERATIONS */}
      <FbaSection />

      {/* SECTION 4: CONTACT & B2B INQUIRY */}
      <ContactSection />

      {/* FOOTER */}
      <Footer />

      {/* MOBILE STICKY FLOATING QUICK ACTION BAR */}
      <MobileQuickBar />

    </div>
  );
}
