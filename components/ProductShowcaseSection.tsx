"use client";

import React from "react";
import Link from "next/link";
import { Bookmark, Check, ArrowRight, Package } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useSiteConfig } from "@/context/SiteConfigContext";

export interface CatalogProduct {
  id: string;
  name: string;
  category?: string;
  sku?: string;
  price?: string | number;
  description?: string;
  image?: string;
  featured?: boolean;
}

function formatUsd(price?: string | number) {
  const num = Number(String(price ?? "").replace(/[^0-9.]/g, ""));
  if (!Number.isFinite(num) || num <= 0) return null;
  return `$${num.toFixed(2)}`;
}

export default function ProductShowcaseSection() {
  const { config } = useSiteConfig();
  const { addToCart, cart } = useCart();

  const allProducts: CatalogProduct[] = Array.isArray(config.products) ? config.products : [];
  const featuredProducts = allProducts.filter((p) => p.featured);
  const displayProducts = featuredProducts.length > 0 ? featuredProducts : allProducts.slice(0, 4);

  const handleSave = (item: CatalogProduct) => {
    const numericPrice = Number(String(item.price ?? "").replace(/[^0-9.]/g, "")) || 0;
    addToCart({
      id: item.id,
      name: item.name,
      brand: config.companyName || "Rehman Global Trading LLC",
      category: "sets",
      wholesalePrice: numericPrice,
      msrp: numericPrice,
      asin: item.sku || "Wholesale",
      upc: item.category || "Catalog",
      moq: 1,
      rating: 0,
      reviewsCount: 0,
      image: item.image || "/products/studio/item-1.jpg",
      description: item.description || "",
      inStock: true,
      fbaReady: true,
      ungatingGuaranteed: false,
      specs: {
        size: item.sku || "Standard",
        caseWeight: "Standard Pack",
        unitsPerCase: 1,
        shelfLife: "Standard",
      },
    });
  };

  return (
    <section
      id="products"
      className="w-full bg-[#f6f3ed] text-neutral-900 py-14 sm:py-20 px-4 sm:px-10 md:px-14 lg:px-20 border-t border-neutral-300/60"
    >
      <div className="max-w-[1440px] mx-auto flex flex-col gap-8 sm:gap-10">
        {/* Clean Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-neutral-300/70 pb-6">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-neutral-500 block mb-1.5">
              Featured Catalog
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-neutral-900 tracking-tight">
              Featured Products
            </h2>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2d3329] hover:bg-[#1f241c] text-white text-xs sm:text-sm font-semibold transition-colors self-start sm:self-auto"
          >
            <span>View All Products ({allProducts.length})</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Featured Products Grid */}
        {displayProducts.length === 0 ? (
          <div className="p-10 rounded-2xl bg-white border border-neutral-200 text-center text-sm text-neutral-500 flex flex-col items-center gap-2">
            <Package className="w-8 h-8 text-neutral-400" />
            <p>No featured products yet. Add products and mark them Featured in the Admin Panel.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {displayProducts.map((item) => {
              const isAdded = cart.some((i) => i.product.id === item.id);
              const detailHref = `/products/${encodeURIComponent(item.id)}`;
              const priceLabel = formatUsd(item.price);
              return (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-neutral-200/90 overflow-hidden flex flex-col justify-between transition-shadow hover:shadow-md group"
                >
                  <Link href={detailHref} className="block flex-1">
                    <div className="relative w-full aspect-[4/3] bg-neutral-100 overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.image || "/products/studio/item-1.jpg"}
                        alt={item.name}
                        className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                      />
                      {item.category && (
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-white/90 backdrop-blur-sm text-[10px] font-bold uppercase tracking-wider text-neutral-800 border border-neutral-200/80">
                          {item.category}
                        </span>
                      )}
                    </div>

                    <div className="p-5">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        {item.sku ? (
                          <span className="text-[11px] font-mono text-neutral-400">
                            {item.sku}
                          </span>
                        ) : (
                          <span />
                        )}
                        {priceLabel && (
                          <span className="text-sm font-extrabold text-[#2d3329]">
                            {priceLabel}
                          </span>
                        )}
                      </div>
                      <h3 className="text-base font-bold text-neutral-900 leading-snug group-hover:underline">
                        {item.name}
                      </h3>
                      {item.description && (
                        <p className="text-xs text-neutral-600 mt-2 leading-relaxed line-clamp-3">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </Link>

                  <div className="px-5 pb-5 pt-2">
                    <button
                      type="button"
                      onClick={() => handleSave(item)}
                      className={`w-full py-2.5 px-3 rounded-xl text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 ${
                        isAdded
                          ? "bg-emerald-700 text-white"
                          : "bg-neutral-100 hover:bg-[#2d3329] hover:text-white text-neutral-800"
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Saved</span>
                        </>
                      ) : (
                        <>
                          <Bookmark className="w-3.5 h-3.5" />
                          <span>Save to Inquiry</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
