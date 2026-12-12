// components/Footer.tsx
"use client";

import React from "react";
import Link from "next/link";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { FaGithub, FaLinkedin, FaWhatsapp, FaEnvelope, FaInstagram } from "react-icons/fa";
import { FiArrowUp, FiMapPin, FiShield, FiFileText } from "react-icons/fi";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/5 bg-[#05070D] text-[#F8FAFC] pt-20 pb-12 overflow-hidden">
      {/* Ambient Electric Blue Bottom Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-[#2563EB]/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-16 border-b border-white/5">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <div className="w-9 h-9 rounded-xl bg-[#0A1020] border border-[#2563EB]/40 flex items-center justify-center font-black text-sm text-[#38BDF8] shadow-[0_0_15px_rgba(37,99,235,0.3)]">
                R
              </div>
              <span className="font-extrabold tracking-widest text-base sm:text-lg uppercase text-[#F8FAFC]">
                RAJ MEHRA <span className="text-[#38BDF8]">(RAAZ)</span>
              </span>
            </Link>

            <p className="text-sm text-[#94A3B8] max-w-sm leading-relaxed">
              Full Stack Developer & App Developer based in Seoni, Madhya Pradesh, India. Engineering modern websites, mobile apps, and full-stack software.
            </p>

            {/* Location & Timezone Badges */}
            <div className="space-y-2 pt-1 text-xs font-mono text-[#94A3B8]">
              <div className="flex items-center gap-1.5">
                <FiMapPin className="text-[#38BDF8]" size={13} />
                <span>Seoni, Madhya Pradesh (480661), India</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#2563EB]/15 text-[#38BDF8] border border-[#2563EB]/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8] animate-pulse" />
                  {PERSONAL_INFO.statusBadge}
                </span>
                <span className="raaz-pill px-2.5 py-1 rounded-full text-[11px]">
                  {PERSONAL_INFO.timezone}
                </span>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-[#38BDF8] font-semibold">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-[#94A3B8]">
              {[
                { name: "Home", href: "/" },
                { name: "Biography (The Story)", href: "/biography" },
                { name: "Photo Gallery", href: "/gallery" },
                { name: "About Raj Mehra", href: "/about-raj-mehra" },
                { name: "All Services", href: "/services" },
                { name: "Web Development", href: "/web-development" },
                { name: "Mobile App Development", href: "/app-development" },
                { name: "Full Stack Development", href: "/full-stack-development" },
                { name: "Software Development Seoni", href: "/software-development-seoni" },
                { name: "Verified Projects", href: "/projects" },
                { name: "Technical Blog", href: "/blog" },
                { name: "Contact & Enquiry", href: "/contact" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="hover:text-[#F8FAFC] hover:translate-x-1 inline-block transition-transform duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Quick Links */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-[#38BDF8] font-semibold">
              Services
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-[#94A3B8]">
              {[
                { name: "Website Development", href: "/web-development" },
                { name: "Mobile App Development", href: "/app-development" },
                { name: "Full Stack Development", href: "/full-stack-development" },
                { name: "UI/UX Development", href: "/services#uiux-dev" },
                { name: "Backend Development", href: "/services#backend-dev" },
                { name: "API Integration", href: "/services#api-integration" },
                { name: "Website Optimization", href: "/services#website-optimization" },
                { name: "SEO & Digital Solutions", href: "/services#seo-digital-solutions" },
              ].map((service) => (
                <li key={service.name}>
                  <Link
                    href={service.href}
                    className="hover:text-[#F8FAFC] hover:translate-x-1 inline-block transition-transform duration-200"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect & Legal Column */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-[#38BDF8] font-semibold">
              Direct Channels
            </h4>
            <p className="text-xs text-[#94A3B8] leading-relaxed">
              Available for high-impact project engagements, full-time opportunities, and digital collaborations.
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              <a
                href={PERSONAL_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3 py-2 rounded-xl raaz-card text-xs font-semibold hover:text-[#38BDF8]"
                aria-label="WhatsApp"
              >
                <FaWhatsapp className="text-emerald-400" size={15} />
                <span>WhatsApp</span>
              </a>

              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="flex items-center gap-2 px-3 py-2 rounded-xl raaz-card text-xs font-semibold hover:text-[#38BDF8]"
                aria-label="Email"
              >
                <FaEnvelope className="text-[#38BDF8]" size={14} />
                <span>Email</span>
              </a>

              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3 py-2 rounded-xl raaz-card text-xs font-semibold hover:text-[#38BDF8]"
                aria-label="GitHub (Rajmehra725)"
                title="GitHub: Rajmehra725"
              >
                <FaGithub size={14} />
                <span>GitHub (@Rajmehra725)</span>
              </a>

              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3 py-2 rounded-xl raaz-card text-xs font-semibold hover:text-[#38BDF8]"
                aria-label="LinkedIn (Raj Mehra)"
                title="LinkedIn: Raj Mehra"
              >
                <FaLinkedin className="text-[#38BDF8]" size={14} />
                <span>LinkedIn (Raj Mehra)</span>
              </a>

              <a
                href={PERSONAL_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3 py-2 rounded-xl raaz-card text-xs font-semibold hover:text-[#38BDF8]"
                aria-label="Instagram (@itzzzme_raazzz)"
                title="Instagram: @itzzzme_raazzz"
              >
                <FaInstagram className="text-pink-400" size={14} />
                <span>Instagram (@itzzzme_raazzz)</span>
              </a>
            </div>

            {/* Legal Links */}
            <div className="pt-3 border-t border-white/5 space-y-1.5 text-xs text-[#94A3B8]">
              <div>
                <Link href="/privacy-policy" className="hover:text-[#F8FAFC] inline-flex items-center gap-1.5">
                  <FiShield size={12} className="text-[#38BDF8]" />
                  <span>Privacy Policy</span>
                </Link>
              </div>
              <div>
                <Link href="/terms" className="hover:text-[#F8FAFC] inline-flex items-center gap-1.5">
                  <FiFileText size={12} className="text-[#38BDF8]" />
                  <span>Terms and Conditions</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Sub-Footer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#94A3B8] font-mono">
          <p>© {new Date().getFullYear()} RAJ MEHRA (RAAZ MEHRA). All Rights Reserved. Engineered with Next.js 16 & Three.js.</p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-4 py-2 rounded-full raaz-pill hover:text-[#F8FAFC] hover:border-[#38BDF8] transition cursor-pointer"
            aria-label="Back to top"
          >
            <span>BACK TO TOP</span>
            <FiArrowUp size={14} className="text-[#38BDF8]" />
          </button>
        </div>
      </div>
    </footer>
  );
}
