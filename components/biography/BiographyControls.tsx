// components/biography/BiographyControls.tsx
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { FiArrowDown, FiBookOpen, FiChevronDown, FiChevronUp, FiGlobe, FiList } from "react-icons/fi";
import type { BiographyChapter } from "@/data/biographyData";

interface BiographyBarProps {
  chapters: BiographyChapter[];
  tocTitle: string;
  chapterPrefix: string;
  localeSwitchLabel: string;
  localeSwitchHref: string;
}

export function BeginJourneyButton({ label, targetId }: { label: string; targetId: string }) {
  const handleScroll = () => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <button
      type="button"
      onClick={handleScroll}
      className="inline-flex items-center gap-2.5 px-7 py-4 rounded-2xl bio-btn-gold font-bold text-sm tracking-wide cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D06B]"
    >
      <span>{label}</span>
      <FiArrowDown size={16} />
    </button>
  );
}

export function DocumentaryControlRail({
  chapters,
  tocTitle,
  chapterPrefix,
  localeSwitchLabel,
  localeSwitchHref,
}: BiographyBarProps) {
  const [scrollPercent, setScrollPercent] = useState(0);
  const [activeChapterId, setActiveChapterId] = useState<string>(chapters[0]?.id ?? "chapter-1");
  const [tocOpen, setTocOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total > 0) {
        const pct = Math.min(100, Math.max(0, Math.round((window.scrollY / total) * 100)));
        setScrollPercent(pct);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveChapterId(entry.target.id);
          }
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: 0.05 }
    );

    for (const ch of chapters) {
      const node = document.getElementById(ch.id);
      if (node) observer.observe(node);
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, [chapters]);

  const activeIndex = Math.max(
    0,
    chapters.findIndex((c) => c.id === activeChapterId)
  );
  const activeChapter = chapters[activeIndex] ?? chapters[0];

  const jumpToChapter = (id: string) => {
    setTocOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      {/* Top Warm-Gold Documentary Reading Progress Bar (just below fixed header) */}
      <div
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#D4AF37]/25 bg-[#0B0C0F]/92 backdrop-blur-xl px-4 py-2.5"
        role="region"
        aria-label="Documentary Reading Controls"
      >
        <div
          className="absolute top-0 left-0 h-[2px] bg-gradient-to-r from-[#D4AF37] via-[#F3D06B] to-[#FFFBEB] transition-all duration-150"
          style={{ width: `${scrollPercent}%` }}
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3 text-xs">
          {/* Active Chapter Status */}
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/35 text-[#F3D06B] font-mono shrink-0">
              <FiBookOpen size={12} />
              <span>
                {chapterPrefix} {String(activeIndex + 1).padStart(2, "0")}/
                {String(chapters.length).padStart(2, "0")}
              </span>
            </span>
            {activeChapter && (
              <span className="text-[#EAE6DF] font-medium truncate hidden sm:inline">
                {activeChapter.title}
              </span>
            )}
          </div>

          {/* Interactive Actions */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <span className="font-mono text-[#A8A29E] hidden md:inline">
              {scrollPercent}%
            </span>

            <Link
              href={localeSwitchHref}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bio-btn-outline text-[11px] sm:text-xs font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D06B]"
            >
              <FiGlobe size={12} className="text-[#D4AF37]" />
              <span>{localeSwitchLabel}</span>
            </Link>

            <button
              type="button"
              onClick={() => setTocOpen((prev) => !prev)}
              aria-expanded={tocOpen}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#D4AF37] text-[#0B0C0F] font-bold text-[11px] sm:text-xs cursor-pointer hover:brightness-110 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D06B]"
            >
              <FiList size={13} />
              <span className="hidden sm:inline">{tocTitle}</span>
              <span className="sm:hidden">Chapters</span>
              {tocOpen ? <FiChevronDown size={13} /> : <FiChevronUp size={13} />}
            </button>
          </div>
        </div>

        {/* Collapsible Chapter Jump Drawer */}
        {tocOpen && (
          <div className="max-w-7xl mx-auto mt-3 pt-3 border-t border-white/10 max-h-[48vh] overflow-y-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 pb-1">
              {chapters.map((ch, idx) => {
                const isActive = ch.id === activeChapterId;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => jumpToChapter(ch.id)}
                    className={`p-2.5 rounded-xl text-left text-xs transition flex items-center gap-2.5 cursor-pointer ${
                      isActive
                        ? "bg-[#D4AF37]/20 border border-[#D4AF37]/60 text-[#F3D06B]"
                        : "bg-[#13151B] border border-white/5 text-[#B4AEA3] hover:text-[#F3EFE6] hover:border-[#D4AF37]/30"
                    }`}
                  >
                    <span className="font-mono text-[11px] text-[#D4AF37] shrink-0">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="font-medium truncate">{ch.title}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
