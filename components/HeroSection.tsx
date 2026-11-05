// components/HeroSection.tsx
"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { FiArrowDown, FiArrowUpRight, FiLayers } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

// Lazy-load Three.js 3D Scene with no SSR for optimal performance
const Hero3DScene = dynamic(() => import("@/components/Hero3DScene"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 bg-[#05070D] flex items-center justify-center pointer-events-none">
      <div className="w-48 h-48 rounded-full border border-[#1677FF]/20 animate-pulse" />
    </div>
  ),
});

export default function HeroSection() {
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const x = (clientX / innerWidth - 0.5) * 20;
    const y = (clientY / innerHeight - 0.5) * 20;
    setMouseOffset({ x, y });
  };

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex flex-col justify-between pt-28 sm:pt-36 pb-12 px-4 sm:px-6 lg:px-12 overflow-hidden bg-[#05070D]"
    >
      {/* 1. Custom 3D Environment Background */}
      <Hero3DScene />

      {/* 2. Atmospheric Ambient Light Pools */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[750px] h-[750px] rounded-full bg-gradient-to-tr from-[#1677FF]/15 via-[#39A9FF]/10 to-transparent blur-[140px]" />
        <div className="absolute -bottom-24 -left-24 w-[500px] h-[500px] rounded-full bg-[#1677FF]/10 blur-[120px]" />
      </div>

      {/* 3. Main Centerpiece Composition */}
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center my-auto relative z-10">
        {/* Left Column: Oversized Editorial Typography & Creative Positioning */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 space-y-7 text-center lg:text-left"
        >
          {/* Status / Availability Pill */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.4 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-[0.2em] raaz-pill border border-[#1677FF]/40 text-[#39A9FF] shadow-[0_0_20px_rgba(22,119,255,0.25)]"
          >
            <span className="w-2 h-2 rounded-full bg-[#39A9FF] animate-pulse" />
            <span>{PERSONAL_INFO.statusBadge}</span>
          </motion.div>

          {/* Headline */}
          <div className="space-y-3">
            <h1 className="text-4xl sm:text-6xl xl:text-7xl font-black tracking-tight text-[#F5F7FF] font-editorial leading-[1.03]">
              BUILDING DIGITAL EXPERIENCES THAT{" "}
              <span className="text-gradient-electric block sm:inline">FEEL DIFFERENT.</span>
            </h1>

            {/* Dynamic Typewriter Roles */}
            <div className="h-8 sm:h-10 flex items-center justify-center lg:justify-start">
              <span className="text-sm sm:text-xl font-mono text-[#39A9FF] font-semibold tracking-wider">
                <Typewriter
                  words={PERSONAL_INFO.roles}
                  loop={0}
                  cursor
                  cursorStyle="▍"
                  typeSpeed={65}
                  deleteSpeed={35}
                  delaySpeed={1800}
                />
              </span>
            </div>
          </div>

          {/* Supporting Text */}
          <p className="text-base sm:text-lg text-[#929BB0] max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
            {PERSONAL_INFO.supportingText}
          </p>

          {/* Core Architectural Badges */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-2 pt-1">
            {["Next.js 16", "Three.js / WebGL", "React Native", "TypeScript", "Node.js", "Framer Motion"].map(
              (tech) => (
                <span
                  key={tech}
                  className="px-3.5 py-1 rounded-full text-xs font-mono bg-[#090F1D]/80 border border-white/5 text-[#929BB0] hover:border-[#1677FF]/40 hover:text-[#F5F7FF] transition"
                >
                  {tech}
                </span>
              )
            )}
          </div>

          {/* Animated CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-3">
            <Link
              href="#projects"
              className="flex items-center gap-2.5 px-7 py-4 rounded-2xl btn-electric font-bold text-sm tracking-wide"
            >
              <span>Explore My Work</span>
              <FiArrowUpRight size={17} />
            </Link>

            <Link
              href="#contact"
              className="flex items-center gap-2 px-7 py-4 rounded-2xl btn-ghost-raaz font-semibold text-sm tracking-wide"
            >
              <span>Let&apos;s Connect</span>
            </Link>

            <a
              href={PERSONAL_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-2xl raaz-pill text-emerald-400 hover:text-emerald-300 hover:border-emerald-500/40 transition"
              aria-label="Direct message on WhatsApp"
            >
              <FaWhatsapp size={19} />
            </a>
          </div>

          {/* Social Proof & Location Stamp */}
          <div className="pt-3 flex items-center justify-center lg:justify-start gap-6 text-xs font-mono text-[#5B657A]">
            <span>SEONI, MP • IST (UTC+5:30)</span>
            <span className="w-1 h-1 rounded-full bg-[#1677FF]" />
            <span>20+ VERIFIED PROJECTS</span>
          </div>
        </motion.div>

        {/* Right Column: Visual Centerpiece — Raaz's Real Photograph with CSS/3D Layered Compositing */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex items-center justify-center relative"
        >
          {/* Outer Interactive 3D Frame reacting to mouse parallax */}
          <div
            style={{
              transform: `perspective(1000px) rotateY(${mouseOffset.x}deg) rotateX(${-mouseOffset.y}deg)`,
              transition: "transform 0.15s ease-out",
            }}
            className="relative w-full max-w-[420px] aspect-[4/5] rounded-3xl p-3 bg-gradient-to-b from-[#1677FF]/20 via-[#090F1D]/80 to-[#05070D] border border-[#1677FF]/40 shadow-[0_20px_70px_rgba(22,119,255,0.28)] overflow-hidden group"
          >
            {/* Ambient Radial Backlight behind portrait */}
            <div className="absolute inset-0 bg-radial from-[#1677FF]/25 via-transparent to-transparent pointer-events-none" />

            {/* Top Coordinate Metadata Tags */}
            <div className="absolute top-5 left-5 right-5 z-20 flex items-center justify-between text-[10px] font-mono tracking-widest text-[#39A9FF] uppercase pointer-events-none">
              <span className="raaz-pill px-2.5 py-1 rounded-md border border-[#1677FF]/30">
                SYS // RAAZ MEHRA
              </span>
              <span className="raaz-pill px-2.5 py-1 rounded-md border border-[#1677FF]/30">
                22.08°N • 79.54°E
              </span>
            </div>

            {/* Inner Image Container — Preserves Raaz Mehra's Real Photograph Exactly */}
            <div className="relative w-full h-full rounded-2xl overflow-hidden bg-[#05070D]">
              <Image
                src={PERSONAL_INFO.profileImage}
                alt="Raj Mehra (Raaz Mehra) — Full Stack Developer & App Developer"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 450px"
                className="object-cover object-center filter contrast-[1.04] brightness-[0.98] transition-transform duration-700 group-hover:scale-105"
              />

              {/* Atmospheric Blue Rim & Vignette Overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#05070D] via-transparent to-black/20 pointer-events-none" />
              <div className="absolute inset-0 border border-[#39A9FF]/20 rounded-2xl pointer-events-none" />
            </div>

            {/* Bottom Floating Badge on Centerpiece */}
            <div className="absolute bottom-6 left-6 right-6 z-20 raaz-card p-4 rounded-2xl border border-[#1677FF]/30 backdrop-blur-2xl">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-extrabold text-[#F5F7FF] tracking-wide">
                    RAAZ MEHRA
                  </h3>
                  <p className="text-[10px] font-mono text-[#39A9FF] uppercase tracking-wider">
                    CREATIVE DEVELOPER
                  </p>
                </div>
                <div className="w-8 h-8 rounded-xl bg-[#1677FF]/20 border border-[#1677FF]/40 flex items-center justify-center text-[#39A9FF]">
                  <FiLayers size={15} />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* 4. Subtle Animated Scroll Indicator */}
      <div className="w-full flex items-center justify-between pt-10 text-xs font-mono text-[#929BB0] relative z-10 border-t border-white/5">
        <div className="hidden sm:flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-[#1677FF]" />
          <span>SCROLL TO EXPLORE ARCHITECTURE</span>
        </div>

        <Link
          href="#about"
          className="mx-auto sm:mr-0 inline-flex items-center gap-2 px-4 py-2 rounded-full raaz-pill text-xs hover:text-[#39A9FF] hover:border-[#1677FF] transition"
          aria-label="Scroll to About section"
        >
          <span>DISCOVER STORY</span>
          <motion.div
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <FiArrowDown size={14} className="text-[#39A9FF]" />
          </motion.div>
        </Link>
      </div>
    </section>
  );
}
