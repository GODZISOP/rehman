"use client";

import React, { useState } from "react";
import { Mail, Phone, Send, CheckCircle2, Building2, User } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import { useSiteConfig } from "@/context/SiteConfigContext";

export default function ContactSection() {
  const { config } = useSiteConfig();
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    inquiryType: "Brand Partnership",
    message: "",
  });

  const companyName = config.companyName || "Rehman Global Trading LLC";
  const ownerName = config.ownerFullName || config.ownerName || "Mr Ateeq Ul Rehman";
  const email = config.email || "info@rehmanglobaltradingllc.com";
  const phone = config.phonePrimary || "+92 301 7457786";
  const phoneTel = config.phonePrimaryTel || "+923017457786";
  const primaryBg = config.theme?.primaryNavy || "#2d3329";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    setSubmitError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          recipientEmail: email,
          companyName,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setSubmitError(data.error || "Unable to send inquiry right now. Please try again.");
        return;
      }
      setSubmitted(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        inquiryType: "Brand Partnership",
        message: "",
      });
    } catch {
      setSubmitError("Network error while sending inquiry. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="relative w-full bg-[#eeeae3] text-neutral-900 py-12 sm:py-24 lg:py-32 px-4 sm:px-10 md:px-14 lg:px-20 border-t border-neutral-300/60 overflow-hidden">
      <div className="max-w-[1440px] mx-auto">
        
        {/* Section Heading */}
        <ScrollReveal direction="up" className="flex flex-col items-center text-center max-w-2xl mx-auto mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-white/80 border border-neutral-300/70 text-[10px] sm:text-[11px] font-bold text-neutral-700 uppercase tracking-wider mb-3 sm:mb-4 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
            <span>{config.contact?.sectionTag || "B2B & Supplier Contact"}</span>
          </div>

          <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-neutral-900 tracking-tight leading-tight">
            Partner With {companyName}
          </h2>

          <p className="mt-3 sm:mt-4 text-xs sm:text-base text-neutral-600 leading-relaxed">
            {config.contact?.tagline ||
              "Rehman Global Trading LLC engages in wholesale trade, product sourcing, e-commerce, retail sales, private label branding, distribution, import, export, and general trading of consumer goods and other lawful products."}
          </p>
        </ScrollReveal>

        {/* Contact Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Direct Contact Info & Business Model Clarity */}
          <ScrollReveal direction="left" className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Primary Details Card */}
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-neutral-200/80 shadow-md flex flex-col gap-6">
              <div>
                <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider block">
                  {config.contact?.cardTitle || "Official Entity"}
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-neutral-900 mt-1">
                  {companyName}
                </h3>
                <p className="text-xs text-neutral-500 mt-1">
                  {config.contact?.entitySubtitle || "Amazon FBA Wholesale Business"}
                </p>
              </div>

              {/* Direct Info List */}
              <div className="space-y-4 pt-4 border-t border-neutral-100">
                {/* Contact Person / Management */}
                <div className="flex items-start gap-3.5 p-2 rounded-2xl">
                  <div className="w-10 h-10 rounded-xl bg-neutral-100 flex items-center justify-center text-neutral-800 flex-shrink-0">
                    <User className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold text-neutral-400 uppercase block">
                      {config.contact?.labels?.management || "Contact Person"}
                    </span>
                    <span className="text-sm font-bold text-neutral-900">
                      {ownerName}
                    </span>
                  </div>
                </div>

                {/* Email */}
                <a
                  href={`mailto:${email}`}
                  className="flex items-start gap-3.5 group p-2 rounded-2xl hover:bg-neutral-50 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-neutral-100 flex items-center justify-center text-neutral-800 flex-shrink-0 group-hover:bg-[#2d3329] group-hover:text-white transition-colors">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold text-neutral-400 uppercase block">
                      {config.contact?.labels?.email || "Direct Email"}
                    </span>
                    <span className="text-sm font-bold text-neutral-900 break-all">
                      {email}
                    </span>
                  </div>
                </a>

                {/* Phone */}
                <a
                  href={`tel:${phoneTel}`}
                  className="flex items-start gap-3.5 group p-2 rounded-2xl hover:bg-neutral-50 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-neutral-100 flex items-center justify-center text-neutral-800 flex-shrink-0 group-hover:bg-[#2d3329] group-hover:text-white transition-colors">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold text-neutral-400 uppercase block">
                      {config.contact?.labels?.phone || "Direct Phone & WhatsApp"}
                    </span>
                    <span className="text-sm font-bold text-neutral-900">
                      {phone}
                    </span>
                  </div>
                </a>
              </div>
            </div>

            {/* Honest Business Model Note */}
            <div style={{ backgroundColor: primaryBg }} className="p-6 rounded-3xl text-white shadow-xl flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-amber-400 flex-shrink-0">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold">
                    {config.contact?.scopeTitle || "Core Business Scope"}
                  </h4>
                  <p className="text-xs text-neutral-300">
                    {config.contact?.scopeSubtitle || "Amazon FBA Wholesale & General Trading"}
                  </p>
                </div>
              </div>
              <p className="text-xs text-neutral-300/90 leading-relaxed">
                {config.about?.mission ||
                  `${companyName} engages in wholesale trade, product sourcing, e-commerce, retail sales, private label branding, distribution, import, export, and general trading of consumer goods and other lawful products. We source from brands and distributors to operate our business on Amazon.`}
              </p>
            </div>

          </ScrollReveal>

          {/* Right Column: Interactive B2B & Brand Inquiry Form */}
          <ScrollReveal direction="right" delay={100} className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-3xl border border-neutral-200/80 shadow-xl">
            {submitted ? (
              <div className="py-16 text-center flex flex-col items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-neutral-900">
                  Inquiry Received
                </h3>
                <p className="text-sm text-neutral-600 max-w-md mt-2 leading-relaxed">
                  {config.contact?.formSuccess ||
                    `Thank you for contacting ${companyName}. Our team will review your message and get back to you via email or phone.`}
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  style={{ backgroundColor: primaryBg }}
                  className="mt-8 px-6 py-2.5 rounded-full text-white text-xs font-semibold"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h3 className="text-xl font-bold text-neutral-900">
                    {config.contact?.formTitle || "Brand & Distributor Inquiry Form"}
                  </h3>
                  <p className="text-xs text-neutral-500 mt-1">
                    {config.contact?.formSubtitle ||
                      "Brands, suppliers, and distributors can reach out below to connect with our purchasing team."}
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
                      placeholder="Your full name"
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
                      placeholder="name@company.com"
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
                      placeholder="Phone number"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-200 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#2d3329]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
                      Company / Brand Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Your brand or distributor name"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-200 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#2d3329]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
                    Inquiry Type
                  </label>
                  <select
                    value={formData.inquiryType}
                    onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-200 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#2d3329]"
                  >
                    <option value="Brand Partnership">Brand Partnership</option>
                    <option value="Wholesale / Distributor Supply">Wholesale / Distributor Supply</option>
                    <option value="General Business Inquiry">General Business Inquiry</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
                    Message
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Share details about your brand, catalog, or inquiry..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-200 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#2d3329]"
                  />
                </div>

                {submitError && (
                  <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs font-medium text-red-700">
                    {submitError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={sending}
                  className="w-full py-4 rounded-full bg-[#2d3329] hover:bg-[#1a1f18] disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-bold tracking-wide shadow-md flex items-center justify-center gap-2 transition-all hover:shadow-lg active:scale-[0.99]"
                >
                  <Send className="w-4 h-4" />
                  <span>{sending ? "Sending Inquiry..." : "Submit Inquiry"}</span>
                </button>
              </form>
            )}
          </ScrollReveal>

        </div>

      </div>
    </section>
  );
}
