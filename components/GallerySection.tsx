// components/GallerySection.tsx
"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowUpRight, FiCamera, FiMaximize2 } from "react-icons/fi";
import { useTheme } from "@/context/ThemeContext";
import {
  getFeaturedGalleryItems,
  getGalleryItemsFromManifest,
} from "@/data/galleryData";
import PhotoPicture from "@/components/gallery/PhotoPicture";
import PhotoLightbox from "@/components/gallery/PhotoLightbox";

export default function GallerySection() {
  const { isDark } = useTheme();
  const allPhotos = useMemo(() => getGalleryItemsFromManifest(), []);
  const featuredPhotos = useMemo(() => getFeaturedGalleryItems(allPhotos), [allPhotos]);

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const handleOpenPreview = (photoId: string) => {
    const idx = allPhotos.findIndex((item) => item.id === photoId);
    setLightboxIndex(idx >= 0 ? idx : 0);
  };

  return (
    <section
      id="gallery"
      aria-labelledby="homepage-gallery-heading"
      className={`py-24 sm:py-32 relative border-t transition-colors duration-300 ${
        isDark
          ? "bg-[#05070D] text-[#F8FAFC] border-white/5"
          : "bg-[#FBFBFD] text-[#0F172A] border-slate-200"
      }`}
    >
      {/* Subtle Ambient Aura */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className={`absolute -top-24 right-1/4 w-[480px] h-[480px] rounded-full blur-[150px] ${
            isDark ? "bg-[#2563EB]/10" : "bg-sky-300/15"
          }`}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Editorial Eyebrow Row */}
        <div
          className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-14 pb-6 border-b ${
            isDark ? "border-white/5" : "border-slate-200"
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono tracking-[0.25em] text-[#38BDF8] uppercase font-bold">
              MOMENTS &amp; MEMORIES // GALLERY
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
            <span className={`text-xs font-mono uppercase ${isDark ? "text-[#64748B]" : "text-slate-500"}`}>
              PERSONAL COLLECTION
            </span>
          </div>

          <span className={`text-xs font-mono hidden sm:block ${isDark ? "text-[#94A3B8]" : "text-slate-600"}`}>
            {allPhotos.length} CURATED PHOTOGRAPHS &bull; APPLE PHOTOS INSPIRED
          </span>
        </div>

        {/* Heading & View All Action */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <div
              className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono border ${
                isDark
                  ? "bg-[#0A1020] border-[#2563EB]/30 text-[#38BDF8]"
                  : "bg-blue-50 border-blue-200 text-blue-700"
              }`}
            >
              <FiCamera size={12} />
              <span>Moments, Memories &amp; My Journey.</span>
            </div>

            <h2
              id="homepage-gallery-heading"
              className="text-3xl sm:text-5xl font-black tracking-tight font-editorial"
            >
              Raaz Mehra —{" "}
              <span className={isDark ? "text-gradient-electric" : "text-blue-600"}>
                Photo Gallery
              </span>
            </h2>

            <p className={`text-base sm:text-lg leading-relaxed ${isDark ? "text-[#94A3B8]" : "text-slate-600"}`}>
              Selected personal portraits, candid everyday moments, and travel scenes in an uncropped Apple Photos-inspired showcase.
            </p>
          </div>

          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl btn-electric text-sm font-bold shrink-0 self-start lg:self-end focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
          >
            <span>View All Photos ({allPhotos.length})</span>
            <FiArrowUpRight size={16} />
          </Link>
        </div>

        {/* Natural Aspect Masonry Grid for Featured Portraits (Zero cropped heads or limbs) */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {featuredPhotos.map((photo, idx) => (
            <motion.figure
              key={photo.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: Math.min(idx * 0.06, 0.3) }}
              className={`break-inside-avoid rounded-3xl overflow-hidden border group transition-all duration-300 ${
                isDark
                  ? "bg-[#0A1020]/75 border-white/10 hover:border-[#38BDF8]/40 shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
                  : "bg-white border-slate-200 hover:border-blue-300 shadow-[0_14px_35px_rgba(15,23,42,0.06)]"
              }`}
            >
              <button
                type="button"
                onClick={() => handleOpenPreview(photo.id)}
                className="relative block w-full text-left overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] cursor-pointer"
                aria-label={`Inspect ${photo.title} in full-screen gallery viewer`}
              >
                <div
                  className={`w-full overflow-hidden ${isDark ? "bg-[#080C17]" : "bg-slate-100"}`}
                  style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
                >
                  <PhotoPicture
                    photo={photo}
                    variant="thumb"
                    priority={idx === 0}
                    imgClassName="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    style={{ objectPosition: `50% ${photo.focalY}%` }}
                  />
                </div>

                <span
                  className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-black/55 backdrop-blur-md border border-white/20 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  aria-hidden="true"
                >
                  <FiMaximize2 size={14} />
                </span>

                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 via-black/35 to-transparent text-white">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#38BDF8] block">
                    {photo.category}
                  </span>
                  <span className="text-sm font-bold leading-snug block truncate">
                    {photo.title}
                  </span>
                </div>
              </button>
            </motion.figure>
          ))}
        </div>

        {/* Bottom Centered Secondary CTA */}
        <div className="mt-12 text-center">
          <Link
            href="/gallery"
            className={`inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl text-sm font-semibold border transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
              isDark
                ? "btn-ghost-raaz border-white/10"
                : "bg-white border-slate-200 text-slate-900 hover:border-blue-400 shadow-sm"
            }`}
          >
            <span>Open Complete Photo Gallery</span>
            <FiArrowUpRight size={16} className="text-[#38BDF8]" />
          </Link>
        </div>
      </div>

      {/* Interactive Lightbox allowing cycling across all 15 photos */}
      <PhotoLightbox
        photos={allPhotos}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={(idx) => setLightboxIndex(idx)}
      />
    </section>
  );
}
