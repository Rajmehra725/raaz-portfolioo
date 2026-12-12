// components/gallery/AppleGalleryExperience.tsx
"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FiArrowUpRight,
  FiCamera,
  FiColumns,
  FiGrid,
  FiHelpCircle,
  FiMaximize2,
  FiMoon,
  FiSun,
} from "react-icons/fi";
import { useTheme } from "@/context/ThemeContext";
import {
  GALLERY_AEO_INTRO,
  GALLERY_FAQS,
  getAvailableCategories,
  type GalleryCategory,
  type GalleryPhoto,
} from "@/data/galleryData";
import PhotoPicture from "./PhotoPicture";
import PhotoLightbox from "./PhotoLightbox";

interface AppleGalleryExperienceProps {
  photos: GalleryPhoto[];
}

export default function AppleGalleryExperience({ photos }: AppleGalleryExperienceProps) {
  const { isDark, toggleTheme } = useTheme();
  const categories = useMemo(() => getAvailableCategories(photos), [photos]);

  const [activeCategory, setActiveCategory] = useState<"All Photos" | GalleryCategory>("All Photos");
  const [layoutMode, setLayoutMode] = useState<"masonry" | "contained">("masonry");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredPhotos = useMemo(() => {
    if (activeCategory === "All Photos") return photos;
    return photos.filter((photo) => photo.category === activeCategory);
  }, [activeCategory, photos]);

  // Surface tokens inspired by Apple Photos Light Ivory & Obsidian Dark themes
  const shellBg = isDark ? "bg-[#05070D] text-[#F8FAFC]" : "bg-[#FBFBFD] text-[#0F172A]";
  const glassSurface = isDark
    ? "bg-[#0B101C]/80 border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.55)]"
    : "bg-white/85 border-slate-200/90 shadow-[0_18px_45px_rgba(15,23,42,0.06)]";
  const mutedText = isDark ? "text-[#94A3B8]" : "text-slate-600";
  const subtlePill = isDark
    ? "bg-[#111827]/90 border-white/10 text-[#CBD5E1] hover:border-[#38BDF8]/40"
    : "bg-[#F2F2F7] border-slate-200 text-slate-700 hover:bg-slate-200/80";
  const activePill = isDark
    ? "bg-[#2563EB] border-[#38BDF8]/50 text-white shadow-[0_6px_20px_rgba(37,99,235,0.4)]"
    : "bg-[#0F172A] border-[#0F172A] text-white shadow-sm";

  return (
    <main className={`min-h-screen transition-colors duration-300 pt-28 sm:pt-32 pb-24 ${shellBg}`}>
      {/* Subtle Top Ambient Aura */}
      <div className="pointer-events-none fixed inset-x-0 top-0 h-[420px] overflow-hidden z-0">
        <div
          className={`mx-auto w-[780px] h-[360px] rounded-full blur-[140px] ${
            isDark ? "bg-[#2563EB]/12" : "bg-sky-400/12"
          }`}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 space-y-12">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb">
          <ol className={`flex items-center gap-2 text-xs font-mono ${mutedText}`}>
            <li>
              <Link
                href="/"
                className="hover:text-[#38BDF8] transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded"
              >
                Home
              </Link>
            </li>
            <li>/</li>
            <li
              className={isDark ? "text-[#38BDF8]" : "text-blue-600 font-semibold"}
              aria-current="page"
            >
              Photo Gallery
            </li>
          </ol>
        </nav>

        {/* Hero & AEO Identity Introduction */}
        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-3xl space-y-4">
            <div
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-medium tracking-wide ${
                isDark
                  ? "bg-[#0A1020] border-[#2563EB]/35 text-[#38BDF8]"
                  : "bg-blue-50 border-blue-200 text-blue-700"
              }`}
            >
              <FiCamera size={14} />
              <span>PERSONAL COLLECTION &bull; {photos.length} VERIFIED PHOTOGRAPHS</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-black tracking-tight font-editorial leading-[1.06]">
              Raaz Mehra{" "}
              <span className={isDark ? "text-gradient-electric" : "text-blue-600"}>
                Photo Gallery
              </span>
            </h1>

            <p className={`text-base sm:text-lg leading-relaxed ${mutedText}`}>
              {GALLERY_AEO_INTRO}
            </p>
          </div>

          {/* Apple-Style Theme & View Toolbar */}
          <div
            className={`inline-flex flex-wrap items-center gap-2 p-2 rounded-2xl border backdrop-blur-2xl self-start lg:self-end ${glassSurface}`}
          >
            {/* Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${subtlePill}`}
              aria-label={`Switch to ${isDark ? "Light Ivory" : "Dark"} Gallery mode`}
            >
              {isDark ? <FiSun size={14} className="text-amber-400" /> : <FiMoon size={14} className="text-indigo-600" />}
              <span>{isDark ? "Light Mode" : "Dark Mode"}</span>
            </button>

            <div className={`h-5 w-px ${isDark ? "bg-white/10" : "bg-slate-200"}`} aria-hidden="true" />

            {/* Presentation Style Switch: Natural Masonry vs Contained Editorial Cards */}
            <div className="inline-flex items-center gap-1" role="group" aria-label="Gallery grid style">
              <button
                type="button"
                onClick={() => setLayoutMode("masonry")}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium border transition cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                  layoutMode === "masonry" ? activePill : subtlePill
                }`}
                aria-pressed={layoutMode === "masonry"}
              >
                <FiColumns size={13} />
                <span>Natural</span>
              </button>

              <button
                type="button"
                onClick={() => setLayoutMode("contained")}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium border transition cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                  layoutMode === "contained" ? activePill : subtlePill
                }`}
                aria-pressed={layoutMode === "contained"}
              >
                <FiGrid size={13} />
                <span>Framed</span>
              </button>
            </div>
          </div>
        </header>

        {/* Sticky Frosted Glass Category Segmented Bar */}
        <section
          aria-label="Photo Categories"
          className={`sticky top-20 z-30 p-2.5 sm:p-3 rounded-2xl border backdrop-blur-2xl flex flex-wrap items-center justify-between gap-3 ${glassSurface}`}
        >
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter photos by category">
            {categories.map((cat) => {
              const selected = activeCategory === cat.name;
              return (
                <button
                  key={cat.name}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setActiveCategory(cat.name);
                    setLightboxIndex(null);
                  }}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium border transition cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                    selected ? activePill : subtlePill
                  }`}
                >
                  <span>{cat.name}</span>
                  <span
                    className={`text-[11px] font-mono px-1.5 py-0.5 rounded-full ${
                      selected
                        ? "bg-white/20 text-white"
                        : isDark
                        ? "bg-white/5 text-[#94A3B8]"
                        : "bg-white text-slate-500"
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>

          <span className={`text-xs font-mono px-2 hidden sm:inline ${mutedText}`}>
            Showing {filteredPhotos.length} of {photos.length} uncropped photos
          </span>
        </section>

        {/* Apple Photos Responsive Gallery Grid */}
        <section aria-label={`${activeCategory} photographs`}>
          {layoutMode === "masonry" ? (
            /* Natural Aspect Masonry: Respects exact 3:4, 2:3, 9:16, 9:20, landscape & square ratios without cropping faces or feet */
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 sm:gap-5 space-y-4 sm:space-y-5">
              {filteredPhotos.map((photo, idx) => (
                <motion.figure
                  key={photo.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: Math.min(idx * 0.03, 0.35) }}
                  className={`break-inside-avoid rounded-3xl overflow-hidden border group transition-all duration-300 ${glassSurface}`}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="relative block w-full text-left overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] cursor-pointer"
                    aria-label={`Open full-screen viewer for ${photo.title}`}
                  >
                    <div
                      className={`w-full overflow-hidden ${isDark ? "bg-[#090D16]" : "bg-slate-100"}`}
                      style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
                    >
                      <PhotoPicture
                        photo={photo}
                        variant="thumb"
                        priority={idx < 3}
                        imgClassName="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        style={{ objectPosition: `50% ${photo.focalY}%` }}
                      />
                    </div>

                    {/* Hover Lightbox Affordance Badge */}
                    <span
                      className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-black/55 backdrop-blur-md border border-white/20 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity"
                      aria-hidden="true"
                    >
                      <FiMaximize2 size={14} />
                    </span>

                    <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-[10px] font-mono text-white/90 border border-white/15 opacity-90 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                      {photo.category} &bull; {photo.aspectLabel}
                    </span>
                  </button>

                  <figcaption className="px-5 py-3.5 space-y-1">
                    <h2 className="text-sm font-bold leading-snug">{photo.title}</h2>
                    <p className={`text-xs leading-relaxed ${mutedText}`}>{photo.caption}</p>
                  </figcaption>
                </motion.figure>
              ))}
            </div>
          ) : (
            /* Editorial Contained Cards: Balanced grid cards with object-contain showing 100% of every image inside neutral matte frames */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredPhotos.map((photo, idx) => (
                <motion.figure
                  key={photo.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: Math.min(idx * 0.03, 0.35) }}
                  className={`rounded-3xl overflow-hidden border flex flex-col justify-between group transition-all duration-300 ${glassSurface}`}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="relative block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] cursor-pointer"
                    aria-label={`Open full-screen viewer for ${photo.title}`}
                  >
                    <div
                      className={`w-full aspect-[4/5] p-3 flex items-center justify-center ${
                        isDark ? "bg-[#090C14]" : "bg-[#F3F4F6]"
                      }`}
                    >
                      <PhotoPicture
                        photo={photo}
                        variant="thumb"
                        priority={idx < 3}
                        imgClassName="w-full h-full object-contain rounded-xl transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>

                    <span
                      className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/55 backdrop-blur-md border border-white/20 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      aria-hidden="true"
                    >
                      <FiMaximize2 size={14} />
                    </span>
                  </button>

                  <figcaption
                    className={`px-5 py-4 space-y-1 border-t ${
                      isDark ? "border-white/5" : "border-slate-200/80"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[10px] font-mono uppercase tracking-wider ${
                          isDark ? "text-[#38BDF8]" : "text-blue-600"
                        }`}
                      >
                        {photo.category}
                      </span>
                      <span className={`text-[10px] font-mono ${mutedText}`}>
                        {photo.width}&times;{photo.height}
                      </span>
                    </div>
                    <h2 className="text-sm font-bold leading-snug">{photo.title}</h2>
                    <p className={`text-xs leading-relaxed ${mutedText}`}>{photo.caption}</p>
                  </figcaption>
                </motion.figure>
              ))}
            </div>
          )}
        </section>

        {/* Grounded AEO Frequently Asked Questions */}
        <section
          id="gallery-faq"
          aria-labelledby="gallery-faq-title"
          className={`rounded-3xl p-6 sm:p-10 border space-y-6 ${glassSurface}`}
        >
          <div className="space-y-2 max-w-2xl">
            <div
              className={`inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] ${
                isDark ? "text-[#38BDF8]" : "text-blue-600"
              }`}
            >
              <FiHelpCircle size={14} />
              <span>ABOUT THIS GALLERY // AEO</span>
            </div>
            <h2 id="gallery-faq-title" className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {GALLERY_FAQS.map((faq) => (
              <div
                key={faq.question}
                className={`p-5 rounded-2xl border space-y-2 ${
                  isDark
                    ? "bg-[#05070D]/70 border-white/10"
                    : "bg-[#FBFBFD] border-slate-200/80"
                }`}
              >
                <h3 className="text-sm sm:text-base font-bold">{faq.question}</h3>
                <p className={`text-xs sm:text-sm leading-relaxed ${mutedText}`}>{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Internal Cross-Links Between Gallery, Biography & Portfolio */}
        <section
          aria-label="Explore related pages"
          className={`rounded-3xl p-6 sm:p-8 border flex flex-col lg:flex-row lg:items-center justify-between gap-5 ${glassSurface}`}
        >
          <div className="space-y-1">
            <h2 className="text-lg sm:text-xl font-bold">
              Explore Raj Mehra (Raaz Mehra) Across the Official Platform
            </h2>
            <p className={`text-xs sm:text-sm ${mutedText}`}>
              Continue from personal photographs to full biography chapters, software projects, and contact channels.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {[
              { label: "Homepage", href: "/" },
              { label: "Official Biography", href: "/biography" },
              { label: "About Raj Mehra", href: "/about-raj-mehra" },
              { label: "Software Projects", href: "/projects" },
              { label: "Contact", href: "/contact" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${subtlePill}`}
              >
                <span>{item.label}</span>
                <FiArrowUpRight size={13} />
              </Link>
            ))}
          </div>
        </section>
      </div>

      {/* Full-Screen Interactive Image Viewer */}
      <PhotoLightbox
        photos={filteredPhotos}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={(idx) => setLightboxIndex(idx)}
      />
    </main>
  );
}
