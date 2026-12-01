"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Bookmark, Eye, Check } from "lucide-react";
import { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import ScrollReveal from "./ScrollReveal";

interface StudioItem extends Product {
  tag: string;
}

const BEST_SELLERS: StudioItem[] = [
  {
    id: "studio-1",
    name: "illuminating dew essence",
    tag: "SKINCARE",
    brand: "bare.",
    category: "skin",
    wholesalePrice: 0,
    msrp: 0,
    asin: "Category: Skincare",
    upc: "Retail Portfolio",
    moq: 1,
    rating: 0,
    reviewsCount: 0,
    image: "/products/studio/item-1.jpg",
    description: "Skincare serum & essence category sourced from authorized brand partners and distributors for Amazon retail.",
    inStock: true,
    fbaReady: true,
    ungatingGuaranteed: false,
    specs: {
      size: "100ml / 3.4 fl oz",
      caseWeight: "Standard Retail Pack",
      unitsPerCase: 1,
      shelfLife: "Standard Brand Spec",
    },
  },
  {
    id: "studio-2",
    name: "purifying mineral mist",
    tag: "DAILY CARE",
    brand: "Sage",
    category: "skin",
    wholesalePrice: 0,
    msrp: 0,
    asin: "Category: Facial Care",
    upc: "Retail Portfolio",
    moq: 1,
    rating: 0,
    reviewsCount: 0,
    image: "/products/studio/item-2.jpg",
    description: "Facial hydration mist and daily skincare essentials sourced through brand & distributor partnerships.",
    inStock: true,
    fbaReady: true,
    ungatingGuaranteed: false,
    specs: {
      size: "120ml / 4.0 fl oz",
      caseWeight: "Standard Retail Pack",
      unitsPerCase: 1,
      shelfLife: "Standard Brand Spec",
    },
  },
  {
    id: "studio-3",
    name: "super glow duo set",
    tag: "PERSONAL CARE",
    brand: "Sage Luxe",
    category: "sets",
    wholesalePrice: 0,
    msrp: 0,
    asin: "Category: Beauty Sets",
    upc: "Retail Portfolio",
    moq: 1,
    rating: 0,
    reviewsCount: 0,
    image: "/products/studio/item-3.jpg",
    description: "Multi-item skincare and body care bundles managed in our Amazon FBA retail catalog.",
    inStock: true,
    fbaReady: true,
    ungatingGuaranteed: false,
    specs: {
      size: "200ml + 30ml",
      caseWeight: "Standard Retail Pack",
      unitsPerCase: 1,
      shelfLife: "Standard Brand Spec",
    },
  },
  {
    id: "studio-4",
    name: "barrier recovery daily oil",
    tag: "ESSENTIALS",
    brand: "bare.",
    category: "skin",
    wholesalePrice: 0,
    msrp: 0,
    asin: "Category: Skin Oil",
    upc: "Retail Portfolio",
    moq: 1,
    rating: 0,
    reviewsCount: 0,
    image: "/products/studio/item-4.jpg",
    description: "Daily skincare oil category focused on consistent inventory purchasing from authorized suppliers.",
    inStock: true,
    fbaReady: true,
    ungatingGuaranteed: false,
    specs: {
      size: "50ml / 1.7 fl oz",
      caseWeight: "Standard Retail Pack",
      unitsPerCase: 1,
      shelfLife: "Standard Brand Spec",
    },
  },
];

const SETS_ITEMS: StudioItem[] = [
  {
    id: "studio-3-set",
    name: "super glow duo set",
    tag: "GIFT & DUO",
    brand: "Sage Luxe",
    category: "sets",
    wholesalePrice: 0,
    msrp: 0,
    asin: "Category: Skincare Sets",
    upc: "Retail Portfolio",
    moq: 1,
    rating: 0,
    reviewsCount: 0,
    image: "/products/studio/item-3.jpg",
    description: "Coordinated skincare duo sets sourced from authorized distributors for Amazon FBA retail.",
    inStock: true,
    fbaReady: true,
    ungatingGuaranteed: false,
    specs: {
      size: "200ml + 30ml",
      caseWeight: "Standard Retail Pack",
      unitsPerCase: 1,
      shelfLife: "Standard Brand Spec",
    },
  },
  {
    id: "studio-set-box",
    name: "ultimate 4-step barrier gift set",
    tag: "CURATED SET",
    brand: "Sage Luxe",
    category: "sets",
    wholesalePrice: 0,
    msrp: 0,
    asin: "Category: Gift Sets",
    upc: "Retail Portfolio",
    moq: 1,
    rating: 0,
    reviewsCount: 0,
    image: "/products/cat-sets.jpg",
    description: "Multi-piece beauty gift sets purchased from brand suppliers for Amazon marketplace retail.",
    inStock: true,
    fbaReady: true,
    ungatingGuaranteed: false,
    specs: {
      size: "4-Piece Set",
      caseWeight: "Standard Retail Pack",
      unitsPerCase: 1,
      shelfLife: "Standard Brand Spec",
    },
  },
  {
    id: "studio-set-ceramide",
    name: "ceramide soufflé & mist duo",
    tag: "HYDRATION",
    brand: "bare.",
    category: "sets",
    wholesalePrice: 0,
    msrp: 0,
    asin: "Category: Body & Face",
    upc: "Retail Portfolio",
    moq: 1,
    rating: 0,
    reviewsCount: 0,
    image: "/products/cat-body.jpg",
    description: "Body cream and facial mist product line represented within our Amazon FBA wholesale business.",
    inStock: true,
    fbaReady: true,
    ungatingGuaranteed: false,
    specs: {
      size: "200ml + 120ml",
      caseWeight: "Standard Retail Pack",
      unitsPerCase: 1,
      shelfLife: "Standard Brand Spec",
    },
  },
  {
    id: "studio-set-polish",
    name: "botanical polish & butter set",
    tag: "BODY CARE",
    brand: "bare.",
    category: "sets",
    wholesalePrice: 0,
    msrp: 0,
    asin: "Category: Body Care",
    upc: "Retail Portfolio",
    moq: 1,
    rating: 0,
    reviewsCount: 0,
    image: "/products/scrub-open.jpg",
    description: "Exfoliating body care products sourced directly from brands and authorized distributors.",
    inStock: true,
    fbaReady: true,
    ungatingGuaranteed: false,
    specs: {
      size: "280g + 150g",
      caseWeight: "Standard Retail Pack",
      unitsPerCase: 1,
      shelfLife: "Standard Brand Spec",
    },
  },
];

export default function ProductShowcaseSection() {
  const { addToCart, setSelectedProduct } = useCart();
  const [activeTab, setActiveTab] = useState<"bestsellers" | "sets">("bestsellers");
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const currentItems = activeTab === "bestsellers" ? BEST_SELLERS : SETS_ITEMS;

  const handleQuickAdd = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, 1);
    setRecentlyAddedId(product.id);
    setTimeout(() => setRecentlyAddedId(null), 1500);
  };

  return (
    <section id="products" className="relative w-full bg-[#f4f1ec] text-neutral-900 py-12 sm:py-24 lg:py-28 px-3.5 sm:px-8 md:px-12 lg:px-16 border-t border-neutral-300/60 overflow-hidden">
      
      <div className="max-w-[1400px] mx-auto flex flex-col gap-8 sm:gap-14">

        {/* ========================================================
            HEADER: "● best sellers    sets"
            ======================================================== */}
        <ScrollReveal direction="up">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
            
            {/* Tabs */}
            <div className="flex items-center gap-5 sm:gap-8 select-none">
              
              {/* "● best sellers" tab */}
              <button
                onClick={() => setActiveTab("bestsellers")}
                className={`flex items-center gap-2 sm:gap-2.5 text-xl xs:text-2xl sm:text-3xl md:text-4xl transition-colors tracking-tight ${
                  activeTab === "bestsellers"
                    ? "font-medium text-neutral-900"
                    : "font-normal text-neutral-400 hover:text-neutral-700"
                }`}
              >
                <span
                  className={`w-2 sm:w-2.5 h-2 sm:h-2.5 rounded-full transition-opacity ${
                    activeTab === "bestsellers" ? "bg-neutral-900 opacity-100" : "bg-transparent opacity-0"
                  }`}
                />
                <span>best sellers</span>
              </button>

              {/* "sets" tab */}
              <button
                onClick={() => setActiveTab("sets")}
                className={`flex items-center gap-2 sm:gap-2.5 text-xl xs:text-2xl sm:text-3xl md:text-4xl transition-colors tracking-tight ${
                  activeTab === "sets"
                    ? "font-medium text-neutral-900"
                    : "font-normal text-neutral-400 hover:text-neutral-700"
                }`}
              >
                <span
                  className={`w-2 sm:w-2.5 h-2 sm:h-2.5 rounded-full transition-opacity ${
                    activeTab === "sets" ? "bg-neutral-900 opacity-100" : "bg-transparent opacity-0"
                  }`}
                />
                <span>sets</span>
              </button>

            </div>

            {/* Subtle factual note */}
            <div className="flex items-center gap-2 text-[11px] sm:text-xs text-neutral-500">
              <span className="w-1.5 h-1.5 rounded-full bg-[#7a8575] flex-shrink-0" />
              <span className="tracking-wide">Rehman Global Trading LLC • Amazon FBA Wholesale Categories</span>
            </div>

          </div>
        </ScrollReveal>

        {/* ========================================================
            4-COLUMN STUDIO GALLERY (Responsive 2-col on mobile, 4-col on desktop)
            ======================================================== */}
        <ScrollReveal direction="up" delay={150}>
          <div className="grid grid-cols-2 lg:grid-cols-4 border-y border-neutral-300/40 divide-x divide-y lg:divide-y-0 divide-neutral-300/40">
            {currentItems.map((item, idx) => {
              const isAdded = recentlyAddedId === item.id;

              return (
                <div
                  key={item.id}
                  onClick={() => setSelectedProduct(item)}
                  className="group relative flex flex-col justify-between py-6 sm:py-10 px-2.5 xs:px-4 sm:px-6 lg:px-8 cursor-pointer transition-colors hover:bg-neutral-900/[0.015]"
                >
                  {/* TOP: Category tag in crisp small uppercase */}
                  <div className="flex items-center justify-between gap-1 mb-2 sm:mb-6">
                    <span className="text-[9px] xs:text-[10px] sm:text-[11px] font-bold tracking-[0.14em] sm:tracking-[0.18em] text-neutral-500 uppercase truncate">
                      {item.tag}
                    </span>
                    <Eye className="w-3.5 h-3.5 text-neutral-400 group-hover:text-neutral-700 transition-colors flex-shrink-0" />
                  </div>

                  {/* CENTER: Studio Bottle Image */}
                  <div className="relative w-full h-[160px] xs:h-[190px] sm:h-[240px] md:h-[280px] lg:h-[300px] flex items-center justify-center my-2 sm:my-4">
                    <div className="relative w-full h-full max-w-[130px] xs:max-w-[150px] sm:max-w-[190px] flex items-center justify-center">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="(max-width: 640px) 150px, 190px"
                        className="object-contain object-center drop-shadow-md transition-transform duration-500 group-hover:scale-105"
                        priority={idx < 2}
                      />
                    </div>
                  </div>

                  {/* BOTTOM: Minimal Title & Category + Save Button */}
                  <div className="mt-2 sm:mt-6 flex flex-col items-center text-center gap-1.5 sm:gap-2">
                    <h4 className="text-[11.5px] xs:text-[13px] sm:text-[14px] font-normal text-neutral-800 tracking-normal hover:text-neutral-950 transition-colors line-clamp-1 sm:line-clamp-none">
                      {item.name}
                    </h4>

                    <div className="text-[11px] sm:text-[12px] text-neutral-500">
                      <span>{item.specs.size}</span>
                    </div>

                    {/* Quick Save for Inquiry action button */}
                    <div className="mt-1.5 sm:mt-2 w-full flex justify-center">
                      <button
                        onClick={(e) => handleQuickAdd(item, e)}
                        className={`w-full xs:w-auto px-3 sm:px-4 py-1.5 rounded-full text-[10px] sm:text-[11px] font-medium tracking-wide transition-all duration-200 flex items-center justify-center gap-1 sm:gap-1.5 ${
                          isAdded
                            ? "bg-emerald-700 text-white shadow-sm"
                            : "bg-neutral-900/10 hover:bg-neutral-900 hover:text-white text-neutral-800 active:scale-95"
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-3 h-3 flex-shrink-0" />
                            <span>Saved</span>
                          </>
                        ) : (
                          <>
                            <Bookmark className="w-3 h-3 flex-shrink-0" />
                            <span>Save to Inquiry</span>
                          </>
                        )}
                      </button>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        </ScrollReveal>

        {/* ========================================================
            BOTTOM SLIDER INDICATOR
            ======================================================== */}
        <div className="flex flex-col items-center gap-6 pt-2">
          
          {/* Subtle slider bar indicator */}
          <div className="w-32 sm:w-40 h-[3px] bg-neutral-300/60 rounded-full overflow-hidden flex items-center">
            <div
              className={`h-full bg-neutral-800 rounded-full transition-all duration-500 ${
                activeTab === "bestsellers" ? "w-1/2 translate-x-0" : "w-1/2 translate-x-full"
              }`}
            />
          </div>

          {/* Factual model summary row */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-[11px] text-neutral-500">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-neutral-400" />
              Amazon FBA Wholesale
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-neutral-400" />
              Sourcing From Brands &amp; Distributors
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-neutral-400" />
              Rehman Global Trading LLC
            </span>
          </div>

        </div>

      </div>

    </section>
  );
}
