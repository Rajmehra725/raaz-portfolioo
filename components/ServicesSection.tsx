// components/ServicesSection.tsx
"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { SERVICES_DATA } from "@/data/portfolioData";
import {
  FiGlobe,
  FiSmartphone,
  FiLayers,
  FiPenTool,
  FiServer,
  FiCpu,
  FiZap,
  FiTrendingUp,
  FiCheck,
  FiArrowUpRight,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

const iconMap: Record<string, React.ReactNode> = {
  Globe: <FiGlobe size={24} />,
  Layers: <FiLayers size={24} />,
  Smartphone: <FiSmartphone size={24} />,
  Palette: <FiPenTool size={24} />,
  Server: <FiServer size={24} />,
  Cpu: <FiCpu size={24} />,
  Zap: <FiZap size={24} />,
  TrendingUp: <FiTrendingUp size={24} />,
};

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 sm:py-32 relative bg-[#05070D] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Editorial Eyebrow */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-16 pb-6 border-b border-white/5">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono tracking-[0.25em] text-[#38BDF8] uppercase font-bold">
              02 // SPECIALIZED SERVICES
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
            <span className="text-xs font-mono text-[#64748B] uppercase">
              DELIVERABLES & CAPABILITIES
            </span>
          </div>

          <span className="text-xs font-mono text-[#94A3B8] hidden sm:block">
            8 VERIFIED DEVELOPMENT DISCIPLINES
          </span>
        </div>

        {/* Section Headline */}
        <div className="max-w-3xl mb-16">
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#F8FAFC] font-editorial mb-4">
            Professional Software & <br className="hidden sm:block" />
            <span className="text-gradient-electric">Digital Development Services.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed">
            Specialized engineering services tailored for businesses, modern startups, local enterprises in Seoni, and digital partners worldwide.
          </p>
        </div>

        {/* 8 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES_DATA.map((service, idx) => {
            const inquiryUrl = `https://wa.me/917509291446?text=${encodeURIComponent(
              `Hello Raj, I am interested in your "${service.title}" service and would like to discuss scope and timeline.`
            )}`;

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                className="rounded-3xl p-7 raaz-card flex flex-col justify-between group hover:border-[#38BDF8]/40 relative overflow-hidden"
              >
                {/* Subtle Electric Accent */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#2563EB]/5 rounded-bl-full pointer-events-none group-hover:bg-[#2563EB]/15 transition-colors" />

                <div>
                  {/* Top Bar with Number & Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs font-mono text-[#38BDF8] tracking-widest font-black raaz-pill px-3 py-1 rounded-full border border-[#2563EB]/30">
                      {service.number}
                    </span>

                    <div className="w-12 h-12 rounded-2xl bg-[#0A1020] border border-white/10 flex items-center justify-center text-[#38BDF8] group-hover:scale-110 group-hover:border-[#2563EB] group-hover:bg-[#2563EB]/15 transition-all duration-300">
                      {iconMap[service.iconName] || <FiGlobe size={22} />}
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-[#F8FAFC] group-hover:text-[#38BDF8] transition-colors mb-2.5">
                    {service.title}
                  </h3>

                  {/* Short Description */}
                  <p className="text-xs text-[#94A3B8] leading-relaxed mb-6">
                    {service.shortDesc}
                  </p>

                  {/* Deliverables Checklist */}
                  <div className="space-y-2 mb-6 pt-4 border-t border-white/5">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#64748B] font-semibold block">
                      Deliverables
                    </span>
                    {service.deliverables.map((item, dIdx) => (
                      <div key={dIdx} className="flex items-start gap-2 text-xs text-[#E2E8F0]">
                        <FiCheck className="text-[#38BDF8] mt-0.5 shrink-0" size={13} />
                        <span className="line-clamp-2">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Tech Stack & Working Actions */}
                <div className="pt-4 border-t border-white/5 space-y-3">
                  <div className="flex flex-wrap gap-1">
                    {service.techStack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#05070D] text-[#94A3B8] border border-white/5"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <Link
                      href={service.href}
                      className="py-2 px-3 rounded-xl raaz-pill text-xs font-medium flex items-center justify-center gap-1 text-[#94A3B8] hover:text-[#F8FAFC] hover:border-white/20 transition"
                    >
                      <span>Details</span>
                      <FiArrowUpRight size={12} />
                    </Link>

                    <a
                      href={inquiryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2 px-3 rounded-xl bg-[#2563EB]/20 border border-[#2563EB]/40 text-xs font-semibold flex items-center justify-center gap-1 text-[#38BDF8] hover:bg-[#2563EB] hover:text-[#F8FAFC] transition"
                    >
                      <FaWhatsapp size={13} className="text-emerald-400" />
                      <span>Inquire</span>
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Overview Banner to All Services */}
        <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-[#0A1020] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h4 className="text-base sm:text-lg font-bold text-[#F8FAFC]">
              Looking for a comprehensive technical breakdown of our development offerings?
            </h4>
            <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
              Explore our dedicated web, mobile, and full-stack development service architectures.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 px-6 py-3 rounded-xl btn-ghost-raaz text-xs font-semibold"
            >
              <span>All Services Overview</span>
              <FiArrowUpRight size={13} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
