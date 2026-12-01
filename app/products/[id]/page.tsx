"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Bookmark,
  Check,
  ChevronRight,
  Mail,
  Minus,
  Package,
  Plus,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileQuickBar from "@/components/MobileQuickBar";
import { useSiteConfig } from "@/context/SiteConfigContext";
import { useCart } from "@/context/CartContext";
import type { CatalogProduct } from "@/components/ProductShowcaseSection";

function formatUsd(price?: string | number) {
  const num = Number(String(price ?? "").replace(/[^0-9.]/g, ""));
  if (!Number.isFinite(num) || num <= 0) return null;
  return `$${num % 1 === 0 ? num.toFixed(0) : num.toFixed(2)}`;
}

type DetailTab = "overview" | "wholesale" | "sourcing" | "policy";

export default function ProductDetailPage() {
  const params = useParams<{ id: string }>();
  const rawId = decodeURIComponent(String(params?.id || ""));
  const { config } = useSiteConfig();
  const { addToCart, cart } = useCart();

  const [qty, setQty] = useState(1);
  const [purchaseMode, setPurchaseMode] = useState<"single" | "bulk">("single");
  const [activeTab, setActiveTab] = useState<DetailTab>("overview");

  const companyName = config.companyName || "Rehman Global Trading LLC";
  const email = config.email || "info@rehmanglobaltradingllc.com";
  const phone = config.phonePrimary || "+92 301 7457786";

  const allProducts: CatalogProduct[] = Array.isArray(config.products) ? config.products : [];
  const product = allProducts.find((p) => p.id === rawId);
  const relatedProducts = allProducts.filter((p) => p.id !== rawId).slice(0, 4);

  const numericPrice = Number(String(product?.price ?? "").replace(/[^0-9.]/g, "")) || 0;
  const bulkPrice = numericPrice > 0 ? Math.max(1, numericPrice * 0.9) : 0;

  const handleSave = (item: CatalogProduct) => {
    const unitPrice = purchaseMode === "bulk" && bulkPrice > 0 ? bulkPrice : numericPrice;
    addToCart(
      {
        id: item.id,
        name: item.name,
        brand: companyName,
        category: "sets",
        wholesalePrice: unitPrice,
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
      },
      qty
    );
  };

  const mainImage = product?.image || "/products/studio/item-1.jpg";

  return (
    <div className="min-h-screen bg-[#f5f4ef] text-[#1c231c] flex flex-col justify-between pb-20 lg:pb-0">
      <div>
        <Navbar />

        <main className="max-w-[1220px] mx-auto px-4 sm:px-8 md:px-12 py-8 sm:py-10">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-1.5 text-xs text-neutral-500 mb-7 flex-wrap">
            <Link href="/" className="hover:text-neutral-900 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-neutral-400" />
            <Link href="/products" className="hover:text-neutral-900 transition-colors">
              Products
            </Link>
            {product && (
              <>
                <ChevronRight className="w-3.5 h-3.5 text-neutral-400" />
                <span className="text-neutral-900 font-medium truncate max-w-[260px]">
                  {product.name}
                </span>
              </>
            )}
          </nav>

          {!product ? (
            <div className="p-12 bg-white border border-neutral-300/80 text-center flex flex-col items-center gap-3">
              <Package className="w-10 h-10 text-neutral-400" />
              <h1 className="text-xl font-bold text-neutral-900">Product Not Found</h1>
              <p className="text-sm text-neutral-600">
                This product may have been removed or updated in the catalog.
              </p>
              <Link
                href="/products"
                className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 bg-[#222f22] text-white text-xs font-semibold"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Products</span>
              </Link>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                {/* LEFT COLUMN: Framed Image */}
                <div className="lg:col-span-6 flex flex-col">
                  <div className="p-3 sm:p-4 bg-white border border-neutral-300/80">
                    <div className="relative w-full aspect-square bg-[#e3eae1] overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={mainImage}
                        alt={product.name}
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                  </div>
                </div>

                {/* RIGHT COLUMN: Editorial Product Details */}
                <div className="lg:col-span-6 flex flex-col">
                  {/* Title + Badge */}
                  <div className="flex items-start justify-between gap-4">
                    <h1
                      className="text-2xl sm:text-3xl lg:text-[34px] font-serif font-normal tracking-tight text-[#1c231c] leading-tight uppercase"
                      style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
                    >
                      {product.name}
                    </h1>
                    {product.featured && (
                      <span className="px-3 py-1 bg-[#81937d] text-white text-[11px] font-medium tracking-wide flex-shrink-0">
                        Featured
                      </span>
                    )}
                  </div>

                  {/* Category | SKU */}
                  <div className="mt-2.5 flex flex-wrap items-center gap-2.5 text-xs text-neutral-600">
                    <span>{product.category || "Consumer Goods"}</span>
                    {product.sku && (
                      <>
                        <span className="text-neutral-300">|</span>
                        <span className="font-mono text-neutral-500">SKU: {product.sku}</span>
                      </>
                    )}
                    <span className="text-neutral-300">|</span>
                    <span className="text-[#222f22] font-medium">Wholesale &amp; Retail</span>
                  </div>

                  {/* Price */}
                  {formatUsd(product.price) && (
                    <div className="mt-4 flex items-baseline gap-2.5">
                      <span className="text-3xl font-normal text-[#1c231c]">
                        {formatUsd(product.price)}
                      </span>
                      <span className="text-xs text-neutral-500">
                        USD &bull; Direct brand &amp; distributor supply
                      </span>
                    </div>
                  )}

                  {/* Quantity */}
                  <div className="mt-6">
                    <div className="text-xs font-medium text-neutral-700 mb-2">
                      Inquiry Quantity
                    </div>
                    <div className="inline-flex items-center gap-4 px-3 py-1.5 rounded-full bg-[#e6eae3] border border-neutral-300/60">
                      <button
                        type="button"
                        onClick={() => setQty((q) => Math.max(1, q - 1))}
                        className="w-6 h-6 flex items-center justify-center text-neutral-700 hover:text-neutral-950"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-sm font-medium w-6 text-center">{qty}</span>
                      <button
                        type="button"
                        onClick={() => setQty((q) => q + 1)}
                        className="w-6 h-6 flex items-center justify-center text-neutral-700 hover:text-neutral-950"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Order Type Radio Options */}
                  <div className="mt-5 flex flex-col gap-2.5 text-xs">
                    <label className="flex items-center justify-between cursor-pointer py-1">
                      <span className="flex items-center gap-2.5">
                        <input
                          type="radio"
                          name="purchaseMode"
                          checked={purchaseMode === "single"}
                          onChange={() => setPurchaseMode("single")}
                          className="accent-[#222f22]"
                        />
                        <span className="text-neutral-800 font-medium">Standard Wholesale Order</span>
                      </span>
                      {formatUsd(numericPrice) && (
                        <span className="font-semibold text-neutral-900">{formatUsd(numericPrice)}</span>
                      )}
                    </label>

                    <label className="flex items-center justify-between cursor-pointer py-1">
                      <span className="flex items-center gap-2.5">
                        <input
                          type="radio"
                          name="purchaseMode"
                          checked={purchaseMode === "bulk"}
                          onChange={() => setPurchaseMode("bulk")}
                          className="accent-[#222f22]"
                        />
                        <span className="text-neutral-600">Bulk / Case Volume Inquiry (10% Est.)</span>
                      </span>
                      {formatUsd(bulkPrice) && (
                        <span className="font-semibold text-neutral-700">{formatUsd(bulkPrice)}</span>
                      )}
                    </label>
                  </div>

                  {/* Primary & Secondary Action Buttons */}
                  <div className="mt-6 flex flex-col gap-2.5">
                    {(() => {
                      const isAdded = cart.some((i) => i.product.id === product.id);
                      return (
                        <button
                          type="button"
                          onClick={() => handleSave(product)}
                          className={`w-full py-3.5 px-5 text-xs sm:text-sm font-medium tracking-wide transition-colors flex items-center justify-center gap-2 ${
                            isAdded
                              ? "bg-emerald-800 text-white"
                              : "bg-[#222f22] hover:bg-[#162016] text-white"
                          }`}
                        >
                          {isAdded ? (
                            <>
                              <Check className="w-4 h-4" />
                              <span>Added to Inquiry List</span>
                            </>
                          ) : (
                            <>
                              <Bookmark className="w-4 h-4" />
                              <span>Add to Inquiry List</span>
                            </>
                          )}
                        </button>
                      );
                    })()}

                    <Link
                      href="/#contact"
                      className="w-full py-3.5 px-5 border border-[#222f22] hover:bg-white text-[#222f22] text-xs sm:text-sm font-medium tracking-wide transition-colors flex items-center justify-center gap-2"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Send Direct Inquiry</span>
                    </Link>
                  </div>

                  {/* Tabbed Details Section */}
                  <div className="mt-8">
                    <div className="grid grid-cols-4 border-b border-neutral-300/80 text-xs">
                      {(
                        [
                          { id: "overview", label: "Overview" },
                          { id: "wholesale", label: "Wholesale" },
                          { id: "sourcing", label: "Sourcing" },
                          { id: "policy", label: "Contact" },
                        ] as { id: DetailTab; label: string }[]
                      ).map((tab) => (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setActiveTab(tab.id)}
                          className={`pb-2.5 text-center transition-colors border-b-2 -mb-px ${
                            activeTab === tab.id
                              ? "border-[#222f22] text-[#1c231c] font-semibold"
                              : "border-transparent text-neutral-500 hover:text-neutral-800"
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>

                    <div className="pt-4 text-xs sm:text-[13px] text-neutral-700 leading-relaxed space-y-3">
                      {activeTab === "overview" && (
                        <>
                          <p>
                            {product.description ||
                              `${product.name} is part of ${companyName}'s verified consumer goods portfolio.`}
                          </p>
                          <p>
                            Managed under our wholesale trade, e-commerce, and retail distribution operations across authorized brand and supplier channels.
                          </p>
                        </>
                      )}

                      {activeTab === "wholesale" && (
                        <>
                          <p>
                            {companyName} operates under the Amazon FBA Wholesale and B2B distribution model, maintaining consistent inventory quality and brand compliance.
                          </p>
                          <p>
                            Use &ldquo;Add to Inquiry List&rdquo; or contact our purchasing team directly for case quantities, availability, and wholesale terms.
                          </p>
                        </>
                      )}

                      {activeTab === "sourcing" && (
                        <>
                          <p>
                            All consumer goods and lawful products are sourced directly from authorized brand owners, manufacturers, and verified wholesale distributors.
                          </p>
                          <p>
                            We also support private label branding, import, export, and general trading partnerships.
                          </p>
                        </>
                      )}

                      {activeTab === "policy" && (
                        <>
                          <p>
                            Direct Email:{" "}
                            <a href={`mailto:${email}`} className="underline font-medium text-neutral-900">
                              {email}
                            </a>
                          </p>
                          <p>Direct Phone &amp; WhatsApp: {phone}</p>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Related Products */}
              {relatedProducts.length > 0 && (
                <div className="mt-16 pt-10 border-t border-neutral-300/70">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg sm:text-xl font-serif text-[#1c231c]">
                      More Products
                    </h2>
                    <Link href="/products" className="text-xs font-medium text-neutral-700 hover:underline">
                      View All &rarr;
                    </Link>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {relatedProducts.map((rel) => (
                      <Link
                        key={rel.id}
                        href={`/products/${encodeURIComponent(rel.id)}`}
                        className="bg-white border border-neutral-300/80 p-3 block group hover:border-[#222f22] transition-colors"
                      >
                        <div className="aspect-[4/3] bg-[#e3eae1] overflow-hidden mb-3">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={rel.image || "/products/studio/item-1.jpg"}
                            alt={rel.name}
                            className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="text-neutral-500">{rel.category}</span>
                          {formatUsd(rel.price) && (
                            <span className="font-semibold text-[#1c231c]">
                              {formatUsd(rel.price)}
                            </span>
                          )}
                        </div>
                        <div className="text-sm font-medium text-[#1c231c] mt-1 line-clamp-1 group-hover:underline">
                          {rel.name}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </main>
      </div>

      <Footer />
      <MobileQuickBar />
    </div>
  );
}
