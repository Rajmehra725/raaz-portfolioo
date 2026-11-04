// components/LoadingScreen.tsx
"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Avoid blocking returning visitors
    if (sessionStorage.getItem("raaz_preloader_seen")) {
      const timeout = setTimeout(() => setLoading(false), 0);
      return () => clearTimeout(timeout);
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setLoading(false);
            sessionStorage.setItem("raaz_preloader_seen", "true");
          }, 350);
          return 100;
        }
        // Swift, non-frustrating organic acceleration
        const increment = Math.floor(Math.random() * 14) + 8;
        return Math.min(100, prev + increment);
      });
    }, 45);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="raaz-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03, filter: "blur(8px)" }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#05070D] text-[#F5F7FF] select-none"
        >
          {/* Ambient Electric Blue Glow */}
          <div className="absolute w-96 h-96 rounded-full bg-[#1677FF]/15 blur-3xl pointer-events-none animate-pulse" />

          {/* Animated R Monogram Emblem */}
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative mb-8 flex items-center justify-center"
          >
            <div className="relative w-24 h-24 rounded-2xl flex items-center justify-center border border-[#1677FF]/30 bg-[#090F1D]/80 backdrop-blur-2xl shadow-[0_0_50px_rgba(22,119,255,0.35)] overflow-hidden">
              {/* Rotating Ambient Border Glow */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-tr from-[#1677FF]/20 via-transparent to-[#39A9FF]/30"
                animate={{ rotate: 360 }}
                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
              />

              {/* Custom SVG Geometric "R" Monogram with Glow */}
              <svg
                viewBox="0 0 100 100"
                className="w-14 h-14 relative z-10 drop-shadow-[0_0_12px_#39A9FF]"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Outer decorative ring */}
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  stroke="rgba(22,119,255,0.25)"
                  strokeWidth="2"
                  strokeDasharray="4 6"
                />
                {/* R glyph path */}
                <motion.path
                  d="M32 24 H56 C68 24 74 31 74 40 C74 48 68 54 56 55 L74 76 H60 L44 56 H32 V76 H22 V24 H32 Z M32 34 V46 H54 C60 46 64 43 64 40 C64 36 60 34 54 34 H32 Z"
                  fill="url(#rGrad)"
                  initial={{ opacity: 0.7 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
                />
                <defs>
                  <linearGradient id="rGrad" x1="20" y1="20" x2="80" y2="80" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#F5F7FF" />
                    <stop offset="0.5" stopColor="#39A9FF" />
                    <stop offset="1" stopColor="#1677FF" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </motion.div>

          {/* Brand Name Typography */}
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.5 }}
            className="text-xl sm:text-2xl font-black tracking-[0.25em] text-[#F5F7FF] uppercase mb-1.5"
          >
            RAAZ MEHRA
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25, duration: 0.5 }}
            className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#929BB0] mb-8"
          >
            Creative Developer • Digital Experience Creator
          </motion.p>

          {/* Electric Blue Progress Bar */}
          <div className="w-52 sm:w-64 h-[3px] bg-[#090F1D] rounded-full overflow-hidden relative border border-white/5">
            <motion.div
              className="h-full bg-gradient-to-r from-[#1677FF] via-[#39A9FF] to-[#F5F7FF] rounded-full shadow-[0_0_15px_#1677FF]"
              style={{ width: `${progress}%` }}
              transition={{ ease: "easeOut" }}
            />
          </div>

          {/* Numerical Progress Indicator */}
          <div className="mt-3.5 flex items-center gap-2">
            <span className="text-xs font-mono tracking-widest text-[#39A9FF]">
              {String(progress).padStart(2, "0")}%
            </span>
            <span className="text-[10px] font-mono text-[#5B657A] uppercase tracking-wider">
              {progress < 100 ? "INITIALIZING EXPERIENCE" : "READY"}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
