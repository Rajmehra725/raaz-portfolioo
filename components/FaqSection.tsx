// components/FaqSection.tsx
"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronDown, FiHelpCircle, FiArrowUpRight, FiSearch } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import Link from "next/link";
import { FAQ_DATA, PERSONAL_INFO } from "@/data/portfolioData";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", ...Array.from(new Set(FAQ_DATA.map((item) => item.category)))];

  const filteredFaqs = FAQ_DATA.filter((faq) => {
    const matchesCategory = selectedCategory === "All" || faq.category === selectedCategory;
    const query = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !query ||
      faq.question.toLowerCase().includes(query) ||
      faq.answer.toLowerCase().includes(query) ||
      faq.category.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  const toggleAccordion = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  // Structured Data Schema for Google Search FAQ Rich Snippets
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_DATA.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  const safeFaqSchema = JSON.stringify(faqSchema).replace(/</g, "\\u003c");

  return (
    <section
      id="faq"
      className="py-24 sm:py-32 relative bg-[#05070D] border-t border-white/5"
    >
      {/* FAQ Schema Injector */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeFaqSchema }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Editorial Eyebrow */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-14 pb-6 border-b border-white/5">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono tracking-[0.25em] text-[#38BDF8] uppercase font-bold">
              07 // KNOWLEDGE & DISCOVERABILITY
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
            <span className="text-xs font-mono text-[#64748B] uppercase">
              ANSWER ENGINE OPTIMIZATION (AEO)
            </span>
          </div>

          <span className="text-xs font-mono text-[#94A3B8] hidden sm:block">
            VERIFIED ENTITY • SEONI, MP
          </span>
        </div>

        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-8 space-y-4">
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#F8FAFC] font-editorial">
              Frequently Asked <span className="text-gradient-electric">Questions.</span>
            </h2>
            <p className="text-base sm:text-lg text-[#94A3B8] max-w-2xl leading-relaxed">
              Clear, factual answers regarding Raj Mehra (Raaz Mehra)&apos;s professional background, verified services, tech stacks, and development in Seoni, Madhya Pradesh.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-start lg:justify-end">
            <div className="relative w-full">
              <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B]" size={15} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search questions..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl raaz-pill text-xs text-[#F8FAFC] placeholder-[#64748B] focus:outline-none focus:border-[#38BDF8] transition"
              />
            </div>

            <Link
              href="/software-development-seoni"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0A1020] border border-[#2563EB]/30 text-xs font-mono uppercase tracking-wider text-[#38BDF8] hover:border-[#38BDF8] transition-all"
            >
              <span>Seoni Tech Guide</span>
              <FiArrowUpRight size={13} />
            </Link>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition cursor-pointer ${
                selectedCategory === cat
                  ? "bg-[#2563EB] text-[#F8FAFC] font-semibold"
                  : "raaz-pill text-[#94A3B8] hover:text-[#F8FAFC]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-3.5">
          {filteredFaqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
                className={`raaz-card rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? "border-[#2563EB]/60 bg-[#0A1020]/90 shadow-[0_10px_35px_rgba(37,99,235,0.15)]"
                    : "border-white/5 bg-[#0A1020]/40 hover:border-white/15"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleAccordion(index)}
                  className="w-full p-5 sm:p-6 text-left flex items-start justify-between gap-4 focus:outline-none cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <div className="space-y-1 pr-2">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#38BDF8] font-bold">
                      {faq.category}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-[#F8FAFC] tracking-tight">
                      {faq.question}
                    </h3>
                  </div>

                  <div
                    className={`shrink-0 w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-300 ${
                      isOpen
                        ? "border-[#38BDF8] bg-[#2563EB]/20 text-[#38BDF8] rotate-180"
                        : "border-white/10 text-[#94A3B8]"
                    }`}
                  >
                    <FiChevronDown size={18} />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                    >
                      <div className="px-5 sm:px-6 pb-6 pt-1 text-sm sm:text-base text-[#94A3B8] leading-relaxed border-t border-white/5">
                        <p>{faq.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Quick Contact Bar */}
        <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-[#0A1020] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#2563EB]/20 border border-[#2563EB]/40 flex items-center justify-center text-[#38BDF8] shrink-0">
              <FiHelpCircle size={22} />
            </div>
            <div>
              <h4 className="text-sm sm:text-base font-bold text-[#F8FAFC]">
                Have a customized requirement or technical inquiry?
              </h4>
              <p className="text-xs text-[#94A3B8]">
                Direct response from Raj Mehra • Seoni, MP & Remote Worldwide
              </p>
            </div>
          </div>

          <a
            href={PERSONAL_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full btn-electric text-xs font-mono uppercase tracking-wider font-bold transition-all shrink-0"
          >
            <FaWhatsapp size={16} />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
