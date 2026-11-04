// components/Header.tsx
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { FiMenu, FiX, FiArrowUpRight } from "react-icons/fi";
import { FaWhatsapp, FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

const NAV_ITEMS = [
  { name: "About", href: "/#about", sectionId: "about" },
  { name: "Expertise", href: "/#expertise", sectionId: "expertise" },
  { name: "Projects", href: "/#projects", sectionId: "projects" },
  { name: "Experience", href: "/#experience", sectionId: "experience" },
  { name: "Services", href: "/#services", sectionId: "services" },
  { name: "Insights", href: "/insights", sectionId: "insights" },
  { name: "Contact", href: "/#contact", sectionId: "contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("hero");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Scroll position & progress calculation
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 30);

      const winHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (winHeight > 0) {
        setScrollProgress((scrollY / winHeight) * 100);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Active section intersection observer
  useEffect(() => {
    if (pathname !== "/") {
      return;
    }

    const sections = ["hero", "about", "expertise", "projects", "experience", "services", "contact"];
    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, {
      rootMargin: "-25% 0px -60% 0px",
      threshold: 0.1,
    });

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileMenuOpen]);

  // Close mobile menu on Esc key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      {/* Top Scroll Progress Indicator */}
      <div
        className="fixed top-0 left-0 right-0 h-[2.5px] z-50 bg-gradient-to-r from-[#1677FF] via-[#39A9FF] to-[#F5F7FF] transition-all duration-75 origin-left"
        style={{ transform: `scaleX(${scrollProgress / 100})` }}
        role="progressbar"
        aria-valuenow={Math.round(scrollProgress)}
        aria-valuemin={0}
        aria-valuemax={100}
      />

      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled ? "py-3" : "py-5 sm:py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <nav
            aria-label="Primary Navigation"
            className={`flex items-center justify-between px-4 sm:px-6 py-2.5 rounded-full transition-all duration-300 ${
              scrolled
                ? "bg-[#090F1D]/85 backdrop-blur-2xl border border-[#1677FF]/20 shadow-[0_15px_40px_rgba(0,0,0,0.7)]"
                : "bg-transparent border border-transparent"
            }`}
          >
            {/* Brand Monogram & Name */}
            <Link
              href="/"
              className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#39A9FF] rounded-full pr-2"
              aria-label="Raaz Mehra — Return to Homepage"
            >
              <div className="relative w-9 h-9 rounded-xl flex items-center justify-center bg-[#090F1D] border border-[#1677FF]/40 text-[#F5F7FF] font-black text-sm tracking-tighter group-hover:border-[#39A9FF] shadow-[0_0_20px_rgba(22,119,255,0.3)] transition-all">
                <span className="text-[#39A9FF] drop-shadow-[0_0_8px_#1677FF]">R</span>
                <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[#39A9FF] animate-pulse" />
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold tracking-[0.12em] text-sm sm:text-base text-[#F5F7FF] uppercase">
                  RAAZ <span className="text-[#39A9FF]">MEHRA</span>
                </span>
                <span className="text-[9px] font-mono tracking-[0.18em] text-[#929BB0] uppercase -mt-0.5 hidden sm:block">
                  CREATIVE DEVELOPER
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <ul className="hidden lg:flex items-center gap-1 px-4 py-1.5 rounded-full bg-[#05070D]/70 backdrop-blur-xl border border-white/5 shadow-inner">
              {NAV_ITEMS.map((item) => {
                const isSelected = activeSection === item.sectionId;
                return (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className={`relative px-4 py-1.5 rounded-full text-xs font-medium tracking-wide transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#39A9FF] ${
                        isSelected
                          ? "text-[#F5F7FF] font-semibold"
                          : "text-[#929BB0] hover:text-[#F5F7FF]"
                      }`}
                    >
                      {isSelected && (
                        <motion.div
                          layoutId="activePill"
                          className="absolute inset-0 bg-[#1677FF]/25 border border-[#1677FF]/40 rounded-full"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                      <span className="relative z-10">{item.name}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Quick Actions (Desktop) */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href={PERSONAL_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold btn-electric"
                aria-label="Direct message on WhatsApp"
              >
                <FaWhatsapp size={15} />
                <span>Let&apos;s Talk</span>
              </a>
            </div>

            {/* Mobile Menu Toggle Button */}
            <div className="flex items-center gap-2 lg:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2.5 rounded-full bg-[#090F1D]/80 border border-white/10 text-[#F5F7FF] hover:border-[#39A9FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#39A9FF] transition"
                aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 lg:hidden bg-[#05070D]/95 backdrop-blur-2xl flex flex-col justify-between p-6 sm:p-10"
            role="dialog"
            aria-modal="true"
          >
            {/* Top Bar inside Menu */}
            <div className="flex items-center justify-between">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3"
              >
                <div className="w-8 h-8 rounded-lg bg-[#090F1D] border border-[#1677FF]/40 flex items-center justify-center font-black text-sm text-[#39A9FF]">
                  R
                </div>
                <span className="font-extrabold tracking-widest text-sm text-[#F5F7FF] uppercase">
                  RAAZ MEHRA
                </span>
              </Link>

              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 rounded-full bg-[#090F1D] border border-white/10 text-[#F5F7FF]"
                aria-label="Close menu"
              >
                <FiX size={20} />
              </button>
            </div>

            {/* Navigation Links */}
            <ul className="space-y-4 my-auto">
              {NAV_ITEMS.map((item, idx) => (
                <motion.li
                  key={item.name}
                  initial={{ opacity: 0, x: -25 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.35 }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between text-2xl sm:text-3xl font-extrabold tracking-tight text-[#F5F7FF] hover:text-[#39A9FF] py-2 border-b border-white/5 transition"
                  >
                    <span>{item.name}</span>
                    <FiArrowUpRight className="text-[#39A9FF] opacity-60" size={20} />
                  </Link>
                </motion.li>
              ))}
            </ul>

            {/* Mobile Footer Channels */}
            <div className="space-y-4 pt-6 border-t border-white/10">
              <a
                href={PERSONAL_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl btn-electric text-sm font-bold"
              >
                <FaWhatsapp size={18} />
                <span>Chat on WhatsApp</span>
              </a>

              <div className="flex items-center justify-center gap-6 pt-2 text-[#929BB0]">
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F5F7FF] transition"
                  aria-label="GitHub"
                >
                  <FaGithub size={20} />
                </a>
                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#39A9FF] transition"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin size={20} />
                </a>
                <a
                  href={PERSONAL_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#39A9FF] transition"
                  aria-label="Instagram"
                >
                  <FaInstagram size={20} />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
