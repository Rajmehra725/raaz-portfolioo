// components/HeroSection.tsx
"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { FiArrowDown, FiArrowUpRight, FiLayers, FiFileText, FiMapPin } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

// Lazy-load Three.js 3D Scene with no SSR for optimal performance
const Hero3DScene = dynamic(() => import("@/components/Hero3DScene"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 bg-[#05070D] flex items-center justify-center pointer-events-none">
      <div className="w-48 h-48 rounded-full border border-[#2563EB]/20 animate-pulse" />
    </div>
  ),
});

export default function HeroSection() {
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const x = (clientX / innerWidth - 0.5) * 16;
    const y = (clientY / innerHeight - 0.5) * 16;
    setMouseOffset({ x, y });
  };

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex flex-col justify-between pt-28 sm:pt-36 pb-10 px-4 sm:px-6 lg:px-12 overflow-hidden bg-[#05070D]"
    >
      {/* 1. Custom 3D Environment Background */}
      <Hero3DScene />

      {/* 2. Electric Blue & Subtle Ambient Lighting */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-gradient-to-tr from-[#2563EB]/15 via-[#38BDF8]/10 to-transparent blur-[140px]" />
        <div className="absolute -bottom-24 -left-24 w-[500px] h-[500px] rounded-full bg-[#2563EB]/10 blur-[120px]" />
      </div>

      {/* 3. Main Centerpiece Composition */}
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center my-auto relative z-10">
        {/* Left Column: Heading, Identity, Role & Actions */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 space-y-6 text-center lg:text-left"
        >
          {/* Status & Identity Badges */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1, duration: 0.4 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider raaz-pill border border-[#2563EB]/40 text-[#38BDF8] shadow-[0_0_18px_rgba(37,99,235,0.25)]"
            >
              <span className="w-2 h-2 rounded-full bg-[#38BDF8] animate-pulse" />
              <span>{PERSONAL_INFO.statusBadge}</span>
            </motion.div>

            {/* Alternate Identity Tag */}
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono text-[#94A3B8] raaz-pill border border-white/5">
              <span>{PERSONAL_INFO.heroAlternate}</span>
            </span>
          </div>

          {/* Main Heading & Headline */}
          <div className="space-y-3">
            <h1 className="text-4xl sm:text-6xl xl:text-7xl font-black tracking-tight text-[#F8FAFC] font-editorial leading-[1.05]">
              {PERSONAL_INFO.heroGreeting}
            </h1>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gradient-electric tracking-tight">
              {PERSONAL_INFO.heroHeadline}
            </h2>

            {/* Dynamic Typewriter Roles */}
            <div className="h-7 sm:h-8 flex items-center justify-center lg:justify-start">
              <span className="text-xs sm:text-sm font-mono text-[#38BDF8] font-semibold tracking-wider">
                <span className="text-[#94A3B8] mr-2">Specializing in:</span>
                <Typewriter
                  words={PERSONAL_INFO.roles}
                  loop={0}
                  cursor
                  cursorStyle="▍"
                  typeSpeed={60}
                  deleteSpeed={30}
                  delaySpeed={1800}
                />
              </span>
            </div>
          </div>

          {/* Supporting Text */}
          <p className="text-base sm:text-lg text-[#94A3B8] max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
            {PERSONAL_INFO.heroSupporting}
          </p>

          {/* Verified Architectural Stacks */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-2 pt-1">
            {["Next.js 16", "React Native", "TypeScript", "Node.js", "Tailwind CSS", "Three.js", "MongoDB"].map(
              (tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-full text-xs font-mono bg-[#0A1020]/90 border border-white/5 text-[#94A3B8] hover:border-[#2563EB]/40 hover:text-[#F8FAFC] transition"
                >
                  {tech}
                </span>
              )
            )}
          </div>

          {/* Primary & Secondary Call to Actions */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-3">
            <Link
              href="#projects"
              className="flex items-center gap-2 px-6 sm:px-7 py-3.5 rounded-2xl btn-electric font-bold text-xs sm:text-sm tracking-wide"
            >
              <span>Explore My Work</span>
              <FiArrowUpRight size={17} />
            </Link>

            <Link
              href="#contact"
              className="flex items-center gap-2 px-6 sm:px-7 py-3.5 rounded-2xl btn-ghost-raaz font-semibold text-xs sm:text-sm tracking-wide"
            >
              <span>Contact Me</span>
            </Link>

            <a
              href={PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              download
              className="flex items-center gap-1.5 px-5 py-3.5 rounded-2xl raaz-pill text-xs font-medium text-[#94A3B8] hover:text-[#38BDF8] hover:border-[#2563EB] transition"
              aria-label="Download verified resume"
            >
              <FiFileText size={16} />
              <span>Resume</span>
            </a>

            <a
              href={PERSONAL_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3.5 rounded-2xl raaz-pill text-emerald-400 hover:text-emerald-300 hover:border-emerald-500/40 transition"
              aria-label="Direct message on WhatsApp"
            >
              <FaWhatsapp size={19} />
            </a>
          </div>

          {/* Factual Practitioner Location & Availability */}
          <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs font-mono text-[#64748B]">
            <span className="flex items-center gap-1 text-[#94A3B8]">
              <FiMapPin className="text-[#38BDF8]" size={13} />
              <span>Seoni, Madhya Pradesh, India • IST (UTC+5:30)</span>
            </span>
            <span className="hidden sm:inline w-1 h-1 rounded-full bg-[#2563EB]" />
            <span className="text-[#94A3B8]">Independent Developer</span>
          </div>
        </motion.div>

        {/* Right Column: Verified Personal Photograph with 3D Parallax Compositing */}
        <motion.div
          initial={{ opacity: 0, scale: 0.93 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex items-center justify-center relative"
        >
          {/* Outer Interactive 3D Frame reacting to mouse movements */}
          <div
            style={{
              transform: `perspective(1000px) rotateY(${mouseOffset.x}deg) rotateX(${-mouseOffset.y}deg)`,
              transition: "transform 0.15s ease-out",
            }}
            className="relative w-full max-w-[400px] aspect-[4/5] rounded-3xl p-3 bg-gradient-to-b from-[#2563EB]/25 via-[#0A1020]/80 to-[#05070D] border border-[#2563EB]/40 shadow-[0_20px_60px_rgba(37,99,235,0.25)] overflow-hidden group"
          >
            {/* Ambient Radial Backlight behind portrait */}
            <div className="absolute inset-0 bg-radial from-[#2563EB]/25 via-transparent to-transparent pointer-events-none" />

            {/* Top Coordinate Tags */}
            <div className="absolute top-5 left-5 right-5 z-20 flex items-center justify-between text-[10px] font-mono tracking-widest text-[#38BDF8] uppercase pointer-events-none">
              <span className="raaz-pill px-2.5 py-1 rounded-md border border-[#2563EB]/30">
                RAJ MEHRA // RAAZ
              </span>
              <span className="raaz-pill px-2.5 py-1 rounded-md border border-[#2563EB]/30">
                SEONI • MP
              </span>
            </div>

            {/* Inner Image Container — Preserves Raj Mehra's Real Photograph */}
            <div className="relative w-full h-full rounded-2xl overflow-hidden bg-[#05070D]">
              <Image
                src={PERSONAL_INFO.profileImage}
                alt="Raj Mehra (Raaz Mehra) — Full Stack Developer & App Developer"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 420px"
                className="object-cover object-center filter contrast-[1.04] brightness-[0.98] transition-transform duration-700 group-hover:scale-105"
              />

              {/* Atmospheric Blue Rim & Vignette Overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#05070D] via-transparent to-black/20 pointer-events-none" />
              <div className="absolute inset-0 border border-[#38BDF8]/20 rounded-2xl pointer-events-none" />
            </div>

            {/* Bottom Floating Badge */}
            <div className="absolute bottom-5 left-5 right-5 z-20 raaz-card p-3.5 rounded-2xl border border-[#2563EB]/30 backdrop-blur-2xl">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-extrabold text-[#F8FAFC] tracking-wide">
                    RAJ MEHRA
                  </h3>
                  <p className="text-[10px] font-mono text-[#38BDF8] uppercase tracking-wider">
                    FULL STACK & APP DEVELOPER
                  </p>
                </div>
                <div className="w-8 h-8 rounded-xl bg-[#2563EB]/20 border border-[#2563EB]/40 flex items-center justify-center text-[#38BDF8]">
                  <FiLayers size={15} />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* 4. Subtle Animated Scroll Indicator */}
      <div className="w-full flex items-center justify-between pt-6 text-xs font-mono text-[#94A3B8] relative z-10 border-t border-white/5">
        <div className="hidden sm:flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#2563EB]" />
          <span>PRODUCTION-READY DEVELOPMENT</span>
        </div>

        <Link
          href="#about"
          className="mx-auto sm:mr-0 inline-flex items-center gap-2 px-4 py-1.5 rounded-full raaz-pill text-xs hover:text-[#38BDF8] hover:border-[#2563EB] transition"
          aria-label="Scroll to About section"
        >
          <span>ABOUT RAJ MEHRA</span>
          <motion.div
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <FiArrowDown size={14} className="text-[#38BDF8]" />
          </motion.div>
        </Link>
      </div>
    </section>
  );
}
