"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ShoppingBag, Eye, Star, ShieldCheck, Sparkles, Filter, Check } from "lucide-react";
import { PRODUCTS, Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import ScrollReveal from "./ScrollReveal";

export default function ProductShowcaseSection() {
  const { addToCart, setSelectedProduct } = useCart();
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const categories = [
    { id: "skin", label: "( Skin )", count: "12 ASINs", image: "/products/cat-skin.jpg" },
    { id: "body", label: "( Body )", count: "8 ASINs", image: "/products/cat-body.jpg" },
    { id: "hair", label: "( Hair )", count: "10 ASINs", image: "/products/cat-hair.jpg" },
    { id: "sets", label: "( Sets )", count: "6 Bundles", image: "/products/cat-sets.jpg" },
  ];

  const filteredProducts = activeCategory === "all"
    ? PRODUCTS
    : PRODUCTS.filter((p) => p.category === activeCategory);

  const handleQuickAdd = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, 1);
    setRecentlyAddedId(product.id);
    setTimeout(() => setRecentlyAddedId(null), 1500);
  };

  const bestSeller = PRODUCTS[0]; // bare. Exfoliating scrub

  return (
    <section id="products" className="relative w-full bg-[#f4f1ec] text-neutral-900 py-16 sm:py-24 lg:py-32 px-4 sm:px-10 md:px-14 lg:px-20 border-t border-neutral-300/60 overflow-hidden">
      
      <div className="max-w-[1440px] mx-auto flex flex-col gap-14 sm:gap-20">

        {/* ========================================================
            PART 1: 4 Category Cards Row with Touch-Scroll on Mobile & Reveal
            ======================================================== */}
        <ScrollReveal direction="up">
          <div className="flex md:grid md:grid-cols-4 gap-3.5 sm:gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2 -mx-4 px-4 md:mx-0 md:px-0">
            {categories.map((cat, idx) => (
              <div
                key={cat.id}
                onClick={() => setActiveCategory(activeCategory === cat.id ? "all" : cat.id)}
                className={`group relative flex-shrink-0 w-[170px] sm:w-[220px] md:w-auto aspect-[3/4] sm:aspect-[4/5] rounded-[22px] sm:rounded-[32px] overflow-hidden cursor-pointer shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1.5 snap-center border ${
                  activeCategory === cat.id
                    ? "ring-2 ring-[#2d3329] border-[#2d3329]"
                    : "border-white/80 hover:border-neutral-300"
                }`}
              >
                {/* Product Category Photo */}
                <Image
                  src={cat.image}
                  alt={cat.label}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />

                {/* Ambient gradient */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/40 pointer-events-none" />

                {/* Top Header inside card: Label on left, Arrow on right */}
                <div className="absolute top-3.5 sm:top-5 inset-x-3.5 sm:inset-x-5 flex items-center justify-between text-white drop-shadow">
                  <span className="text-xs sm:text-sm font-semibold tracking-wide">
                    {cat.label}
                  </span>
                  <span className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-white" />
                  </span>
                </div>

                {/* Bottom pill inside card */}
                <div className="absolute bottom-3.5 sm:bottom-4 inset-x-3.5 sm:inset-x-4 flex items-center justify-between">
                  <span className="text-[10px] sm:text-xs font-semibold px-2.5 py-1 rounded-full bg-white/90 text-neutral-800 backdrop-blur-md shadow-sm">
                    {cat.count}
                  </span>
                  {activeCategory === cat.id && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#2d3329] text-white">
                      Active
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* ========================================================
            PART 2: Giant Bestseller Banner (Matching bare. Screenshot)
            ======================================================== */}
        <ScrollReveal direction="scale">
          <div className="relative w-full rounded-[28px] sm:rounded-[38px] lg:rounded-[48px] bg-[#ebe6dd] border border-white/80 overflow-hidden shadow-xl p-5 sm:p-10 lg:p-14">
            
            {/* Top Tag & Badges Row */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-neutral-700 bg-white/70 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-neutral-300/60 shadow-sm">
                Best seller
              </span>

              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                <span className="text-[10px] sm:text-xs font-semibold px-2.5 sm:px-3 py-1 rounded-full bg-white/75 text-neutral-700 backdrop-blur-md border border-white/80">
                  100% Authentic
                </span>
                <span className="text-[10px] sm:text-xs font-semibold px-2.5 sm:px-3 py-1 rounded-full bg-white/75 text-neutral-700 backdrop-blur-md border border-white/80">
                  FBA Ready
                </span>
                <span className="text-[10px] sm:text-xs font-semibold px-2.5 sm:px-3 py-1 rounded-full bg-white/75 text-neutral-700 backdrop-blur-md border border-white/80">
                  Ungated Brand
                </span>
              </div>
            </div>

            {/* Banner Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              
              {/* Left Column: Brand Name & Details */}
              <div className="lg:col-span-7 flex flex-col items-start z-10">
                {/* Giant Stylized Brand Title matching the "bare." typography */}
                <h2 className="text-[55px] sm:text-[90px] md:text-[120px] lg:text-[140px] font-serif font-black tracking-tighter leading-none text-neutral-900 select-none">
                  bare.
                </h2>

                <div className="mt-4 sm:mt-6 max-w-lg">
                  <span className="text-xs font-bold text-amber-800 uppercase tracking-widest block mb-1">
                    Distributed by Rehman Global Trading LLC
                  </span>
                  <h3 className="text-lg sm:text-2xl font-bold text-neutral-900 leading-tight">
                    Exfoliating Botanical Body Polish &amp; Scrub
                  </h3>
                  <p className="mt-2.5 sm:mt-3 text-xs sm:text-sm text-neutral-600 leading-relaxed">
                    Finely milled organic walnut shell with cold-pressed jojoba and vitamin E. High inventory turnover, 100% brand ungating LOA included, and case-ready for immediate Amazon FBA prep.
                  </p>

                  {/* Pricing & Margin info */}
                  <div className="mt-5 sm:mt-6 flex flex-wrap items-center gap-3 sm:gap-6 p-3.5 sm:p-4 rounded-2xl bg-neutral-900/5 border border-neutral-300/60">
                    <div>
                      <span className="text-[9px] sm:text-[10px] font-bold text-neutral-400 uppercase block">Wholesale Price</span>
                      <span className="text-xl sm:text-2xl font-black text-neutral-900">$8.50 <span className="text-xs font-normal text-neutral-500">/ unit</span></span>
                    </div>
                    <div className="h-7 w-px bg-neutral-300/70" />
                    <div>
                      <span className="text-[9px] sm:text-[10px] font-bold text-neutral-400 uppercase block">Amazon MSRP</span>
                      <span className="text-base sm:text-lg font-bold text-neutral-600 line-through">$28.00</span>
                    </div>
                    <div className="h-7 w-px bg-neutral-300/70" />
                    <div>
                      <span className="text-[9px] sm:text-[10px] font-bold text-emerald-700 uppercase block">Profit Margin</span>
                      <span className="text-base sm:text-lg font-black text-emerald-600">+69% ROI</span>
                    </div>
                  </div>

                  {/* CTAs */}
                  <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => addToCart(bestSeller, 1)}
                      className="px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-[#2d3329] hover:bg-[#1c2219] text-white text-xs sm:text-sm font-bold tracking-wide shadow-md inline-flex items-center gap-2 transition-all duration-200 hover:shadow-lg active:scale-[0.98]"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      <span>Add 1 Case Pack (24 Units)</span>
                    </button>

                    <button
                      onClick={() => setSelectedProduct(bestSeller)}
                      className="px-5 sm:px-6 py-3 sm:py-3.5 rounded-full bg-neutral-900/10 hover:bg-neutral-900/20 text-neutral-900 text-xs sm:text-sm font-semibold tracking-wide border border-neutral-300/80 transition-all"
                    >
                      View ASIN Specs
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Column: Hero Scrub Open Jar Packshot */}
              <div className="lg:col-span-5 flex justify-center lg:justify-end">
                <div
                  onClick={() => setSelectedProduct(bestSeller)}
                  className="relative w-full max-w-[420px] aspect-square rounded-3xl overflow-hidden shadow-xl bg-neutral-300/30 border border-neutral-300/40 cursor-pointer group transition-transform duration-500 hover:scale-[1.02]"
                >
                  <Image
                    src="/products/scrub-open.jpg"
                    alt="bare. Exfoliating body scrub"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none" />
                  
                  {/* Floating Quick View hint */}
                  <div className="absolute bottom-4 inset-x-4 flex items-center justify-between">
                    <span className="px-3 py-1.5 rounded-full bg-neutral-900/80 backdrop-blur-md text-[11px] font-bold text-white shadow-sm">
                      Open Jar View • Pure Texture
                    </span>
                    <span className="w-8 h-8 rounded-full bg-neutral-900/80 backdrop-blur-md flex items-center justify-center text-white shadow-sm">
                      <Eye className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </ScrollReveal>

        {/* ========================================================
            PART 3: Full Wholesale Catalog Grid with Filtering & Add to Cart
            ======================================================== */}
        <div className="flex flex-col gap-8">
          
          {/* Header & Filter Controls */}
          <ScrollReveal direction="up" className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-neutral-500 block">
                Direct Brand Allocations
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight">
                Wholesale Inventory Roster
              </h3>
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-full bg-neutral-200/60 border border-neutral-300/60 text-xs font-semibold">
              {[
                { id: "all", label: "All Lines" },
                { id: "skin", label: "Skin" },
                { id: "body", label: "Body" },
                { id: "hair", label: "Hair" },
                { id: "sets", label: "Bundles" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-3.5 py-1.5 rounded-full transition-all ${
                    activeCategory === tab.id
                      ? "bg-[#2d3329] text-white font-bold shadow-sm"
                      : "text-neutral-600 hover:text-neutral-900"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </ScrollReveal>

          {/* Product Cards Grid — Open, No White Box Background */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
            {filteredProducts.map((prod, idx) => {
              const isAdded = recentlyAddedId === prod.id;
              const margin = Math.round(((prod.msrp - prod.wholesalePrice) / prod.msrp) * 100);

              return (
                <ScrollReveal
                  key={prod.id}
                  direction="up"
                  delay={(idx % 3) * 100}
                  className="h-full"
                >
                  <div
                    onClick={() => setSelectedProduct(prod)}
                    className="group relative bg-transparent flex flex-col justify-between cursor-pointer h-full transition-transform duration-300 hover:-translate-y-1"
                  >
                    {/* Image Container — clean rounded media with no white box */}
                    <div className="relative w-full aspect-square rounded-2xl sm:rounded-3xl overflow-hidden bg-neutral-200/40">
                      <Image
                        src={prod.image}
                        alt={prod.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      />

                      {/* Brand Tag Top Left */}
                      <div className="absolute top-3.5 left-3.5 flex flex-col gap-1 items-start">
                        <span className="px-2.5 py-1 rounded-full bg-[#2d3329]/90 text-white text-[10px] font-bold uppercase tracking-wider backdrop-blur-md shadow-sm">
                          {prod.brand}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-emerald-700 text-white text-[9px] font-bold uppercase tracking-wider shadow-sm">
                          +{margin}% Margin
                        </span>
                      </div>

                      {/* Quick View Eye Top Right */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedProduct(prod);
                        }}
                        className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-neutral-900/60 hover:bg-neutral-900 backdrop-blur-md flex items-center justify-center text-white shadow-sm opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Body Content — Sits directly on page bg */}
                    <div className="pt-4 pb-2 px-0.5 flex flex-col justify-between flex-1">
                      <div>
                        {/* ASIN & Rating */}
                        <div className="flex items-center justify-between text-xs text-neutral-500 mb-1.5">
                          <span className="font-mono font-medium">ASIN: {prod.asin}</span>
                          <div className="flex items-center gap-1 text-amber-500">
                            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                            <span className="text-neutral-800 font-bold">{prod.rating}</span>
                          </div>
                        </div>

                        {/* Product Name */}
                        <h4 className="text-base font-bold text-neutral-900 group-hover:text-neutral-700 leading-snug line-clamp-2">
                          {prod.name}
                        </h4>

                        <p className="text-xs text-neutral-600 mt-2 line-clamp-2 leading-relaxed">
                          {prod.description}
                        </p>
                      </div>

                      {/* Bottom Pricing & Add to Cart Action */}
                      <div className="mt-5 pt-3.5 border-t border-neutral-300/70 flex items-center justify-between gap-3">
                        <div>
                          <span className="text-[10px] text-neutral-500 uppercase font-bold block">Wholesale</span>
                          <div className="flex items-baseline gap-1.5">
                            <span className="text-lg font-black text-neutral-900">
                              ${prod.wholesalePrice.toFixed(2)}
                            </span>
                            <span className="text-xs text-neutral-400 line-through">
                              ${prod.msrp.toFixed(2)}
                            </span>
                          </div>
                          <span className="text-[10px] text-neutral-500 block">
                            Case pack: {prod.specs.unitsPerCase} units
                          </span>
                        </div>

                        {/* Add Button */}
                        <button
                          onClick={(e) => handleQuickAdd(prod, e)}
                          className={`px-4 py-2.5 rounded-full text-xs font-bold tracking-wide shadow-sm flex items-center gap-1.5 transition-all ${
                            isAdded
                              ? "bg-emerald-600 text-white"
                              : "bg-[#2d3329] hover:bg-[#1a1f18] text-white hover:shadow active:scale-95"
                          }`}
                        >
                          {isAdded ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span>Added</span>
                            </>
                          ) : (
                            <>
                              <ShoppingBag className="w-3.5 h-3.5" />
                              <span>Add Case</span>
                            </>
                          )}
                        </button>
                      </div>

                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

        </div>

      </div>

    </section>
  );
}
