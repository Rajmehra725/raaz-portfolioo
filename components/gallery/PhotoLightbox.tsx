// components/gallery/PhotoLightbox.tsx
"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiChevronLeft,
  FiChevronRight,
  FiDownload,
  FiMaximize2,
  FiMinimize2,
  FiX,
  FiZoomIn,
  FiZoomOut,
} from "react-icons/fi";
import type { GalleryPhoto } from "@/data/galleryData";
import PhotoPicture from "./PhotoPicture";

interface PhotoLightboxProps {
  photos: GalleryPhoto[];
  currentIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

const ZOOM_STEPS = [1, 1.75, 2.5] as const;

export default function PhotoLightbox({
  photos,
  currentIndex,
  onClose,
  onSelectIndex,
}: PhotoLightboxProps) {
  const isOpen = currentIndex !== null && currentIndex >= 0 && currentIndex < photos.length;
  const activePhoto = isOpen ? photos[currentIndex] : null;

  const [zoomStepIdx, setZoomStepIdx] = useState(0);
  const [showInfoBar, setShowInfoBar] = useState(true);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const zoomLevel = ZOOM_STEPS[zoomStepIdx];

  const goPrev = useCallback(() => {
    if (!isOpen || photos.length === 0) return;
    setZoomStepIdx(0);
    onSelectIndex((currentIndex - 1 + photos.length) % photos.length);
  }, [currentIndex, isOpen, onSelectIndex, photos.length]);

  const goNext = useCallback(() => {
    if (!isOpen || photos.length === 0) return;
    setZoomStepIdx(0);
    onSelectIndex((currentIndex + 1) % photos.length);
  }, [currentIndex, isOpen, onSelectIndex, photos.length]);

  const cycleZoom = () => {
    setZoomStepIdx((prev) => (prev + 1) % ZOOM_STEPS.length);
  };

  const zoomIn = () => {
    setZoomStepIdx((prev) => Math.min(ZOOM_STEPS.length - 1, prev + 1));
  };

  const zoomOut = () => {
    setZoomStepIdx((prev) => Math.max(0, prev - 1));
  };

  const handleClose = useCallback(() => {
    setZoomStepIdx(0);
    onClose();
  }, [onClose]);

  // Body scroll lock & keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        handleClose();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      } else if (e.key === "+" || e.key === "=") {
        e.preventDefault();
        setZoomStepIdx((prev) => Math.min(ZOOM_STEPS.length - 1, prev + 1));
      } else if (e.key === "-" || e.key === "_") {
        e.preventDefault();
        setZoomStepIdx((prev) => Math.max(0, prev - 1));
      } else if (e.key === "0") {
        e.preventDefault();
        setZoomStepIdx(0);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [goNext, goPrev, handleClose, isOpen]);

  // Quietly preload immediate neighbor full images only once viewer is open
  useEffect(() => {
    if (!isOpen || photos.length <= 1 || currentIndex === null) return;
    const prevIdx = (currentIndex - 1 + photos.length) % photos.length;
    const nextIdx = (currentIndex + 1) % photos.length;
    [photos[prevIdx], photos[nextIdx]].forEach((neighbor) => {
      if (!neighbor) return;
      const preloader = new window.Image();
      preloader.src = neighbor.webpSrc;
    });
  }, [currentIndex, isOpen, photos]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!touchStartRef.current || e.changedTouches.length !== 1 || zoomLevel > 1) {
      touchStartRef.current = null;
      return;
    }
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && activePhoto && currentIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          role="dialog"
          aria-modal="true"
          aria-label={`Photo viewer: ${activePhoto.title}`}
          className="fixed inset-0 z-50 bg-[#05070D]/95 backdrop-blur-2xl flex flex-col justify-between select-none"
        >
          {/* Top Apple Photos Style HUD */}
          <div className="flex items-center justify-between gap-3 px-4 sm:px-6 pt-4 pb-3 border-b border-white/10 bg-[#05070D]/60 backdrop-blur-xl z-20">
            <div className="flex items-center gap-3 min-w-0">
              <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-white/10 text-[#F8FAFC] text-xs font-mono shrink-0">
                {String(currentIndex + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}
              </span>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-semibold text-[#F8FAFC] truncate">
                  {activePhoto.title}
                </p>
                <p className="text-[11px] font-mono text-[#94A3B8] truncate hidden sm:block">
                  {activePhoto.category} &bull; {activePhoto.width}&times;{activePhoto.height} ({activePhoto.aspectLabel})
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={zoomOut}
                disabled={zoomStepIdx === 0}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-35 text-[#F8FAFC] transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] cursor-pointer"
                aria-label="Zoom out"
              >
                <FiZoomOut size={16} />
              </button>

              <button
                type="button"
                onClick={cycleZoom}
                className="px-2.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-[#F8FAFC] text-xs font-mono transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] cursor-pointer"
                aria-label={`Current zoom ${zoomLevel}x. Click to adjust zoom`}
              >
                {zoomLevel}x
              </button>

              <button
                type="button"
                onClick={zoomIn}
                disabled={zoomStepIdx === ZOOM_STEPS.length - 1}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-35 text-[#F8FAFC] transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] cursor-pointer"
                aria-label="Zoom in"
              >
                <FiZoomIn size={16} />
              </button>

              <button
                type="button"
                onClick={() => setShowInfoBar((v) => !v)}
                className="hidden sm:inline-flex p-2 rounded-full bg-white/10 hover:bg-white/20 text-[#F8FAFC] transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] cursor-pointer"
                aria-label={showInfoBar ? "Hide photo caption and scrubber" : "Show photo caption and scrubber"}
              >
                {showInfoBar ? <FiMinimize2 size={16} /> : <FiMaximize2 size={16} />}
              </button>

              <a
                href={activePhoto.jpegFallbackSrc}
                download={`${activePhoto.slug}.jpg`}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-[#F8FAFC] transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                aria-label={`Download ${activePhoto.title}`}
              >
                <FiDownload size={16} />
              </a>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={handleClose}
                className="p-2 sm:p-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] cursor-pointer ml-1"
                aria-label="Close photo viewer"
              >
                <FiX size={18} />
              </button>
            </div>
          </div>

          {/* Main Uncropped Photo Viewport */}
          <div
            className="relative flex-1 flex items-center justify-center overflow-auto px-2 sm:px-14 py-3"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {/* Ambient Click-to-Close Backdrop (only triggers on empty backdrop, not photo) */}
            <div
              className="absolute inset-0 z-0"
              onClick={handleClose}
              aria-hidden="true"
            />

            {/* Previous Arrow */}
            {photos.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goPrev();
                }}
                className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/12 hover:bg-white/25 backdrop-blur-xl border border-white/15 items-center justify-center text-white transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] cursor-pointer"
                aria-label="Previous photograph"
              >
                <FiChevronLeft size={22} />
              </button>
            )}

            {/* Complete Uncropped Image Display */}
            <motion.div
              key={activePhoto.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              onDoubleClick={cycleZoom}
              className="relative z-10 max-h-full max-w-full flex items-center justify-center"
            >
              <div
                className="transition-transform duration-200 ease-out flex items-center justify-center"
                style={{
                  transform: `scale(${zoomLevel})`,
                  transformOrigin: "center center",
                }}
              >
                <PhotoPicture
                  photo={activePhoto}
                  variant="full"
                  priority
                  className="block max-h-[70vh] sm:max-h-[76vh] max-w-[92vw]"
                  imgClassName="max-h-[70vh] sm:max-h-[76vh] max-w-[92vw] w-auto h-auto object-contain rounded-xl shadow-[0_25px_70px_rgba(0,0,0,0.8)]"
                />
              </div>
            </motion.div>

            {/* Next Arrow */}
            {photos.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goNext();
                }}
                className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/12 hover:bg-white/25 backdrop-blur-xl border border-white/15 items-center justify-center text-white transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] cursor-pointer"
                aria-label="Next photograph"
              >
                <FiChevronRight size={22} />
              </button>
            )}
          </div>

          {/* Mobile Touch Nav + Caption + Apple Photos Filmstrip Scrubber */}
          {showInfoBar && (
            <div className="z-20 border-t border-white/10 bg-[#05070D]/80 backdrop-blur-xl px-4 pt-3 pb-[max(0.85rem,env(safe-area-inset-bottom))] space-y-2.5">
              {/* Mobile Bottom Nav Row + Caption */}
              <div className="max-w-5xl mx-auto flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={goPrev}
                  className="sm:hidden p-2.5 rounded-full bg-white/10 text-white active:scale-95 transition"
                  aria-label="Previous photograph"
                >
                  <FiChevronLeft size={18} />
                </button>

                <p className="text-xs sm:text-sm text-[#CBD5E1] text-center mx-auto line-clamp-2 max-w-2xl">
                  {activePhoto.caption}
                </p>

                <button
                  type="button"
                  onClick={goNext}
                  className="sm:hidden p-2.5 rounded-full bg-white/10 text-white active:scale-95 transition"
                  aria-label="Next photograph"
                >
                  <FiChevronRight size={18} />
                </button>
              </div>

              {/* Thumbnail Scrubber */}
              <div
                className="max-w-5xl mx-auto flex items-center justify-start sm:justify-center gap-1.5 overflow-x-auto pb-0.5"
                role="tablist"
                aria-label="Gallery thumbnail scrubber"
              >
                {photos.map((thumb, idx) => {
                  const selected = idx === currentIndex;
                  return (
                    <button
                      key={thumb.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      aria-label={`View photo ${idx + 1}: ${thumb.title}`}
                      onClick={() => {
                        setZoomStepIdx(0);
                        onSelectIndex(idx);
                      }}
                      className={`relative shrink-0 rounded-lg overflow-hidden transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                        selected
                          ? "w-12 h-14 ring-2 ring-[#38BDF8] opacity-100 scale-105"
                          : "w-9 h-12 opacity-50 hover:opacity-85"
                      }`}
                    >
                      <PhotoPicture
                        photo={thumb}
                        variant="thumb"
                        imgClassName="w-full h-full object-cover"
                        style={{ objectPosition: `50% ${thumb.focalY}%` }}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
