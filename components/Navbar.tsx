"use client";

import React, { useState } from "react";
import Logo from "./Logo";
import { ShoppingBag, Menu, X, ArrowUpRight, Phone, Mail, Sparkles } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const { cartCount, setIsCartOpen } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="relative z-30 w-full px-4 sm:px-10 md:px-14 lg:px-20 pt-4 sm:pt-8 flex items-center justify-between">
      {/* Brand Logo */}
      <a href="#" className="flex-shrink-0 transition-transform duration-300 hover:scale-[1.02]">
        <Logo />
      </a>

      {/* Center Nav Links - Modern Frosted Pill */}
      <nav className="hidden lg:flex items-center gap-1 px-4 py-2 rounded-full bg-white/80 backdrop-blur-md border border-white/95 shadow-sm text-xs font-semibold text-neutral-700">
        <a
          href="#brands"
          className="px-3.5 py-1.5 rounded-full hover:text-neutral-900 hover:bg-neutral-100/80 transition-all hover:scale-105 active:scale-95"
        >
          Brands
        </a>
        <a
          href="#products"
          className="px-3.5 py-1.5 rounded-full hover:text-neutral-900 hover:bg-neutral-100/80 transition-all hover:scale-105 active:scale-95"
        >
          Wholesale Catalog
        </a>
        <a
          href="#fba"
          className="px-3.5 py-1.5 rounded-full hover:text-neutral-900 hover:bg-neutral-100/80 transition-all hover:scale-105 active:scale-95"
        >
          FBA Prep &amp; AWD
        </a>
        <a
          href="#ungating"
          className="px-3.5 py-1.5 rounded-full hover:text-neutral-900 hover:bg-neutral-100/80 transition-all hover:scale-105 active:scale-95"
        >
          Brand Ungating
        </a>
        <a
          href="#contact"
          className="px-3.5 py-1.5 rounded-full hover:text-neutral-900 hover:bg-neutral-100/80 transition-all hover:scale-105 active:scale-95"
        >
          Contact Us
        </a>
      </nav>

      {/* Right Actions: Cart Pill + Get Authorized CTA */}
      <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
        {/* Cart Drawer Button */}
        <button
          onClick={() => setIsCartOpen(true)}
          className="relative px-3 sm:px-4 py-2 sm:py-2.5 rounded-full bg-white/85 hover:bg-white text-neutral-800 text-xs font-bold tracking-wide border border-white/95 shadow-sm backdrop-blur-md transition-all hover:shadow-md active:scale-95 flex items-center gap-1.5 sm:gap-2 group"
          aria-label="View Wholesale Cart"
        >
          <ShoppingBag className="w-4 h-4 text-neutral-800 group-hover:text-amber-600 transition-colors" />
          <span className="hidden sm:inline">Wholesale PO</span>
          {cartCount > 0 && (
            <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#2d3329] text-white text-[9px] sm:text-[10px] font-black flex items-center justify-center animate-bounce">
              {cartCount}
            </span>
          )}
        </button>

        {/* Primary CTA with Shine Beam */}
        <a
          href="#contact"
          className="shine-button hidden sm:inline-flex px-5 py-2.5 rounded-full bg-[#2d3329] hover:bg-[#1f241c] text-white text-xs font-semibold tracking-wide shadow-md transition-all hover:scale-105 hover:shadow-xl active:scale-[0.98]"
        >
          <span>Get Authorized</span>
        </a>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/85 border border-white/95 flex items-center justify-center text-neutral-800 shadow-sm transition-transform active:scale-95"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-4 h-4 sm:w-5 sm:h-5" /> : <Menu className="w-4 h-4 sm:w-5 sm:h-5" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-3 sm:inset-x-4 top-20 sm:top-24 z-50 p-5 sm:p-6 rounded-3xl bg-[#f7f5f0]/98 backdrop-blur-2xl border border-white/90 shadow-2xl flex flex-col gap-4 animate-in slide-in-from-top-4 duration-300">
          <div className="flex items-center justify-between pb-2 border-b border-neutral-200/70">
            <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-400">Navigation</span>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="w-7 h-7 rounded-full bg-neutral-200/60 flex items-center justify-center text-neutral-700"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <nav className="flex flex-col gap-1 font-medium text-sm text-neutral-800">
            <a
              href="#brands"
              onClick={() => setMobileMenuOpen(false)}
              className="p-3 rounded-xl hover:bg-white active:bg-neutral-100 transition-colors flex items-center justify-between"
            >
              <span>Featured Brands</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400" />
            </a>
            <a
              href="#products"
              onClick={() => setMobileMenuOpen(false)}
              className="p-3 rounded-xl hover:bg-white active:bg-neutral-100 transition-colors flex items-center justify-between"
            >
              <span>Wholesale Catalog &amp; ASINs</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400" />
            </a>
            <a
              href="#fba"
              onClick={() => setMobileMenuOpen(false)}
              className="p-3 rounded-xl hover:bg-white active:bg-neutral-100 transition-colors flex items-center justify-between"
            >
              <span>FBA Prep &amp; AWD Logistics</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400" />
            </a>
            <a
              href="#ungating"
              onClick={() => setMobileMenuOpen(false)}
              className="p-3 rounded-xl hover:bg-white active:bg-neutral-100 transition-colors flex items-center justify-between"
            >
              <span>Brand Ungating Guarantees</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400" />
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="p-3 rounded-xl hover:bg-white active:bg-neutral-100 transition-colors flex items-center justify-between"
            >
              <span>Contact Us &amp; Apply</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400" />
            </a>
          </nav>

          <div className="pt-3 border-t border-neutral-200/70 flex flex-col gap-2 text-xs text-neutral-600">
            <div className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-neutral-500 flex-shrink-0" />
              <span className="truncate">info@rehmanglobaltradingllc.com</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-neutral-500 flex-shrink-0" />
              <span>+92 0301 7457786</span>
            </div>
          </div>

          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full py-3 rounded-full bg-[#2d3329] hover:bg-[#1c2219] text-white text-center text-xs font-bold shadow-md transition-all active:scale-95"
          >
            Apply for Wholesale Account
          </a>
        </div>
      )}
    </header>
  );
}
