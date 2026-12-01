"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Bookmark, Check, Search, Package, ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileQuickBar from "@/components/MobileQuickBar";
import { useSiteConfig } from "@/context/SiteConfigContext";
import { useCart } from "@/context/CartContext";
import type { CatalogProduct } from "@/components/ProductShowcaseSection";

function formatUsd(price?: string | number) {
  const num = Number(String(price ?? "").replace(/[^0-9.]/g, ""));
  if (!Number.isFinite(num) || num <= 0) return null;
  return `$${num.toFixed(2)}`;
}

export default function ProductsPage() {
  const { config } = useSiteConfig();
  const { addToCart, cart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const allProducts: CatalogProduct[] = useMemo(
    () => (Array.isArray(config.products) ? config.products : []),
    [config.products]
  );

  const categories = useMemo(() => {
    const set = new Set<string>();
    allProducts.forEach((p) => {
      if (p.category) set.add(p.category);
    });
    return ["All", ...Array.from(set)];
  }, [allProducts]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allProducts.filter((p) => {
      const catMatch = selectedCategory === "All" || p.category === selectedCategory;
      const queryMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        (p.category || "").toLowerCase().includes(q) ||
        (p.sku || "").toLowerCase().includes(q) ||
        (p.description || "").toLowerCase().includes(q);
      return catMatch && queryMatch;
    });
  }, [allProducts, selectedCategory, searchQuery]);

  const handleSave = (item: CatalogProduct) => {
    addToCart({
      id: item.id,
      name: item.name,
      brand: config.companyName || "Rehman Global Trading LLC",
      category: "sets",
      wholesalePrice: 0,
      msrp: 0,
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
    <div
      style={{ backgroundColor: config.theme?.bgLight || "#eeeae3" }}
      className="min-h-screen flex flex-col justify-between pb-20 lg:pb-0"
    >
      <div>
        <Navbar />

        <main className="max-w-[1440px] mx-auto px-4 sm:px-10 md:px-14 lg:px-20 py-10 sm:py-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-neutral-300/70 pb-6 mb-8">
            <div>
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-600 hover:text-neutral-900 mb-3"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Home</span>
              </Link>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 tracking-tight">
                Products Catalog
              </h1>
              <p className="text-sm text-neutral-600 mt-1.5 max-w-2xl">
                Browse consumer goods and wholesale product lines managed by{" "}
                {config.companyName || "Rehman Global Trading LLC"}.
              </p>
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search products, SKU..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-neutral-200 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#2d3329]"
              />
            </div>
          </div>

          {/* Category Filter Pills */}
          {categories.length > 1 && (
            <div className="flex flex-wrap items-center gap-2 mb-8">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                    selectedCategory === cat
                      ? "bg-[#2d3329] text-white"
                      : "bg-white text-neutral-700 border border-neutral-200 hover:bg-neutral-50"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}

          {/* Products Grid */}
          {filteredProducts.length === 0 ? (
            <div className="p-12 rounded-2xl bg-white border border-neutral-200 text-center text-sm text-neutral-500 flex flex-col items-center gap-2">
              <Package className="w-8 h-8 text-neutral-400" />
              <p>No products matched your filter.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filteredProducts.map((item) => {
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
                        {item.featured && (
                          <span className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-[#2d3329] text-[10px] font-bold uppercase tracking-wider text-white">
                            Featured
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
                        <h2 className="text-base font-bold text-neutral-900 leading-snug group-hover:underline">
                          {item.name}
                        </h2>
                        {item.description && (
                          <p className="text-xs text-neutral-600 mt-2 leading-relaxed">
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
        </main>
      </div>

      <Footer />
      <MobileQuickBar />
    </div>
  );
}
