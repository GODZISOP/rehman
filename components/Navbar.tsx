"use client";

import React, { useState } from "react";
import Link from "next/link";
import Logo from "./Logo";
import { ShoppingBag, Menu, X, ArrowUpRight, Phone, Mail } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useSiteConfig } from "@/context/SiteConfigContext";

export default function Navbar() {
  const { cartCount, setIsCartOpen } = useCart();
  const { config } = useSiteConfig();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const primaryBg = config.theme?.primaryNavy || "#2d3329";

  return (
    <header className="relative z-30 w-full px-4 sm:px-10 md:px-14 lg:px-20 pt-3 sm:pt-5 flex items-center justify-between">
      {/* Brand Logo */}
      <Link href="/" className="flex-shrink-0 transition-opacity hover:opacity-90">
        <Logo />
      </Link>

      {/* Center Nav Links */}
      <nav className="hidden lg:flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/85 backdrop-blur-md border border-neutral-200/80 shadow-sm text-xs font-semibold text-neutral-700">
        <Link
          href="/"
          className="px-3.5 py-1.5 rounded-full hover:text-neutral-900 hover:bg-neutral-100/80 transition-colors"
        >
          Home
        </Link>
        <Link
          href="/#brands"
          className="px-3.5 py-1.5 rounded-full hover:text-neutral-900 hover:bg-neutral-100/80 transition-colors"
        >
          Brand Focus
        </Link>
        <Link
          href="/products"
          className="px-3.5 py-1.5 rounded-full hover:text-neutral-900 hover:bg-neutral-100/80 transition-colors"
        >
          Products
        </Link>
        <Link
          href="/#fba"
          className="px-3.5 py-1.5 rounded-full hover:text-neutral-900 hover:bg-neutral-100/80 transition-colors"
        >
          Scope &amp; Services
        </Link>
        <Link
          href="/#contact"
          className="px-3.5 py-1.5 rounded-full hover:text-neutral-900 hover:bg-neutral-100/80 transition-colors"
        >
          Contact Us
        </Link>
      </nav>

      {/* Right Actions: Inquiry List Pill + Partner CTA */}
      <div className="flex items-center gap-2 sm:gap-2.5 flex-shrink-0">
        {/* Saved List Drawer Button */}
        <button
          onClick={() => setIsCartOpen(true)}
          className="relative px-3 sm:px-4 py-2 rounded-full bg-white/90 hover:bg-white text-neutral-800 text-xs font-semibold tracking-wide border border-neutral-200/80 shadow-sm transition-colors flex items-center gap-1.5 sm:gap-2"
          aria-label="View Saved Products"
        >
          <ShoppingBag className="w-4 h-4 text-neutral-700" />
          <span className="hidden sm:inline">Inquiry List</span>
          {cartCount > 0 && (
            <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#2d3329] text-white text-[9px] sm:text-[10px] font-bold flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </button>

        {/* Primary CTA */}
        <Link
          href="/#contact"
          style={{ backgroundColor: primaryBg }}
          className="hidden sm:inline-flex px-5 py-2 rounded-full hover:opacity-90 text-white text-xs font-semibold tracking-wide shadow-sm transition-opacity"
        >
          <span>Partner With Us</span>
        </Link>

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
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="p-3 rounded-xl hover:bg-white active:bg-neutral-100 transition-colors flex items-center justify-between"
            >
              <span>Home</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400" />
            </Link>
            <Link
              href="/products"
              onClick={() => setMobileMenuOpen(false)}
              className="p-3 rounded-xl hover:bg-white active:bg-neutral-100 transition-colors flex items-center justify-between"
            >
              <span>Products</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400" />
            </Link>
            <Link
              href="/#fba"
              onClick={() => setMobileMenuOpen(false)}
              className="p-3 rounded-xl hover:bg-white active:bg-neutral-100 transition-colors flex items-center justify-between"
            >
              <span>Scope &amp; Services</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400" />
            </Link>
            <Link
              href="/#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="p-3 rounded-xl hover:bg-white active:bg-neutral-100 transition-colors flex items-center justify-between"
            >
              <span>Contact Us</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400" />
            </Link>
          </nav>

          <div className="pt-3 border-t border-neutral-200/70 flex flex-col gap-2 text-xs text-neutral-600">
            <div className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-neutral-500 flex-shrink-0" />
              <span className="truncate">{config.email || "info@rehmanglobaltradingllc.com"}</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-neutral-500 flex-shrink-0" />
              <span>{config.phonePrimary || "+92 301 7457786"}</span>
            </div>
          </div>

          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            style={{ backgroundColor: primaryBg }}
            className="w-full py-3 rounded-full hover:opacity-90 text-white text-center text-xs font-bold shadow-md transition-all active:scale-95"
          >
            Partner With Us
          </a>
        </div>
      )}
    </header>
  );
}
