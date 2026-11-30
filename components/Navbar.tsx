"use client";

import React, { useState } from "react";
import Logo from "./Logo";
import { ShoppingBag, Menu, X, ArrowUpRight, Phone, Mail } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const { cartCount, setIsCartOpen } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="relative z-30 w-full px-6 sm:px-10 md:px-14 lg:px-20 pt-6 sm:pt-8 flex items-center justify-between">
      {/* Brand Logo */}
      <a href="#" className="flex-shrink-0">
        <Logo />
      </a>

      {/* Center Nav Links - Modern Frosted Pill */}
      <nav className="hidden lg:flex items-center gap-1 px-4 py-2 rounded-full bg-white/75 backdrop-blur-md border border-white/90 shadow-sm text-xs font-semibold text-neutral-700">
        <a
          href="#brands"
          className="px-3.5 py-1.5 rounded-full hover:text-neutral-900 hover:bg-neutral-100/80 transition-colors"
        >
          Brands
        </a>
        <a
          href="#products"
          className="px-3.5 py-1.5 rounded-full hover:text-neutral-900 hover:bg-neutral-100/80 transition-colors"
        >
          Wholesale Catalog
        </a>
        <a
          href="#fba"
          className="px-3.5 py-1.5 rounded-full hover:text-neutral-900 hover:bg-neutral-100/80 transition-colors"
        >
          FBA Prep &amp; AWD
        </a>
        <a
          href="#ungating"
          className="px-3.5 py-1.5 rounded-full hover:text-neutral-900 hover:bg-neutral-100/80 transition-colors"
        >
          Brand Ungating
        </a>
        <a
          href="#contact"
          className="px-3.5 py-1.5 rounded-full hover:text-neutral-900 hover:bg-neutral-100/80 transition-colors"
        >
          Contact Us
        </a>
      </nav>

      {/* Right Actions: Cart Pill + Get Authorized CTA */}
      <div className="flex items-center gap-3">
        {/* Cart Drawer Button */}
        <button
          onClick={() => setIsCartOpen(true)}
          className="relative px-4 py-2.5 rounded-full bg-white/80 hover:bg-white text-neutral-800 text-xs font-bold tracking-wide border border-white/90 shadow-sm backdrop-blur-md transition-all hover:shadow flex items-center gap-2"
        >
          <ShoppingBag className="w-4 h-4 text-neutral-800" />
          <span className="hidden sm:inline">Wholesale PO</span>
          {cartCount > 0 && (
            <span className="w-5 h-5 rounded-full bg-[#2d3329] text-white text-[10px] font-black flex items-center justify-center animate-pulse">
              {cartCount}
            </span>
          )}
        </button>

        {/* Primary CTA */}
        <a
          href="#contact"
          className="hidden sm:inline-flex px-5 py-2.5 rounded-full bg-[#2d3329] hover:bg-[#1f241c] text-white text-xs font-semibold tracking-wide shadow-md transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          Get Authorized
        </a>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden w-10 h-10 rounded-full bg-white/80 border border-white/90 flex items-center justify-center text-neutral-800"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-4 top-24 z-50 p-6 rounded-3xl bg-[#f7f5f0] border border-white shadow-2xl flex flex-col gap-4 animate-in slide-in-from-top-4 duration-200">
          <nav className="flex flex-col gap-2 font-medium text-sm text-neutral-800">
            <a
              href="#brands"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-xl hover:bg-white transition-colors"
            >
              Featured Brands
            </a>
            <a
              href="#products"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-xl hover:bg-white transition-colors"
            >
              Wholesale Catalog &amp; ASINs
            </a>
            <a
              href="#fba"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-xl hover:bg-white transition-colors"
            >
              FBA Prep &amp; AWD Logistics
            </a>
            <a
              href="#ungating"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-xl hover:bg-white transition-colors"
            >
              Brand Ungating Guarantees
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-xl hover:bg-white transition-colors"
            >
              Contact Us &amp; Apply
            </a>
          </nav>

          <div className="pt-4 border-t border-neutral-200 flex flex-col gap-2 text-xs text-neutral-600">
            <div className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-neutral-500" />
              <span>info@rehmanglobaltradingllc.com</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-neutral-500" />
              <span>+92 0301 7457786</span>
            </div>
          </div>

          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full py-3 rounded-full bg-[#2d3329] text-white text-center text-xs font-bold"
          >
            Apply for Wholesale Account
          </a>
        </div>
      )}
    </header>
  );
}
