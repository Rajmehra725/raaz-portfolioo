// components/AboutSection.tsx
"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { FiDownload, FiCompass, FiTarget, FiMapPin, FiLayers, FiArrowUpRight, FiCheck } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

export default function AboutSection() {
  return (
    <section id="about" className="py-24 sm:py-32 relative bg-[#05070D] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Editorial Eyebrow */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-16 pb-6 border-b border-white/5">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono tracking-[0.25em] text-[#38BDF8] uppercase font-bold">
              01 // IDENTITY & INTRODUCTION
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
            <span className="text-xs font-mono text-[#64748B] uppercase">
              PROFESSIONAL BACKGROUND
            </span>
          </div>

          <span className="text-xs font-mono text-[#94A3B8] hidden sm:block">
            RAJ MEHRA (RAAZ MEHRA) • SEONI, MP
          </span>
        </div>

        {/* Trust & Concise Introduction Banner */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl p-6 sm:p-10 raaz-card border border-[#2563EB]/30 bg-gradient-to-br from-[#0A1020] via-[#05070D] to-[#0A1020] mb-16"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono text-[#38BDF8] raaz-pill border border-[#2563EB]/30">
                <FiMapPin size={13} />
                <span>SEONI, MADHYA PRADESH, INDIA</span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#F8FAFC] tracking-tight">
                Engineering Modern Websites, Web Applications & Mobile Products
              </h2>

              <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
                {PERSONAL_INFO.aboutIntro}
              </p>

              <div className="flex flex-wrap gap-2 pt-2">
                {[
                  "Full Stack Web Development",
                  "Mobile Apps (Android & iOS)",
                  "Next.js App Router Architecture",
                  "Custom REST APIs & Node.js",
                  "Local Software Engineering in Seoni",
                ].map((spec) => (
                  <span
                    key={spec}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-[#05070D] border border-white/5 text-[#E2E8F0]"
                  >
                    <FiCheck className="text-[#38BDF8]" size={12} />
                    <span>{spec}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 p-6 rounded-2xl bg-[#05070D] border border-white/5 space-y-3">
              <span className="text-xs font-mono uppercase tracking-wider text-[#38BDF8] font-semibold block">
                Direct Professional Facts
              </span>
              <ul className="text-xs font-mono space-y-2 text-[#94A3B8]">
                <li><strong className="text-[#F8FAFC]">Name:</strong> Raj Mehra (Raaz Mehra)</li>
                <li><strong className="text-[#F8FAFC]">Title:</strong> Full Stack &amp; App Developer</li>
                <li><strong className="text-[#F8FAFC]">Education:</strong> M.Tech CSE (AI/ML) — Pursuing</li>
                <li><strong className="text-[#F8FAFC]">Location:</strong> Seoni, MP, India (480661)</li>
                <li><strong className="text-[#F8FAFC]">Core Stacks:</strong> React, Next.js, React Native</li>
                <li><strong className="text-[#F8FAFC]">Availability:</strong> Available for Projects</li>
              </ul>
              <div className="pt-2">
                <Link
                  href="/about-raj-mehra"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#38BDF8] hover:underline"
                >
                  <span>Read Full Professional Bio</span>
                  <FiArrowUpRight size={13} />
                </Link>
              </div>
            </div>
          </div>
        </motion.div>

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
            <div className="relative rounded-3xl p-3 bg-gradient-to-b from-[#2563EB]/25 via-[#0A1020] to-[#05070D] border border-[#2563EB]/30 shadow-[0_15px_50px_rgba(0,0,0,0.7)] group overflow-hidden">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#05070D]">
                  <Image
                  src={PERSONAL_INFO.profileImage}
                  alt="Raj Mehra (Raaz Mehra) — Full Stack Developer & App Developer"
                  fill
                  sizes="(max-width: 1024px) 100vw, 400px"
                  className="object-cover object-top filter contrast-[1.03] transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#05070D] via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Identity Details Card */}
              <div className="p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-extrabold text-[#F8FAFC]">
                      {PERSONAL_INFO.name}
                    </h3>
                    <p className="text-xs font-mono text-[#38BDF8]">
                      {PERSONAL_INFO.title}
                    </p>
                  </div>
                  <span className="text-xs font-mono px-2.5 py-1 rounded-md raaz-pill text-[#94A3B8]">
                    SEONI • INDIA
                  </span>
                </div>

                <div className="pt-3 border-t border-white/5 flex gap-2.5">
                  <a
                    href={PERSONAL_INFO.resumeUrl}
                    target="_blank"
                    download
                    className="flex-1 py-3 px-4 rounded-xl raaz-pill text-xs font-semibold flex items-center justify-center gap-2 hover:text-[#38BDF8] hover:border-[#2563EB] transition"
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
            <div className="p-5 rounded-2xl raaz-card flex items-center gap-3 text-xs text-[#94A3B8]">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0 animate-pulse" />
              <span>Verified individual developer profile with production deployments across web and mobile.</span>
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
            {/* Lead Narrative */}
            <div className="space-y-4">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#38BDF8]">
                CREATIVE PHILOSOPHY & CRAFT
              </span>
              <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#F8FAFC] font-editorial leading-tight">
                &quot;Where engineering rigor meets <span className="text-gradient-electric">user-centric craftsmanship.</span>&quot;
              </h3>
              <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed">
                {PERSONAL_INFO.philosophy}
              </p>
            </div>

            {/* Development Journey */}
            <div className="p-8 rounded-3xl raaz-card space-y-4 border border-white/5">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#38BDF8]">
                <FiCompass size={15} />
                <span>The Engineering Journey</span>
              </div>
              {PERSONAL_INFO.aboutExtended.map((paragraph, pIdx) => (
                <p key={pIdx} className="text-sm sm:text-base text-[#E2E8F0] leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Technical Interests Matrix */}
            <div className="space-y-3">
              <span className="text-xs font-mono uppercase tracking-widest text-[#38BDF8] block">
                Technical Focus & Research Interests
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PERSONAL_INFO.interests.map((interest, i) => (
                  <div
                    key={i}
                    className="p-3.5 rounded-xl bg-[#0A1020] border border-white/5 text-xs text-[#F8FAFC] flex items-center gap-2.5 hover:border-[#2563EB]/40 transition"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
                    <span>{interest}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Professional Goals */}
            <div className="p-6 rounded-2xl border border-[#2563EB]/25 bg-[#2563EB]/5 space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#38BDF8]">
                <FiTarget size={15} />
                <span>Direction & Professional Goals</span>
              </div>
              <p className="text-xs sm:text-sm text-[#E2E8F0] leading-relaxed">
                {PERSONAL_INFO.goals}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
