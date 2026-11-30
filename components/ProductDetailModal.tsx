"use client";

import React, { useState } from "react";
import Image from "next/image";
import { X, Star, ShieldCheck, Box, PackageCheck, TrendingUp, Check, ShoppingBag, ArrowUpRight } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function ProductDetailModal() {
  const { selectedProduct, setSelectedProduct, addToCart } = useCart();
  const [caseQuantity, setCaseQuantity] = useState(1);
  const [addedNotice, setAddedNotice] = useState(false);

  if (!selectedProduct) return null;

  const marginPercent = Math.round(
    ((selectedProduct.msrp - selectedProduct.wholesalePrice) / selectedProduct.msrp) * 100
  );

  const handleAdd = () => {
    addToCart(selectedProduct, caseQuantity);
    setAddedNotice(true);
    setTimeout(() => {
      setAddedNotice(false);
      setSelectedProduct(null);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-neutral-900/60 backdrop-blur-md transition-opacity"
        onClick={() => setSelectedProduct(null)}
      />

      {/* Modal Box */}
      <div className="relative z-10 w-full max-w-3xl bg-[#f7f5f0] text-neutral-900 rounded-[28px] sm:rounded-[36px] overflow-hidden shadow-2xl border border-white/80 animate-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button
          onClick={() => setSelectedProduct(null)}
          className="absolute top-5 right-5 z-20 w-9 h-9 rounded-full bg-white/80 hover:bg-white flex items-center justify-center text-neutral-700 shadow-sm border border-neutral-200/80 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 max-h-[90vh] overflow-y-auto">
          
          {/* Left: Product Image & Badges */}
          <div className="md:col-span-5 relative bg-white p-6 sm:p-8 flex flex-col justify-center items-center border-b md:border-b-0 md:border-r border-neutral-200/80">
            <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-neutral-100 shadow-inner">
              <Image
                src={selectedProduct.image}
                alt={selectedProduct.name}
                fill
                className="object-cover object-center"
              />
            </div>

            {/* Quick Spec Pills */}
            <div className="w-full mt-4 grid grid-cols-2 gap-2 text-center">
              <div className="p-2.5 rounded-xl bg-neutral-50 border border-neutral-200/70">
                <span className="block text-[10px] text-neutral-400 font-semibold uppercase">Amazon ASIN</span>
                <span className="text-xs font-bold text-neutral-800">{selectedProduct.asin}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-neutral-50 border border-neutral-200/70">
                <span className="block text-[10px] text-neutral-400 font-semibold uppercase">Profit Margin</span>
                <span className="text-xs font-black text-emerald-600">+{marginPercent}% ROI</span>
              </div>
            </div>
          </div>

          {/* Right: Detailed Wholesale Specs & Order Action */}
          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              {/* Brand & Category */}
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2.5 py-1 rounded-full bg-[#3d4537] text-white text-[10px] font-bold uppercase tracking-wider">
                  {selectedProduct.brand}
                </span>
                <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">
                  {selectedProduct.category} Catalog
                </span>
              </div>

              {/* Title */}
              <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 leading-tight">
                {selectedProduct.name}
              </h2>

              {/* Rating */}
              <div className="flex items-center gap-2 mt-2">
                <div className="flex items-center text-amber-500">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                </div>
                <span className="text-xs font-bold text-neutral-800">{selectedProduct.rating}</span>
                <span className="text-xs text-neutral-400">({selectedProduct.reviewsCount.toLocaleString()} Amazon reviews)</span>
              </div>

              {/* Pricing Grid */}
              <div className="mt-5 p-4 rounded-2xl bg-white border border-neutral-200/80 shadow-sm flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold text-neutral-400 block">Wholesale Cost</span>
                  <span className="text-2xl font-black text-neutral-900">
                    ${selectedProduct.wholesalePrice.toFixed(2)}
                    <span className="text-xs font-normal text-neutral-500"> / unit</span>
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] uppercase font-bold text-neutral-400 block">Amazon BuyBox MSRP</span>
                  <span className="text-base font-bold text-neutral-500 line-through">
                    ${selectedProduct.msrp.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Description */}
              <p className="mt-4 text-xs sm:text-sm text-neutral-600 leading-relaxed">
                {selectedProduct.description}
              </p>

              {/* Verified Badges */}
              <div className="mt-4 space-y-2">
                <div className="flex items-center gap-2 text-xs text-neutral-700 font-medium">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>Guaranteed Brand LOA & Authentic Invoice for Ungating</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-neutral-700 font-medium">
                  <PackageCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>Amazon FBA Prep (FNSKU, Polybag, Palletizing) Available</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-neutral-700 font-medium">
                  <Box className="w-4 h-4 text-neutral-600 flex-shrink-0" />
                  <span>Case Pack: {selectedProduct.specs.unitsPerCase} Units • Weight: {selectedProduct.specs.caseWeight}</span>
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="mt-6 pt-5 border-t border-neutral-200 flex flex-col sm:flex-row items-center gap-3">
              {/* Quantity */}
              <div className="flex items-center justify-between w-full sm:w-auto border border-neutral-300 rounded-full px-4 py-2.5 bg-white">
                <span className="text-xs text-neutral-500 mr-3">Cases:</span>
                <select
                  value={caseQuantity}
                  onChange={(e) => setCaseQuantity(Number(e.target.value))}
                  className="bg-transparent text-sm font-bold text-neutral-900 focus:outline-none cursor-pointer"
                >
                  {[1, 2, 5, 10, 20, 50].map((num) => (
                    <option key={num} value={num}>
                      {num} ({num * selectedProduct.specs.unitsPerCase} units)
                    </option>
                  ))}
                </select>
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={handleAdd}
                disabled={addedNotice}
                className={`flex-1 w-full py-3 px-6 rounded-full text-xs sm:text-sm font-bold tracking-wide shadow-md flex items-center justify-center gap-2 transition-all ${
                  addedNotice
                    ? "bg-emerald-600 text-white"
                    : "bg-[#2d3329] hover:bg-[#1d221a] text-white hover:shadow-lg active:scale-[0.98]"
                }`}
              >
                {addedNotice ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added Case Pack to PO!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Wholesale Cart</span>
                  </>
                )}
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
