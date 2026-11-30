"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ShoppingBag, Eye, Star, Check, Sparkles } from "lucide-react";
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
    tag: "ABSOLUTE",
    brand: "bare.",
    category: "skin",
    wholesalePrice: 18.5,
    msrp: 38.0,
    asin: "B09X7K2M1L",
    upc: "850021482910",
    moq: 24,
    rating: 4.9,
    reviewsCount: 1420,
    image: "/products/studio/item-1.jpg",
    description: "Cold-pressed botanical illumination elixir with organic squalane. High-velocity Amazon beauty best seller with +51% distributor margin.",
    inStock: true,
    fbaReady: true,
    ungatingGuaranteed: true,
    specs: {
      size: "100ml / 3.4 fl oz",
      caseWeight: "14.2 lbs",
      unitsPerCase: 24,
      shelfLife: "36 Months",
    },
  },
  {
    id: "studio-2",
    name: "purifying mineral mist",
    tag: "DAY / TREATMENT",
    brand: "Sage",
    category: "skin",
    wholesalePrice: 16.0,
    msrp: 34.0,
    asin: "B08Z1N4P7Q",
    upc: "850021482927",
    moq: 24,
    rating: 4.8,
    reviewsCount: 2190,
    image: "/products/studio/item-2.jpg",
    description: "Ultra-fine calming hydration facial mist infused with mountain glacier minerals and niacinamide.",
    inStock: true,
    fbaReady: true,
    ungatingGuaranteed: true,
    specs: {
      size: "120ml / 4.0 fl oz",
      caseWeight: "15.0 lbs",
      unitsPerCase: 24,
      shelfLife: "24 Months",
    },
  },
  {
    id: "studio-3",
    name: "super glow duo set",
    tag: "NATURAL GLOW",
    brand: "Sage Luxe",
    category: "sets",
    wholesalePrice: 32.0,
    msrp: 68.0,
    asin: "B0BN4G8J1P",
    upc: "850021482958",
    moq: 12,
    rating: 5.0,
    reviewsCount: 980,
    image: "/products/studio/item-3.jpg",
    description: "Complete restorative duo: Botanical Nourishing Body Oil pump bottle and concentrated Glow Elixir rollerball.",
    inStock: true,
    fbaReady: true,
    ungatingGuaranteed: true,
    specs: {
      size: "200ml + 30ml Roller",
      caseWeight: "16.8 lbs",
      unitsPerCase: 12,
      shelfLife: "24 Months",
    },
  },
  {
    id: "studio-4",
    name: "barrier recovery daily oil",
    tag: "DEFENCE",
    brand: "bare.",
    category: "skin",
    wholesalePrice: 19.5,
    msrp: 42.0,
    asin: "B0C1M9P3K8",
    upc: "850021482965",
    moq: 24,
    rating: 4.9,
    reviewsCount: 1650,
    image: "/products/studio/item-4.jpg",
    description: "Intense barrier defense treatment oil formulated with rosehip, cold-pressed chia seed, and pure ceramide complex.",
    inStock: true,
    fbaReady: true,
    ungatingGuaranteed: true,
    specs: {
      size: "50ml / 1.7 fl oz",
      caseWeight: "11.5 lbs",
      unitsPerCase: 24,
      shelfLife: "36 Months",
    },
  },
];

const SETS_ITEMS: StudioItem[] = [
  {
    id: "studio-3-set",
    name: "super glow duo set",
    tag: "NATURAL GLOW",
    brand: "Sage Luxe",
    category: "sets",
    wholesalePrice: 32.0,
    msrp: 68.0,
    asin: "B0BN4G8J1P",
    upc: "850021482958",
    moq: 12,
    rating: 5.0,
    reviewsCount: 980,
    image: "/products/studio/item-3.jpg",
    description: "Complete restorative duo: Botanical Nourishing Body Oil pump bottle and concentrated Glow Elixir rollerball.",
    inStock: true,
    fbaReady: true,
    ungatingGuaranteed: true,
    specs: {
      size: "200ml + 30ml Roller",
      caseWeight: "16.8 lbs",
      unitsPerCase: 12,
      shelfLife: "24 Months",
    },
  },
  {
    id: "studio-set-box",
    name: "ultimate 4-step barrier gift set",
    tag: "BARRIER BUNDLE",
    brand: "Sage Luxe",
    category: "sets",
    wholesalePrice: 24.0,
    msrp: 75.0,
    asin: "B0BN4G8J1P",
    upc: "850021482958",
    moq: 12,
    rating: 5.0,
    reviewsCount: 890,
    image: "/products/cat-sets.jpg",
    description: "Luxury embossed rigid gift box containing Cleanser, Serum, Cream, and Gua Sha stone. High holiday sales velocity.",
    inStock: true,
    fbaReady: true,
    ungatingGuaranteed: true,
    specs: {
      size: "4-Piece Set",
      caseWeight: "18.0 lbs",
      unitsPerCase: 12,
      shelfLife: "24 Months",
    },
  },
  {
    id: "studio-set-ceramide",
    name: "ceramide soufflé & mist duo",
    tag: "HYDRATION SET",
    brand: "bare.",
    category: "sets",
    wholesalePrice: 26.5,
    msrp: 62.0,
    asin: "B09L5T8V2X",
    upc: "850021482934",
    moq: 16,
    rating: 4.9,
    reviewsCount: 1120,
    image: "/products/cat-body.jpg",
    description: "Multi-ceramide lipid repair cream combined with mineral face mist for total hydration regimen.",
    inStock: true,
    fbaReady: true,
    ungatingGuaranteed: true,
    specs: {
      size: "200ml + 120ml",
      caseWeight: "15.2 lbs",
      unitsPerCase: 16,
      shelfLife: "30 Months",
    },
  },
  {
    id: "studio-set-polish",
    name: "botanical polish & butter set",
    tag: "BODY RITUAL",
    brand: "bare.",
    category: "sets",
    wholesalePrice: 21.0,
    msrp: 52.0,
    asin: "B09X7K2M1L",
    upc: "850021482910",
    moq: 20,
    rating: 4.9,
    reviewsCount: 1350,
    image: "/products/scrub-open.jpg",
    description: "Finely milled walnut polish paired with whipped raw shea butter soufflé for smooth, nourished skin.",
    inStock: true,
    fbaReady: true,
    ungatingGuaranteed: true,
    specs: {
      size: "280g + 150g",
      caseWeight: "17.0 lbs",
      unitsPerCase: 20,
      shelfLife: "36 Months",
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
            HEADER: "● best sellers    sets" EXACTLY like reference screenshot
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

            {/* Subtle B2B notice */}
            <div className="flex items-center gap-2 text-[11px] sm:text-xs text-neutral-500">
              <span className="w-1.5 h-1.5 rounded-full bg-[#7a8575] flex-shrink-0" />
              <span className="tracking-wide">Direct Authorized Distribution • Fast Amazon AWD / FC Dispatch</span>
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
              const margin = Math.round(((item.msrp - item.wholesalePrice) / item.msrp) * 100);

              return (
                <div
                  key={item.id}
                  onClick={() => setSelectedProduct(item)}
                  className="group relative flex flex-col justify-between py-6 sm:py-10 px-2.5 xs:px-4 sm:px-6 lg:px-8 cursor-pointer transition-colors hover:bg-neutral-900/[0.015]"
                >
                  {/* TOP: Category tag in crisp small uppercase */}
                  <div className="flex flex-col xs:flex-row xs:items-center justify-between gap-1 mb-2 sm:mb-6">
                    <span className="text-[9px] xs:text-[10px] sm:text-[11px] font-bold tracking-[0.14em] sm:tracking-[0.18em] text-neutral-500 uppercase truncate">
                      {item.tag}
                    </span>
                    <span className="text-[8.5px] xs:text-[9px] font-semibold text-emerald-800 bg-emerald-700/10 px-1.5 py-0.5 rounded-full self-start xs:self-auto flex-shrink-0">
                      +{margin}%
                    </span>
                  </div>

                  {/* CENTER: Studio Bottle Image — controlled, sleek, NOT huge */}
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

                  {/* BOTTOM: Minimal Title & Price + Add Button */}
                  <div className="mt-2 sm:mt-6 flex flex-col items-center text-center gap-1.5 sm:gap-2">
                    {/* Lowercase elegant title */}
                    <h4 className="text-[11.5px] xs:text-[13px] sm:text-[14px] font-normal text-neutral-800 tracking-normal hover:text-neutral-950 transition-colors line-clamp-1 sm:line-clamp-none">
                      {item.name}
                    </h4>

                    {/* Price row */}
                    <div className="flex items-center gap-1.5 sm:gap-2 text-[11px] xs:text-[12px] sm:text-[13px] text-neutral-500 font-mono">
                      <span className="font-semibold text-neutral-900">
                        ${item.wholesalePrice.toFixed(2)}
                      </span>
                      <span className="line-through text-neutral-400 text-[10px] sm:text-xs">
                        ${item.msrp.toFixed(2)}
                      </span>
                    </div>

                    {/* Quick Add action button */}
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
                            <span>Added</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="w-3 h-3 flex-shrink-0" />
                            <span>Add Case</span>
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
            BOTTOM SLIDER / PROGRESS INDICATOR (Matching screenshot)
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

          {/* Quick wholesale info row */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-[11px] text-neutral-500">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-neutral-400" />
              Direct Brand Invoices
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-neutral-400" />
              Ungating LOA Included
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-neutral-400" />
              72hr Dispatch to Amazon FBA
            </span>
          </div>

        </div>

      </div>

    </section>
  );
}