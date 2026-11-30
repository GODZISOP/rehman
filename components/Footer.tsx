"use client";

import React from "react";
import Logo from "./Logo";
import { Mail, Phone, MapPin, ArrowUpRight, ShieldCheck, CheckCircle2 } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-[#181d15] text-white pt-16 sm:pt-20 pb-12 px-6 sm:px-10 md:px-14 lg:px-20 border-t border-neutral-800">
      <div className="max-w-[1440px] mx-auto flex flex-col gap-12 sm:gap-16">
        
        {/* Top Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          
          {/* Brand & Bio */}
          <div className="lg:col-span-5 flex flex-col items-start gap-5">
            <Logo variant="light" />

            <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed max-w-sm mt-1">
              Rehman Global Trading LLC is an authorized wholesale distributor and brand management firm supplying high-velocity Amazon FBA sellers, AWD programs, and enterprise retail chains worldwide.
            </p>

            {/* Direct Contact Pills */}
            <div className="flex flex-col gap-2.5 pt-2 text-xs">
              <a
                href="mailto:info@rehmanglobaltradingllc.com"
                className="inline-flex items-center gap-2.5 text-neutral-300 hover:text-white transition-colors"
              >
                <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center text-amber-400">
                  <Mail className="w-3.5 h-3.5" />
                </div>
                <span>info@rehmanglobaltradingllc.com</span>
              </a>

              <a
                href="tel:+923017457786"
                className="inline-flex items-center gap-2.5 text-neutral-300 hover:text-white transition-colors"
              >
                <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center text-amber-400">
                  <Phone className="w-3.5 h-3.5" />
                </div>
                <span>+92 0301 7457786</span>
              </a>

              <div className="inline-flex items-center gap-2.5 text-neutral-400">
                <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center text-neutral-300">
                  <MapPin className="w-3.5 h-3.5" />
                </div>
                <span>Global Warehousing &amp; AWD Fulfillment Hubs</span>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <h4 className="text-xs font-bold text-neutral-300 uppercase tracking-widest mb-1">
              Catalog &amp; Brands
            </h4>
            <a href="#brands" className="text-xs sm:text-sm text-neutral-400 hover:text-white transition-colors">
              Featured Brands
            </a>
            <a href="#products" className="text-xs sm:text-sm text-neutral-400 hover:text-white transition-colors">
              Wholesale Roster
            </a>
            <a href="#products" className="text-xs sm:text-sm text-neutral-400 hover:text-white transition-colors">
              Beauty &amp; Skincare
            </a>
            <a href="#products" className="text-xs sm:text-sm text-neutral-400 hover:text-white transition-colors">
              Hair &amp; Body Lines
            </a>
            <a href="#products" className="text-xs sm:text-sm text-neutral-400 hover:text-white transition-colors">
              Bundle Gift Sets
            </a>
          </div>

          {/* Column 3: Amazon Services */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <h4 className="text-xs font-bold text-neutral-300 uppercase tracking-widest mb-1">
              Distribution
            </h4>
            <a href="#fba" className="text-xs sm:text-sm text-neutral-400 hover:text-white transition-colors">
              Amazon AWD Logistics
            </a>
            <a href="#fba" className="text-xs sm:text-sm text-neutral-400 hover:text-white transition-colors">
              FBA Prep &amp; Labeling
            </a>
            <a href="#ungating" className="text-xs sm:text-sm text-neutral-400 hover:text-white transition-colors">
              Brand Ungating LOAs
            </a>
            <a href="#contact" className="text-xs sm:text-sm text-neutral-400 hover:text-white transition-colors">
              Volume Pricing Tier
            </a>
            <a href="#contact" className="text-xs sm:text-sm text-neutral-400 hover:text-white transition-colors">
              Pallet &amp; Truckload
            </a>
          </div>

          {/* Column 4: Newsletter / Wholesale Access */}
          <div className="lg:col-span-3 flex flex-col gap-3.5">
            <h4 className="text-xs font-bold text-neutral-300 uppercase tracking-widest mb-1">
              Weekly Manifest Drops
            </h4>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Get notified immediately when new brand allocations, closeout manifests, and high-velocity ASINs become available.
            </p>

            <form onSubmit={(e) => { e.preventDefault(); alert("Subscribed for weekly manifest alerts!"); }} className="flex flex-col gap-2 mt-1">
              <input
                type="email"
                required
                placeholder="seller@yourstore.com"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-xs text-white placeholder-neutral-500 focus:outline-none focus:ring-1 focus:ring-amber-400"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold text-xs tracking-wide transition-colors"
              >
                Join B2B Manifest List
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Compliance */}
        <div className="pt-8 border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <div>
            &copy; {new Date().getFullYear()} Rehman Global Trading LLC. All rights reserved.
          </div>

          <div className="flex items-center gap-6">
            <span>info@rehmanglobaltradingllc.com</span>
            <span>•</span>
            <span>+92 0301 7457786</span>
          </div>

          <div className="text-[11px] text-neutral-500">
            Authorized Wholesale Distributor • Guaranteed Brand Authenticity
          </div>
        </div>

      </div>
    </footer>
  );
}
