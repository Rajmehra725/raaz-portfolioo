// app/services/page.tsx
"use client";

import React from "react";
import { motion } from "framer-motion";
import { SERVICES_DATA, PERSONAL_INFO } from "@/data/portfolioData";
import {
  FiGlobe,
  FiSmartphone,
  FiLayers,
  FiPenTool,
  FiShoppingBag,
  FiTrendingUp,
  FiShare2,
  FiZap,
  FiCheck,
  FiArrowUpRight,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

const iconMap: Record<string, React.ReactNode> = {
  Globe: <FiGlobe size={26} />,
  Smartphone: <FiSmartphone size={26} />,
  Layers: <FiLayers size={26} />,
  Palette: <FiPenTool size={26} />,
  ShoppingBag: <FiShoppingBag size={26} />,
  TrendingUp: <FiTrendingUp size={26} />,
  Share2: <FiShare2 size={26} />,
  Zap: <FiZap size={26} />,
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-[#05070D] text-[#F5F7FF] pt-28 sm:pt-36 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Editorial Eyebrow */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-16 pb-6 border-b border-white/5">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono tracking-[0.25em] text-[#39A9FF] uppercase font-bold">
              CAPABILITIES // DIGITAL DISCIPLINES
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#1677FF]" />
            <span className="text-xs font-mono text-[#5B657A] uppercase">
              DELIVERABLES
            </span>
          </div>

          <span className="text-xs font-mono text-[#929BB0] hidden sm:block">
            8 PRODUCTION-GRADE SERVICES
          </span>
        </div>

        {/* Headline */}
        <div className="max-w-3xl mb-16">
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-[#F5F7FF] font-editorial mb-4">
            Specialized Development & <br className="hidden sm:block" />
            <span className="text-gradient-electric">Digital Services.</span>
          </h1>
          <p className="text-base sm:text-lg text-[#929BB0] leading-relaxed">
            From modern web applications and mobile apps to 3D spatial experiences, scalable SaaS architectures, and search engine dominance.
          </p>
        </div>

        {/* 8 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {SERVICES_DATA.map((service, idx) => {
            const inquiryUrl = `https://wa.me/917509291446?text=${encodeURIComponent(
              `Hello Raaz, I am interested in your "${service.title}" service and would like to discuss scope and pricing.`
            )}`;

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                className="rounded-3xl p-7 raaz-card flex flex-col justify-between group hover:border-[#39A9FF]/40 relative overflow-hidden"
              >
                {/* Subtle Electric Accent */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#1677FF]/5 rounded-bl-full pointer-events-none group-hover:bg-[#1677FF]/15 transition-colors" />

                <div>
                  {/* Top Bar with Number & Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs font-mono text-[#39A9FF] tracking-widest font-black raaz-pill px-3 py-1 rounded-full">
                      {service.number}
                    </span>

                    <div className="w-12 h-12 rounded-2xl bg-[#05070D] border border-white/10 flex items-center justify-center text-[#39A9FF] group-hover:scale-110 group-hover:border-[#1677FF] group-hover:bg-[#1677FF]/15 transition-all duration-300">
                      {iconMap[service.iconName] || <FiGlobe size={22} />}
                    </div>
                  </div>

                  {/* Title */}
                  <h2 className="text-xl font-bold text-[#F5F7FF] group-hover:text-[#39A9FF] transition-colors mb-2.5">
                    {service.title}
                  </h2>

                  {/* Short Description */}
                  <p className="text-xs text-[#929BB0] leading-relaxed mb-6">
                    {service.shortDesc}
                  </p>

                  {/* Deliverables Checklist */}
                  <div className="space-y-2 mb-6 pt-4 border-t border-white/5">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#5B657A] font-semibold block">
                      Key Deliverables
                    </span>
                    {service.deliverables.map((item, dIdx) => (
                      <div key={dIdx} className="flex items-start gap-2 text-xs text-[#D4DAE8]">
                        <FiCheck className="text-[#39A9FF] mt-0.5 shrink-0" size={13} />
                        <span className="line-clamp-2">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Tech Stack & Scoping Action */}
                <div className="pt-4 border-t border-white/5 space-y-4">
                  <div className="flex flex-wrap gap-1">
                    {service.techStack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#05070D] text-[#929BB0] border border-white/5"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <a
                    href={inquiryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 px-3 rounded-xl raaz-pill text-xs font-semibold flex items-center justify-center gap-1.5 text-[#39A9FF] hover:bg-[#1677FF]/15 hover:border-[#1677FF] transition"
                  >
                    <FaWhatsapp size={14} className="text-emerald-400" />
                    <span>Inquire Scope</span>
                    <FiArrowUpRight size={13} />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Custom Consultation Callout */}
        <div className="p-8 sm:p-12 rounded-3xl raaz-card border border-[#1677FF]/30 bg-gradient-to-r from-[#090F1D] via-[#05070D] to-[#090F1D] text-center space-y-4">
          <span className="text-xs font-mono uppercase tracking-widest text-[#39A9FF]">
            BESPOKE ARCHITECTURES
          </span>
          <h3 className="text-2xl sm:text-4xl font-extrabold text-[#F5F7FF]">
            Need a Specialized or Hybrid Scope?
          </h3>
          <p className="text-sm text-[#929BB0] max-w-xl mx-auto leading-relaxed">
            Every project has unique requirements. Let&apos;s discuss your timeline, tech constraints, and architectural vision directly.
          </p>
          <div className="pt-2">
            <a
              href={PERSONAL_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl btn-electric text-xs font-bold"
            >
              <FaWhatsapp size={16} />
              <span>Direct WhatsApp Consultation</span>
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
