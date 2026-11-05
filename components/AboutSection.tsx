// components/AboutSection.tsx
"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { PERSONAL_INFO, VERIFIED_STATS } from "@/data/portfolioData";
import { FiDownload, FiCompass, FiTarget } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

export default function AboutSection() {
  return (
    <section id="about" className="py-24 sm:py-32 relative bg-[#05070D] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Editorial Eyebrow */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-16 pb-6 border-b border-white/5">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono tracking-[0.25em] text-[#39A9FF] uppercase font-bold">
              01 // IDENTITY & MANIFESTO
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#1677FF]" />
            <span className="text-xs font-mono text-[#5B657A] uppercase">
              CREATIVE DEVELOPER
            </span>
          </div>

          <span className="text-xs font-mono text-[#929BB0] hidden sm:block">
            PHILOSOPHY • JOURNEY • DIRECTION
          </span>
        </div>

        {/* Magazine Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Portrait & Identity Metadata */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 space-y-6"
          >
            {/* Portrait Frame */}
            <div className="relative rounded-3xl p-3 bg-gradient-to-b from-[#1677FF]/25 via-[#090F1D] to-[#05070D] border border-[#1677FF]/30 shadow-[0_15px_50px_rgba(0,0,0,0.7)] group overflow-hidden">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#05070D]">
                <Image
                  src={PERSONAL_INFO.profileImage}
                  alt="Raj Mehra (Raaz Mehra) — Editorial Portrait"
                  fill
                  sizes="(max-width: 1024px) 100vw, 400px"
                  className="object-cover filter contrast-[1.03] transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#05070D] via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Identity Details Card */}
              <div className="p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-extrabold text-[#F5F7FF]">
                      {PERSONAL_INFO.name}
                    </h3>
                    <p className="text-xs font-mono text-[#39A9FF]">
                      {PERSONAL_INFO.title}
                    </p>
                  </div>
                  <span className="text-xs font-mono px-2.5 py-1 rounded-md raaz-pill text-[#929BB0]">
                    INDIA
                  </span>
                </div>

                <div className="pt-3 border-t border-white/5 flex gap-2.5">
                  <a
                    href={PERSONAL_INFO.resumeUrl}
                    target="_blank"
                    download
                    className="flex-1 py-3 px-4 rounded-xl raaz-pill text-xs font-semibold flex items-center justify-center gap-2 hover:text-[#39A9FF] hover:border-[#1677FF] transition"
                  >
                    <FiDownload size={14} />
                    <span>Download CV</span>
                  </a>

                  <a
                    href={PERSONAL_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition"
                  >
                    <FaWhatsapp size={15} />
                    <span>Chat</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Verification Tag */}
            <div className="p-5 rounded-2xl raaz-card flex items-center gap-3 text-xs text-[#929BB0]">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0 animate-pulse" />
              <span>Verified developer profile with production deployments across web and mobile.</span>
            </div>
          </motion.div>

          {/* Right Column: Narrative Story & Manifesto */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-7 space-y-8"
          >
            {/* Oversized Editorial Lead */}
            <div className="space-y-4">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#39A9FF]">
                THE CREATIVE PHILOSOPHY
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#F5F7FF] font-editorial leading-tight">
                &quot;Where engineering rigor meets <span className="text-gradient-electric">sensory delight.</span>&quot;
              </h2>
              <p className="text-base sm:text-lg text-[#929BB0] leading-relaxed">
                Code is not simply functional logic — it is tactile, responsive, and emotional. I believe digital products should ignite curiosity through fluid 3D spatial environments, intentional typography, and sub-second performance.
              </p>
            </div>

            {/* Development Journey */}
            <div className="p-8 rounded-3xl raaz-card space-y-4 border border-white/5">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#39A9FF]">
                <FiCompass size={15} />
                <span>The Engineering Journey</span>
              </div>
              <p className="text-sm sm:text-base text-[#D4DAE8] leading-relaxed">
                My journey began with deep foundational explorations in Computer Science — mastering low-level memory mechanics, algorithms, and systems in C and C++. That discipline now powers my work in modern full-stack web and mobile architectures.
              </p>
              <p className="text-sm sm:text-base text-[#929BB0] leading-relaxed">
                Over the past several years, I have architected high-impact solutions: from multi-role school SaaS platforms (DeepEdu) and high-traffic regional digital news apps (Star News Networks) to civic outreach portals (Jan Connect) and real-time 3D conversational WebGL companions (BABY AI).
              </p>
            </div>

            {/* Technical Interests Matrix */}
            <div className="space-y-3">
              <span className="text-xs font-mono uppercase tracking-widest text-[#39A9FF] block">
                Technical Focus & Research Interests
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PERSONAL_INFO.interests.map((interest, i) => (
                  <div
                    key={i}
                    className="p-3.5 rounded-xl bg-[#090F1D] border border-white/5 text-xs text-[#F5F7FF] flex items-center gap-2.5 hover:border-[#1677FF]/40 transition"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1677FF]" />
                    <span>{interest}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Professional Goals */}
            <div className="p-6 rounded-2xl border border-[#1677FF]/20 bg-[#1677FF]/5 space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#39A9FF]">
                <FiTarget size={15} />
                <span>Direction & Professional Goals</span>
              </div>
              <p className="text-xs sm:text-sm text-[#D4DAE8] leading-relaxed">
                {PERSONAL_INFO.goals}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Verified Stats Strip */}
        <div className="mt-20 pt-10 border-t border-white/5 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {VERIFIED_STATS.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="p-6 rounded-2xl raaz-card"
            >
              <span className="text-3xl sm:text-4xl font-black text-gradient-electric font-mono block mb-1">
                {stat.value}
              </span>
              <h4 className="text-xs sm:text-sm font-bold text-[#F5F7FF] mb-0.5">
                {stat.label}
              </h4>
              <p className="text-[10px] font-mono text-[#5B657A] uppercase">
                {stat.suffix}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
