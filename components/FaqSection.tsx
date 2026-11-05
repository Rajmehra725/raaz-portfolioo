// components/FaqSection.tsx
"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronDown, FiHelpCircle, FiArrowUpRight } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import Link from "next/link";
import { PERSONAL_INFO } from "@/data/portfolioData";

export interface FaqItem {
  question: string;
  answer: string;
  category: string;
}

export const FAQ_DATA: FaqItem[] = [
  {
    category: "Identity & Background",
    question: "Who is Raj Mehra (Raaz Mehra)?",
    answer:
      "Raj Mehra (professionally known as Raaz Mehra) is a Full Stack Developer and App Developer based in Seoni, Madhya Pradesh, India. He engineers production-ready web applications, cross-platform mobile apps for Android and iOS using React Native, and immersive 3D digital experiences powered by Next.js and Three.js.",
  },
  {
    category: "Services & Capabilities",
    question: "What software, web, and mobile app development services are offered?",
    answer:
      "Raj Mehra provides end-to-end digital engineering services including: custom website development, cross-platform mobile application development (React Native & Expo), full-stack SaaS application engineering, Next.js web systems, REST API architecture, and UI/UX interface implementation. Every build focuses on high-speed performance, responsive fluid layout, and maintainable clean architecture.",
  },
  {
    category: "Location & Coverage",
    question: "Is Raj Mehra available for website and software development in Seoni, Madhya Pradesh?",
    answer:
      "Yes. Raj Mehra is physically based in Seoni, Madhya Pradesh (PIN 480661) and actively works with local enterprises, schools, retail businesses, and startups in Seoni and across central India. He also collaborates remotely with national and global clients, engineering digital products with clear milestones and agile communication.",
  },
  {
    category: "Technology Stack",
    question: "What technologies and frameworks does Raj Mehra specialize in?",
    answer:
      "The primary technology stack centers on TypeScript, React 19, Next.js 16 (App Router), React Native, Expo, Tailwind CSS, Node.js, Express, MongoDB, PostgreSQL, Three.js WebGL, and Framer Motion. Deployment and cloud infrastructure utilize Vercel, Supabase, Firebase, and Git-driven CI/CD workflows.",
  },
  {
    category: "Proven Track Record",
    question: "What verified projects and applications has Raj Mehra built?",
    answer:
      "Key verified projects include DeepEdu (a multi-role institutional school management SaaS with parent/teacher mobile apps), Star News Networks (a high-traffic editorial news media platform and mobile application), Jan Connect (a civic grievance reporting and community engagement app), and BABY AI (an interactive 3D WebGL conversational digital companion).",
  },
  {
    category: "Hiring & Engagement",
    question: "How can I contact or hire Raj Mehra for a project?",
    answer:
      "You can connect directly via WhatsApp at +91 7509291446, email nagiyaraj.725@gmail.com, or submit an inquiry through the interactive contact hub on this website. Whether you need a brand-new mobile app, a corporate web presence, or a full-stack SaaS platform, Raj Mehra provides initial requirement evaluations and transparent project roadmaps.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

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
            <span className="text-xs font-mono tracking-[0.25em] text-[#39A9FF] uppercase font-bold">
              06 // KNOWLEDGE & SEARCH AUTHORITY
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#1677FF]" />
            <span className="text-xs font-mono text-[#5B657A] uppercase">
              FAQS & SEARCH DIRECTORY
            </span>
          </div>

          <span className="text-xs font-mono text-[#929BB0] hidden sm:block">
            VERIFIED ENTITY • SEONI, MP
          </span>
        </div>

        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
          <div className="lg:col-span-8 space-y-4">
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F5F7FF]">
              Frequently Asked <span className="raaz-text-gradient">Questions</span>
            </h2>
            <p className="text-base sm:text-lg text-[#929BB0] max-w-2xl leading-relaxed">
              Clear answers regarding services, technical specializations, local
              availability in Seoni, Madhya Pradesh, and engagement details.
            </p>
          </div>

          <div className="lg:col-span-4 flex justify-start lg:justify-end">
            <Link
              href="/software-engineer-seoni"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#090F1D] border border-[#1677FF]/30 text-xs font-mono uppercase tracking-wider text-[#39A9FF] hover:border-[#39A9FF] transition-all"
            >
              <span>Seoni Service Guide</span>
              <FiArrowUpRight />
            </Link>
          </div>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {FAQ_DATA.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className={`raaz-card rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? "border-[#1677FF]/60 bg-[#090F1D]/80 shadow-[0_10px_35px_rgba(22,119,255,0.15)]"
                    : "border-white/5 bg-[#090F1D]/30 hover:border-white/15"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleAccordion(index)}
                  className="w-full p-6 text-left flex items-start justify-between gap-4 focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <div className="space-y-1.5 pr-2">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#39A9FF]">
                      {faq.category}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-[#F5F7FF] tracking-tight">
                      {faq.question}
                    </h3>
                  </div>

                  <div
                    className={`shrink-0 w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-300 ${
                      isOpen
                        ? "border-[#39A9FF] bg-[#1677FF]/20 text-[#39A9FF] rotate-180"
                        : "border-white/10 text-[#929BB0]"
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
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 pt-1 text-sm sm:text-base text-[#929BB0] leading-relaxed border-t border-white/5">
                        <p>{faq.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Quick Contact Footer Bar */}
        <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-[#090F1D] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#1677FF]/20 border border-[#1677FF]/40 flex items-center justify-center text-[#39A9FF] shrink-0">
              <FiHelpCircle size={22} />
            </div>
            <div>
              <h4 className="text-sm sm:text-base font-bold text-[#F5F7FF]">
                Have a customized requirement or project question?
              </h4>
              <p className="text-xs text-[#929BB0]">
                Direct response within 2 hours • Seoni, MP & Remote Worldwide
              </p>
            </div>
          </div>

          <a
            href={PERSONAL_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#1677FF] hover:bg-[#39A9FF] text-white text-xs font-mono uppercase tracking-wider font-bold transition-all shrink-0 shadow-[0_0_25px_rgba(22,119,255,0.4)]"
          >
            <FaWhatsapp size={16} />
            <span>Chat On WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
