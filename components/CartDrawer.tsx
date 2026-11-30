"use client";

import React from "react";
import Image from "next/image";
import { X, Trash2, Plus, Minus, ArrowRight, ShieldCheck, Truck, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    cartSubtotal,
    cartCount,
    clearCart,
  } = useCart();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-neutral-900/60 backdrop-blur-sm transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      {/* Drawer Panel */}
      <div className="relative z-10 w-full max-w-lg bg-[#f8f6f2] text-neutral-900 shadow-2xl flex flex-col h-full animate-in slide-in-from-right duration-300">
        
        {/* Drawer Header */}
        <div className="p-6 border-b border-neutral-200/80 flex items-center justify-between bg-white/60 backdrop-blur-md">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#2d3329] text-white flex items-center justify-center">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-neutral-900">
                Wholesale Allocation Cart
              </h2>
              <p className="text-xs text-neutral-500 font-medium">
                {cartCount} {cartCount === 1 ? "Case Pack" : "Case Packs"} Selected
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsCartOpen(false)}
            className="w-8 h-8 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-neutral-600 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <div className="w-16 h-16 rounded-full bg-neutral-200/60 flex items-center justify-center text-neutral-400 mb-4">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h3 className="text-base font-semibold text-neutral-800">
                Your Wholesale Cart is Empty
              </h3>
              <p className="text-xs text-neutral-500 max-w-xs mt-1">
                Browse our brand catalog and add case packs to request allocation and verified brand invoices.
              </p>
              <button
                onClick={() => setIsCartOpen(false)}
                className="mt-6 px-6 py-2.5 rounded-full bg-[#2d3329] hover:bg-[#1f241c] text-white text-xs font-semibold tracking-wide"
              >
                Explore Catalog
              </button>
            </div>
          ) : (
            cart.map((item) => {
              const caseCost = item.product.wholesalePrice * item.product.specs.unitsPerCase;
              const totalItemCost = caseCost * item.quantity;

              return (
                <div
                  key={item.product.id}
                  className="p-4 rounded-2xl bg-white border border-neutral-200/80 shadow-sm flex gap-4"
                >
                  {/* Thumbnail */}
                  <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-neutral-100 flex-shrink-0 border border-neutral-200">
                    <Image
                      src={item.product.image}
                      alt={item.product.name}
                      fill
                      className="object-cover object-center"
                    />
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-[10px] font-bold text-amber-700 uppercase tracking-wider">
                          {item.product.brand} • ASIN: {item.product.asin}
                        </span>
                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          className="text-neutral-400 hover:text-rose-600 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <h4 className="text-xs font-bold text-neutral-900 truncate mt-0.5">
                        {item.product.name}
                      </h4>
                      <p className="text-[11px] text-neutral-500 mt-0.5">
                        ${item.product.wholesalePrice.toFixed(2)}/unit • {item.product.specs.unitsPerCase} units/case
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-3 pt-2 border-t border-neutral-100">
                      {/* Quantity Controls */}
                      <div className="flex items-center gap-2 border border-neutral-200 rounded-lg px-2 py-1 bg-neutral-50">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="text-neutral-600 hover:text-neutral-900"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold text-neutral-800 min-w-[20px] text-center">
                          {item.quantity} {item.quantity === 1 ? "case" : "cases"}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="text-neutral-600 hover:text-neutral-900"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      {/* Total */}
                      <span className="text-xs font-black text-neutral-900">
                        ${totalItemCost.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Drawer Footer / Checkout */}
        {cart.length > 0 && (
          <div className="p-6 border-t border-neutral-200/80 bg-white/80 backdrop-blur-md flex flex-col gap-3">
            {/* Trust badge */}
            <div className="flex items-center gap-3 text-[11px] text-neutral-600 bg-neutral-100/80 p-2.5 rounded-xl border border-neutral-200/60">
              <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span>Includes 100% Brand Authorization LOA & Amazon FBA Prep.</span>
            </div>

            <div className="flex items-center justify-between text-sm font-semibold text-neutral-600 pt-1">
              <span>Estimated Subtotal</span>
              <span className="text-lg font-black text-neutral-900">
                ${cartSubtotal.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>

            <a
              href="#contact"
              onClick={() => setIsCartOpen(false)}
              className="w-full py-3.5 rounded-full bg-[#2d3329] hover:bg-[#1e231b] text-white text-xs sm:text-sm font-bold tracking-wide shadow-md flex items-center justify-center gap-2 transition-all hover:shadow-lg"
            >
              <span>Submit Wholesale Purchase Order</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <button
              onClick={clearCart}
              className="text-[11px] font-semibold text-neutral-400 hover:text-neutral-600 text-center transition-colors"
            >
              Clear Cart
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
