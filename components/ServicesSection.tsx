// components/ServicesSection.tsx
"use client";

import React from "react";
import { motion } from "framer-motion";
import { SERVICES_DATA } from "@/data/portfolioData";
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
  Globe: <FiGlobe size={24} />,
  Smartphone: <FiSmartphone size={24} />,
  Layers: <FiLayers size={24} />,
  Palette: <FiPenTool size={24} />,
  ShoppingBag: <FiShoppingBag size={24} />,
  TrendingUp: <FiTrendingUp size={24} />,
  Share2: <FiShare2 size={24} />,
  Zap: <FiZap size={24} />,
};

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 sm:py-32 relative bg-[#05070D] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Editorial Eyebrow */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-16 pb-6 border-b border-white/5">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono tracking-[0.25em] text-[#39A9FF] uppercase font-bold">
              05 // SERVICES & EXPERTISE
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#1677FF]" />
            <span className="text-xs font-mono text-[#5B657A] uppercase">
              DELIVERABLES
            </span>
          </div>

          <span className="text-xs font-mono text-[#929BB0] hidden sm:block">
            8 SPECIALIZED DIGITAL DISCIPLINES
          </span>
        </div>

        {/* Headline */}
        <div className="max-w-3xl mb-16">
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#F5F7FF] font-editorial mb-4">
            Specialized Development & <br className="hidden sm:block" />
            <span className="text-gradient-electric">Digital Services.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#929BB0] leading-relaxed">
            Tailored software engineering offerings built for ambitious startups, established businesses, and agency partners seeking flagship craftsmanship.
          </p>
        </div>

        {/* 8 Services Grid with Individual Visual Treatments */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES_DATA.map((service, idx) => {
            const inquiryUrl = `https://wa.me/917509291446?text=${encodeURIComponent(
              `Hello Raaz, I am interested in your "${service.title}" service and would like to discuss scope and pricing.`
            )}`;

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.07 }}
                className="rounded-3xl p-7 raaz-card flex flex-col justify-between group hover:border-[#39A9FF]/40 relative overflow-hidden"
              >
                {/* Subtle Electric Accent in Corner */}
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
                  <h3 className="text-xl font-bold text-[#F5F7FF] group-hover:text-[#39A9FF] transition-colors mb-2.5">
                    {service.title}
                  </h3>

                  {/* Short Description */}
                  <p className="text-xs text-[#929BB0] leading-relaxed mb-6">
                    {service.shortDesc}
                  </p>

                  {/* Deliverables Checklist */}
                  <div className="space-y-2 mb-6 pt-4 border-t border-white/5">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#5B657A] font-semibold block">
                      Deliverables
                    </span>
                    {service.deliverables.map((item, dIdx) => (
                      <div key={dIdx} className="flex items-start gap-2 text-xs text-[#D4DAE8]">
                        <FiCheck className="text-[#39A9FF] mt-0.5 shrink-0" size={13} />
                        <span className="line-clamp-2">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Tech Stack & Inquire Action */}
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
      </div>
    </section>
  );
}
