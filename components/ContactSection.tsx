"use client";

import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2, ShieldCheck, Building, Clock, ArrowRight } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    storeUrl: "",
    monthlyVolume: "$10,000 - $50,000",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative w-full bg-[#eeeae3] text-neutral-900 py-12 sm:py-24 lg:py-32 px-4 sm:px-10 md:px-14 lg:px-20 border-t border-neutral-300/60 overflow-hidden">
      <div className="max-w-[1440px] mx-auto">
        
        {/* Section Heading */}
        <ScrollReveal direction="up" className="flex flex-col items-center text-center max-w-2xl mx-auto mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-white/80 border border-neutral-300/70 text-[10px] sm:text-[11px] font-bold text-neutral-700 uppercase tracking-wider mb-3 sm:mb-4 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
            <span>Direct B2B Onboarding</span>
          </div>

          <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-neutral-900 tracking-tight leading-tight">
            Partner With Rehman Global Trading LLC
          </h2>

          <p className="mt-3 sm:mt-4 text-xs sm:text-base text-neutral-600 leading-relaxed">
            Apply for direct brand allocations, official invoices for Amazon ungating, and dedicated wholesale pricing tailored to your marketplace volume.
          </p>
        </ScrollReveal>

        {/* Contact Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Direct Contact Info & Verification Badges */}
          <ScrollReveal direction="left" className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Primary Details Card */}
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-neutral-200/80 shadow-md flex flex-col gap-6">
              <div>
                <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider block">
                  Official Entity
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-neutral-900 mt-1">
                  Rehman Global Trading LLC
                </h3>
                <p className="text-xs text-neutral-500 mt-1">
                  Authorized Amazon Brand Distributor &amp; Wholesale Supply Partner
                </p>
              </div>

              {/* Direct Info List */}
              <div className="space-y-4 pt-4 border-t border-neutral-100">
                {/* Email */}
                <a
                  href="mailto:info@rehmanglobaltradingllc.com"
                  className="flex items-start gap-3.5 group p-2 rounded-2xl hover:bg-neutral-50 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-neutral-100 flex items-center justify-center text-neutral-800 flex-shrink-0 group-hover:bg-[#2d3329] group-hover:text-white transition-colors">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold text-neutral-400 uppercase block">
                      Direct Email
                    </span>
                    <span className="text-sm font-bold text-neutral-900 break-all">
                      info@rehmanglobaltradingllc.com
                    </span>
                  </div>
                </a>

                {/* Phone */}
                <a
                  href="tel:+923017457786"
                  className="flex items-start gap-3.5 group p-2 rounded-2xl hover:bg-neutral-50 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-neutral-100 flex items-center justify-center text-neutral-800 flex-shrink-0 group-hover:bg-[#2d3329] group-hover:text-white transition-colors">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold text-neutral-400 uppercase block">
                      Direct Phone &amp; WhatsApp
                    </span>
                    <span className="text-sm font-bold text-neutral-900">
                      +92 0301 7457786
                    </span>
                  </div>
                </a>

                {/* Logistics Hub */}
                <div className="flex items-start gap-3.5 p-2 rounded-2xl">
                  <div className="w-10 h-10 rounded-xl bg-neutral-100 flex items-center justify-center text-neutral-800 flex-shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold text-neutral-400 uppercase block">
                      Distribution &amp; FBA Prep Network
                    </span>
                    <span className="text-sm font-bold text-neutral-900">
                      United States (AWD / FC Hubs) &amp; Global Supply Operations
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Guarantee Callout */}
            <div className="p-6 rounded-3xl bg-[#2d3329] text-white shadow-xl flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-emerald-400">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold">100% Ungating Assurance</h4>
                  <p className="text-xs text-neutral-300">Verified manufacturer invoices accepted by Amazon</p>
                </div>
              </div>
              <p className="text-xs text-neutral-300/90 leading-relaxed">
                Every purchase comes with authorized chain-of-custody documentation and dedicated support for category &amp; brand approval on Seller Central.
              </p>
            </div>

          </ScrollReveal>

          {/* Right Column: Interactive B2B Wholesale Application Form */}
          <ScrollReveal direction="right" delay={100} className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-3xl border border-neutral-200/80 shadow-xl">
            {submitted ? (
              <div className="py-16 text-center flex flex-col items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-neutral-900">
                  Wholesale Application Received!
                </h3>
                <p className="text-sm text-neutral-600 max-w-md mt-2 leading-relaxed">
                  Thank you for contacting <strong>Rehman Global Trading LLC</strong>. An account executive will review your Amazon storefront details and send your brand approval pack &amp; catalog within 4 business hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-8 px-6 py-2.5 rounded-full bg-[#2d3329] text-white text-xs font-semibold"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h3 className="text-xl font-bold text-neutral-900">
                    Apply for Wholesale Account &amp; Price List
                  </h3>
                  <p className="text-xs text-neutral-500 mt-1">
                    Fill out your seller profile below to unlock tier-1 distributor pricing.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-200 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#2d3329]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
                      Business Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="seller@yourcompany.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-200 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#2d3329]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-200 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#2d3329]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
                      Company / Store Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Apex Commerce LLC"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-200 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#2d3329]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
                      Amazon Storefront Link (or Seller ID)
                    </label>
                    <input
                      type="url"
                      placeholder="https://amazon.com/shops/..."
                      value={formData.storeUrl}
                      onChange={(e) => setFormData({ ...formData, storeUrl: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-200 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#2d3329]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
                      Estimated Monthly Purchasing Budget
                    </label>
                    <select
                      value={formData.monthlyVolume}
                      onChange={(e) => setFormData({ ...formData, monthlyVolume: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-200 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#2d3329]"
                    >
                      <option value="$5,000 - $10,000">$5,000 - $10,000</option>
                      <option value="$10,000 - $50,000">$10,000 - $50,000</option>
                      <option value="$50,000 - $100,000">$50,000 - $100,000</option>
                      <option value="$100,000+">$100,000+ (Enterprise)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
                    Specific Brands / ASINs Needed (or Message)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Tell us what brands, categories, or monthly units you are looking to purchase..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-200 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#2d3329]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-full bg-[#2d3329] hover:bg-[#1a1f18] text-white text-sm font-bold tracking-wide shadow-md flex items-center justify-center gap-2 transition-all hover:shadow-lg active:scale-[0.99]"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Wholesale Account Application</span>
                </button>

                <p className="text-[11px] text-neutral-400 text-center">
                  Protected by 256-bit SSL encryption. We never share your seller credentials or storefront metrics.
                </p>
              </form>
            )}
          </ScrollReveal>

        </div>

      </div>
    </section>
  );
}
