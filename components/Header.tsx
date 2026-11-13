// components/Header.tsx
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { FiMenu, FiX, FiArrowUpRight, FiFileText } from "react-icons/fi";
import { FaWhatsapp, FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

const NAV_ITEMS = [
  { name: "Home", href: "/", sectionId: "hero" },
  { name: "About", href: "/#about", sectionId: "about" },
  { name: "Services", href: "/#services", sectionId: "services" },
  { name: "Skills", href: "/#expertise", sectionId: "expertise" },
  { name: "Projects", href: "/#projects", sectionId: "projects" },
  { name: "Process", href: "/#process", sectionId: "process" },
  { name: "Experience", href: "/#experience", sectionId: "experience" },
  { name: "Blog", href: "/blog", sectionId: "blog" },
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
      setScrolled(scrollY > 25);

      const winHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (winHeight > 0) {
        setScrollProgress((scrollY / winHeight) * 100);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Active section observer on homepage
  useEffect(() => {
    if (pathname !== "/") {
      if (pathname.startsWith("/blog")) setActiveSection("blog");
      else if (pathname.startsWith("/projects")) setActiveSection("projects");
      else if (pathname.startsWith("/services") || pathname.startsWith("/web-development") || pathname.startsWith("/app-development") || pathname.startsWith("/full-stack-development")) setActiveSection("services");
      else if (pathname.startsWith("/about")) setActiveSection("about");
      else if (pathname.startsWith("/contact")) setActiveSection("contact");
      else setActiveSection("");
      return;
    }

    const sections = ["hero", "about", "services", "expertise", "projects", "process", "experience", "contact"];
    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, {
      rootMargin: "-20% 0px -60% 0px",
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
        className="fixed top-0 left-0 right-0 h-[2.5px] z-50 bg-gradient-to-r from-[#2563EB] via-[#38BDF8] to-[#F8FAFC] transition-all duration-75 origin-left"
        style={{ transform: `scaleX(${scrollProgress / 100})` }}
        role="progressbar"
        aria-valuenow={Math.round(scrollProgress)}
        aria-valuemin={0}
        aria-valuemax={100}
      />

      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled ? "py-2.5 sm:py-3" : "py-4 sm:py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <nav
            aria-label="Primary Navigation"
            className={`flex items-center justify-between px-3 sm:px-5 py-2 rounded-full transition-all duration-300 ${
              scrolled
                ? "bg-[#0A1020]/90 backdrop-blur-2xl border border-[#2563EB]/25 shadow-[0_15px_40px_rgba(0,0,0,0.7)]"
                : "bg-[#05070D]/40 backdrop-blur-md border border-white/5"
            }`}
          >
            {/* Brand Logo / Wordmark */}
            <Link
              href="/"
              className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded-full pr-2"
              aria-label="Raj Mehra (Raaz Mehra) — Return to Homepage"
            >
              <div className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center bg-[#0A1020] border border-[#2563EB]/40 text-[#F8FAFC] font-black text-sm tracking-tighter group-hover:border-[#38BDF8] shadow-[0_0_18px_rgba(37,99,235,0.35)] transition-all">
                <span className="text-[#38BDF8] drop-shadow-[0_0_8px_#2563EB]">R</span>
                <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[#38BDF8] animate-pulse" />
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold tracking-wider text-xs sm:text-sm text-[#F8FAFC] uppercase">
                  RAJ MEHRA <span className="text-[#38BDF8] text-[10px] sm:text-xs font-semibold">(RAAZ)</span>
                </span>
                <span className="text-[9px] font-mono tracking-widest text-[#94A3B8] uppercase -mt-0.5 hidden sm:block">
                  FULL STACK & APP DEV
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <ul className="hidden xl:flex items-center gap-0.5 px-3 py-1 rounded-full bg-[#05070D]/80 backdrop-blur-xl border border-white/5 shadow-inner">
              {NAV_ITEMS.map((item) => {
                const isSelected = activeSection === item.sectionId;
                return (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wide transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                        isSelected
                          ? "text-[#F8FAFC] font-semibold"
                          : "text-[#94A3B8] hover:text-[#F8FAFC]"
                      }`}
                    >
                      {isSelected && (
                        <motion.div
                          layoutId="activePill"
                          className="absolute inset-0 bg-[#2563EB]/25 border border-[#2563EB]/40 rounded-full"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                      <span className="relative z-10">{item.name}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Quick Actions (Desktop & Tablet) */}
            <div className="hidden md:flex items-center gap-2 sm:gap-3">
              <a
                href={PERSONAL_INFO.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-[#94A3B8] hover:text-[#38BDF8] hover:border-[#2563EB]/40 border border-white/5 transition"
                aria-label="Download Resume"
              >
                <FiFileText size={13} />
                <span>Resume</span>
              </a>

              <a
                href={PERSONAL_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs font-semibold btn-electric"
                aria-label="Direct message on WhatsApp"
              >
                <FaWhatsapp size={15} />
                <span>Let&apos;s Talk</span>
              </a>
            </div>

            {/* Mobile Menu Toggle Button */}
            <div className="flex items-center gap-2 xl:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 sm:p-2.5 rounded-full bg-[#0A1020]/90 border border-white/10 text-[#F8FAFC] hover:border-[#38BDF8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] transition"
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
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 xl:hidden bg-[#05070D]/95 backdrop-blur-2xl flex flex-col justify-between p-6 sm:p-10"
            role="dialog"
            aria-modal="true"
          >
            {/* Top Bar inside Menu */}
            <div className="flex items-center justify-between">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2.5"
              >
                <div className="w-8 h-8 rounded-lg bg-[#0A1020] border border-[#2563EB]/40 flex items-center justify-center font-black text-sm text-[#38BDF8]">
                  R
                </div>
                <span className="font-extrabold tracking-widest text-sm text-[#F8FAFC] uppercase">
                  RAJ MEHRA <span className="text-[#38BDF8]">(RAAZ)</span>
                </span>
              </Link>

              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 rounded-full bg-[#0A1020] border border-white/10 text-[#F8FAFC]"
                aria-label="Close menu"
              >
                <FiX size={20} />
              </button>
            </div>

            {/* Navigation Links */}
            <ul className="space-y-3 sm:space-y-4 my-auto overflow-y-auto max-h-[60vh] py-4">
              {NAV_ITEMS.map((item, idx) => (
                <motion.li
                  key={item.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * idx, duration: 0.3 }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between text-xl sm:text-2xl font-bold tracking-tight text-[#F8FAFC] hover:text-[#38BDF8] py-1.5 border-b border-white/5 transition"
                  >
                    <span>{item.name}</span>
                    <FiArrowUpRight className="text-[#38BDF8] opacity-60" size={18} />
                  </Link>
                </motion.li>
              ))}
            </ul>

            {/* Mobile Footer Channels */}
            <div className="space-y-3 pt-4 border-t border-white/10">
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={PERSONAL_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl btn-electric text-xs font-bold"
                >
                  <FaWhatsapp size={16} />
                  <span>WhatsApp</span>
                </a>

                <a
                  href={PERSONAL_INFO.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl btn-ghost-raaz text-xs font-bold"
                >
                  <FiFileText size={16} />
                  <span>Resume PDF</span>
                </a>
              </div>

              <div className="flex items-center justify-center gap-6 pt-2 text-[#94A3B8]">
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F8FAFC] transition"
                  aria-label="GitHub"
                >
                  <FaGithub size={20} />
                </a>
                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#38BDF8] transition"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin size={20} />
                </a>
                <a
                  href={PERSONAL_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#38BDF8] transition"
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
