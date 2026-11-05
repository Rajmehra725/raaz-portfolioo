// app/about/page.tsx
"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  PERSONAL_INFO,
  TIMELINE_EXPERIENCE,
  EDUCATION_DATA,
} from "@/data/portfolioData";
import {
  FiDownload,
  FiCompass,
  FiTarget,
  FiBookOpen,
  FiCheck,
} from "react-icons/fi";
import { FaWhatsapp, FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#05070D] text-[#F5F7FF] pt-28 sm:pt-36 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Editorial Eyebrow */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-16 pb-6 border-b border-white/5">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono tracking-[0.25em] text-[#39A9FF] uppercase font-bold">
              ABOUT // MANIFESTO & IDENTITY
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#1677FF]" />
            <span className="text-xs font-mono text-[#5B657A] uppercase">
              CREATIVE DEVELOPER
            </span>
          </div>

          <span className="text-xs font-mono text-[#929BB0] hidden sm:block">
            RAAZ MEHRA • SEONI, MP • IST
          </span>
        </div>

        {/* Magazine Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-24">
          {/* Left Column: Portrait & Identity Details */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 space-y-6"
          >
            {/* Centerpiece Portrait Container */}
            <div className="relative rounded-3xl p-3 bg-gradient-to-b from-[#1677FF]/25 via-[#090F1D] to-[#05070D] border border-[#1677FF]/30 shadow-[0_20px_60px_rgba(22,119,255,0.2)] overflow-hidden group">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#05070D]">
                <Image
                  src={PERSONAL_INFO.profileImage}
                  alt="Raj Mehra (Raaz Mehra) — Portrait"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 450px"
                  className="object-cover filter contrast-[1.04] brightness-[0.98] transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#05070D] via-transparent to-black/20 pointer-events-none" />
              </div>

              {/* Identity Details Card */}
              <div className="p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-black text-[#F5F7FF] tracking-tight">
                      {PERSONAL_INFO.name}
                    </h2>
                    <p className="text-xs font-mono text-[#39A9FF] uppercase tracking-wider">
                      {PERSONAL_INFO.title}
                    </p>
                  </div>
                  <span className="text-xs font-mono px-3 py-1 rounded-md raaz-pill text-[#929BB0]">
                    INDIA
                  </span>
                </div>

                {/* Status Pill */}
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-[#1677FF]/15 text-[#39A9FF] border border-[#1677FF]/30">
                  <span className="w-2 h-2 rounded-full bg-[#39A9FF] animate-pulse" />
                  <span>{PERSONAL_INFO.statusBadge}</span>
                </div>

                <div className="pt-3 border-t border-white/5 grid grid-cols-2 gap-2.5">
                  <a
                    href={PERSONAL_INFO.resumeUrl}
                    target="_blank"
                    download
                    className="py-3 px-4 rounded-xl raaz-pill text-xs font-semibold flex items-center justify-center gap-2 hover:text-[#39A9FF] hover:border-[#1677FF] transition"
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
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Social Channels */}
            <div className="p-6 rounded-2xl raaz-card flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-wider text-[#929BB0]">
                Verified Profiles
              </span>
              <div className="flex items-center gap-3">
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl raaz-pill text-[#929BB0] hover:text-[#F5F7FF] hover:border-[#39A9FF] transition"
                  aria-label="GitHub"
                >
                  <FaGithub size={18} />
                </a>
                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl raaz-pill text-[#929BB0] hover:text-[#39A9FF] hover:border-[#39A9FF] transition"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin size={18} />
                </a>
                <a
                  href={PERSONAL_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl raaz-pill text-[#929BB0] hover:text-[#39A9FF] hover:border-[#39A9FF] transition"
                  aria-label="Instagram"
                >
                  <FaInstagram size={18} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Narrative Story & Manifesto */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-7 space-y-8"
          >
            {/* Oversized Editorial Lead */}
            <div className="space-y-4">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#39A9FF]">
                THE CREATIVE PHILOSOPHY
              </span>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#F5F7FF] font-editorial leading-tight">
                &quot;Where engineering rigor meets <span className="text-gradient-electric">sensory delight.</span>&quot;
              </h1>
              <p className="text-base sm:text-lg text-[#929BB0] leading-relaxed">
                {PERSONAL_INFO.bio}
              </p>
            </div>

            {/* Extended Narrative */}
            <div className="p-8 rounded-3xl raaz-card space-y-4 border border-white/5">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#39A9FF]">
                <FiCompass size={16} />
                <span>The Personal Development Journey</span>
              </div>
              {PERSONAL_INFO.aboutExtended.map((para, i) => (
                <p key={i} className="text-sm sm:text-base text-[#D4DAE8] leading-relaxed">
                  {para}
                </p>
              ))}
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
                    className="p-4 rounded-xl bg-[#090F1D] border border-white/5 text-xs text-[#F5F7FF] flex items-center gap-2.5 hover:border-[#1677FF]/40 transition"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1677FF]" />
                    <span>{interest}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Professional Goals */}
            <div className="p-7 rounded-3xl border border-[#1677FF]/20 bg-[#1677FF]/5 space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#39A9FF]">
                <FiTarget size={16} />
                <span>Professional Goals</span>
              </div>
              <p className="text-sm text-[#D4DAE8] leading-relaxed">
                {PERSONAL_INFO.goals}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Career Timeline Section */}
        <div className="mb-24 pt-16 border-t border-white/5">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-[#39A9FF] block mb-2">
              CHRONOLOGY
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F5F7FF] tracking-tight mb-3">
              Career Trajectory & Milestones
            </h2>
            <p className="text-sm text-[#929BB0]">
              Verified career progression across full-stack engineering, 3D WebGL computing, and mobile app platforms.
            </p>
          </div>

          <div className="relative pl-6 sm:pl-10 border-l border-[#1677FF]/30 space-y-12">
            {TIMELINE_EXPERIENCE.map((item, idx) => (
              <div key={idx} className="relative">
                <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-[#05070D] border-2 border-[#39A9FF] shadow-[0_0_12px_#1677FF]" />

                <div className="rounded-3xl p-7 sm:p-9 raaz-card">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <span className="text-xs font-mono text-[#39A9FF] raaz-pill px-3 py-1 rounded-full">
                      {item.period}
                    </span>
                    {item.organization && (
                      <span className="text-xs font-mono text-[#929BB0]">
                        {item.organization}
                      </span>
                    )}
                  </div>

                  <h3 className="text-2xl font-bold text-[#F5F7FF] mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs font-mono text-[#39A9FF] mb-4">
                    {item.role}
                  </p>
                  <p className="text-sm text-[#929BB0] leading-relaxed mb-4">
                    {item.description}
                  </p>

                  <div className="space-y-2 pt-3 border-t border-white/5">
                    {item.highlights.map((highlight, hIdx) => (
                      <div key={hIdx} className="flex items-start gap-2 text-xs text-[#D4DAE8]">
                        <FiCheck className="text-[#39A9FF] mt-0.5 shrink-0" size={13} />
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education Credentials */}
        <div className="pt-12 border-t border-white/5">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#39A9FF] mb-6">
            <FiBookOpen size={16} />
            <span>Academic Qualifications</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {EDUCATION_DATA.map((edu, idx) => (
              <div key={idx} className="p-8 rounded-3xl raaz-card border border-[#1677FF]/20">
                <span className="px-3 py-1 rounded-full text-xs font-mono text-[#39A9FF] bg-[#1677FF]/10 border border-[#1677FF]/20 inline-block mb-3">
                  {edu.period}
                </span>
                <h4 className="text-xl font-bold text-[#F5F7FF] mb-2">
                  {edu.degree}
                </h4>
                <p className="text-xs font-mono text-[#929BB0] mb-4">
                  {edu.institution}
                </p>
                <p className="text-xs text-[#929BB0] leading-relaxed pt-3 border-t border-white/5">
                  <strong className="text-[#F5F7FF]">Curriculum Focus:</strong> {edu.focus}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
