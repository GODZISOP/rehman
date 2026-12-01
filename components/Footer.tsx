"use client";

import React from "react";
import Logo from "./Logo";
import { Mail, Phone, User } from "lucide-react";
import { useSiteConfig } from "@/context/SiteConfigContext";

export default function Footer() {
  const { config } = useSiteConfig();
  const companyName = config.companyName || "Rehman Global Trading LLC";
  const ownerName = config.ownerFullName || config.ownerName || "Mr Ateeq ul Rehman";
  const email = config.email || "info@rehmanglobaltradingllc.com";
  const phone = config.phonePrimary || "+92 0301 7457786";
  const phoneTel = config.phonePrimaryTel || "+923017457786";

  return (
    <footer className="w-full bg-[#181d15] text-white pt-12 sm:pt-20 pb-12 px-4 sm:px-10 md:px-14 lg:px-20 border-t border-neutral-800">
      <div className="max-w-[1440px] mx-auto flex flex-col gap-12 sm:gap-16">
        
        {/* Top Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          
          {/* Brand & Bio */}
          <div className="lg:col-span-6 flex flex-col items-start gap-5">
            <Logo variant="light" />

            <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed max-w-md mt-1">
              {config.footer?.description ||
                `${companyName} engages in wholesale trade, product sourcing, e-commerce, retail sales, private label branding, distribution, import, export, and general trading of consumer goods and other lawful products.`}
            </p>

            {/* Direct Contact Pills */}
            <div className="flex flex-col gap-2.5 pt-2 text-xs">
              <div className="inline-flex items-center gap-2.5 text-neutral-300">
                <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center text-amber-400">
                  <User className="w-3.5 h-3.5" />
                </div>
                <span>Contact Person: {ownerName}</span>
              </div>

              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-2.5 text-neutral-300 hover:text-white transition-colors"
              >
                <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center text-amber-400">
                  <Mail className="w-3.5 h-3.5" />
                </div>
                <span>{email}</span>
              </a>

              <a
                href={`tel:${phoneTel}`}
                className="inline-flex items-center gap-2.5 text-neutral-300 hover:text-white transition-colors"
              >
                <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center text-amber-400">
                  <Phone className="w-3.5 h-3.5" />
                </div>
                <span>{phone}</span>
              </a>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h4 className="text-xs font-bold text-neutral-300 uppercase tracking-widest mb-1">
              Navigation
            </h4>
            <a href="#brands" className="text-xs sm:text-sm text-neutral-400 hover:text-white transition-colors">
              Brand Focus
            </a>
            <a href="#products" className="text-xs sm:text-sm text-neutral-400 hover:text-white transition-colors">
              Product Portfolio
            </a>
            <a href="#fba" className="text-xs sm:text-sm text-neutral-400 hover:text-white transition-colors">
              Our Business Model
            </a>
            <a href="#contact" className="text-xs sm:text-sm text-neutral-400 hover:text-white transition-colors">
              Contact Us
            </a>
            <a href="/admin" className="text-xs sm:text-sm text-neutral-500 hover:text-neutral-300 transition-colors">
              Admin Panel
            </a>
          </div>

          {/* Column 3: Business Focus */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h4 className="text-xs font-bold text-neutral-300 uppercase tracking-widest mb-1">
              Scope of Services
            </h4>
            <span className="text-xs sm:text-sm text-neutral-400">
              Wholesale Trade &amp; Distribution
            </span>
            <span className="text-xs sm:text-sm text-neutral-400">
              Product Sourcing &amp; General Trading
            </span>
            <span className="text-xs sm:text-sm text-neutral-400">
              E-Commerce, Retail &amp; Amazon FBA
            </span>
            <span className="text-xs sm:text-sm text-neutral-400">
              Private Label, Import &amp; Export
            </span>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <div>
            &copy; {new Date().getFullYear()} {companyName}. All rights reserved.
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <span>{email}</span>
            <span className="hidden sm:inline">•</span>
            <span>{phone}</span>
          </div>

          <div className="text-[11px] text-neutral-500">
            {config.footer?.operationsLabel || "Amazon FBA Wholesale"}
          </div>
        </div>

      </div>
    </footer>
  );
}
