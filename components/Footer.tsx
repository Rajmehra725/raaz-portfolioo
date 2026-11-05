// components/Footer.tsx
"use client";

import React from "react";
import Link from "next/link";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { FaGithub, FaLinkedin, FaWhatsapp, FaEnvelope } from "react-icons/fa";
import { FiArrowUp } from "react-icons/fi";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/5 bg-[#05070D] text-[#F5F7FF] pt-20 pb-12 overflow-hidden">
      {/* Ambient Electric Blue Bottom Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-[#1677FF]/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/5">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <div className="w-9 h-9 rounded-xl bg-[#090F1D] border border-[#1677FF]/40 flex items-center justify-center font-black text-sm text-[#39A9FF] shadow-[0_0_15px_rgba(22,119,255,0.3)]">
                R
              </div>
              <span className="font-extrabold tracking-widest text-base sm:text-lg uppercase text-[#F5F7FF]">
                RAJ MEHRA <span className="text-[#39A9FF]">(RAAZ)</span>
              </span>
            </Link>

            <p className="text-sm text-[#929BB0] max-w-sm leading-relaxed">
              Full Stack Developer & App Developer based in Seoni, MP. Engineering modern websites, mobile apps, and immersive 3D digital experiences.
            </p>

            {/* Availability Badge */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-[#1677FF]/15 text-[#39A9FF] border border-[#1677FF]/30">
                <span className="w-2 h-2 rounded-full bg-[#39A9FF] animate-pulse" />
                {PERSONAL_INFO.statusBadge}
              </span>
              <span className="text-xs font-mono text-[#929BB0] raaz-pill px-3 py-1 rounded-full">
                {PERSONAL_INFO.timezone}
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-[#39A9FF] font-semibold">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm text-[#929BB0]">
              {[
                { name: "About Story", href: "/#about" },
                { name: "Expertise Matrix", href: "/#expertise" },
                { name: "Cinematic Projects", href: "/#projects" },
                { name: "Engineering Insights", href: "/insights" },
                { name: "Software Engineer in Seoni", href: "/software-engineer-seoni" },
                { name: "Author Profile", href: "/author/raj-mehra" },
                { name: "Frequently Asked Questions", href: "/#faq" },
                { name: "Services", href: "/#services" },
                { name: "Direct Contact", href: "/#contact" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="hover:text-[#F5F7FF] hover:translate-x-1 inline-block transition-transform duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect Column */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-[#39A9FF] font-semibold">
              Direct Channels
            </h4>
            <p className="text-xs text-[#929BB0] leading-relaxed">
              Available for full-time flagship roles, high-impact freelance architectures, and creative agency collaborations.
            </p>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href={PERSONAL_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl raaz-card text-xs font-semibold hover:text-[#39A9FF]"
                aria-label="WhatsApp"
              >
                <FaWhatsapp className="text-emerald-400" size={15} />
                <span>WhatsApp</span>
              </a>

              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl raaz-card text-xs font-semibold hover:text-[#39A9FF]"
                aria-label="Email"
              >
                <FaEnvelope className="text-[#39A9FF]" size={14} />
                <span>Email</span>
              </a>

              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl raaz-card text-xs font-semibold hover:text-[#39A9FF]"
                aria-label="GitHub"
              >
                <FaGithub size={14} />
                <span>GitHub</span>
              </a>

              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl raaz-card text-xs font-semibold hover:text-[#39A9FF]"
                aria-label="LinkedIn"
              >
                <FaLinkedin className="text-[#39A9FF]" size={14} />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Sub-Footer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#929BB0] font-mono">
          <p>© {new Date().getFullYear()} RAAZ MEHRA. All Rights Reserved. Engineered with Next.js 16 & Three.js.</p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-4 py-2 rounded-full raaz-pill hover:text-[#F5F7FF] hover:border-[#39A9FF] transition"
            aria-label="Back to top"
          >
            <span>BACK TO TOP</span>
            <FiArrowUp size={14} className="text-[#39A9FF]" />
          </button>
        </div>
      </div>
    </footer>
  );
}
