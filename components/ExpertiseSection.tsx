// components/ExpertiseSection.tsx
"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SKILLS_DATA } from "@/data/portfolioData";
import {
  FiLayout,
  FiServer,
  FiSmartphone,
  FiDatabase,
  FiCpu,
  FiPenTool,
} from "react-icons/fi";

const categoryIconMap: Record<string, React.ReactNode> = {
  "Frontend Development": <FiLayout size={18} />,
  "Backend Development": <FiServer size={18} />,
  "Mobile App Development": <FiSmartphone size={18} />,
  Databases: <FiDatabase size={18} />,
  "Tools and Platforms": <FiCpu size={18} />,
  "Design and Animation": <FiPenTool size={18} />,
};

export default function ExpertiseSection() {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const currentCategory = SKILLS_DATA[selectedIdx] || SKILLS_DATA[0];

  return (
    <section id="expertise" className="py-24 sm:py-32 relative bg-[#05070D] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Editorial Eyebrow */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-16 pb-6 border-b border-white/5">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono tracking-[0.25em] text-[#38BDF8] uppercase font-bold">
              03 // TECHNOLOGIES & CAPABILITIES
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
            <span className="text-xs font-mono text-[#64748B] uppercase">
              TECHNICAL EXPERTISE
            </span>
          </div>

          <span className="text-xs font-mono text-[#94A3B8] hidden sm:block">
            6 VERIFIED ENGINEERING DOMAINS
          </span>
        </div>

        {/* Section Headline */}
        <div className="max-w-3xl mb-14">
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#F8FAFC] font-editorial mb-4">
            Interactive Technology <span className="text-gradient-electric">Matrix.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed">
            Organized across 6 specialized engineering disciplines. Every technology represents proven production usage in real-world web applications, mobile apps, and systems.
          </p>
        </div>

        {/* Interactive Category Selector Tabs */}
        <div className="flex flex-wrap items-center gap-2.5 mb-12">
          {SKILLS_DATA.map((cat, idx) => {
            const isSelected = selectedIdx === idx;
            return (
              <button
                key={cat.category}
                onClick={() => setSelectedIdx(idx)}
                className={`flex items-center gap-2.5 px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                  isSelected
                    ? "bg-[#2563EB] text-[#F8FAFC] shadow-[0_10px_25px_rgba(37,99,235,0.4)] scale-102"
                    : "raaz-card text-[#94A3B8] hover:text-[#F8FAFC] hover:border-[#2563EB]/40"
                }`}
              >
                <span className={isSelected ? "text-[#F8FAFC]" : "text-[#38BDF8]"}>
                  {categoryIconMap[cat.category] || <FiCpu size={16} />}
                </span>
                <span>{cat.category}</span>
                <span
                  className={`text-[10px] font-mono px-2 py-0.5 rounded-md ${
                    isSelected ? "bg-white/20 text-white" : "bg-white/5 text-[#64748B]"
                  }`}
                >
                  {cat.skills.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Visualization Display */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentCategory.category}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35 }}
            className="rounded-3xl p-6 sm:p-10 raaz-card border border-[#2563EB]/30 relative overflow-hidden"
          >
            {/* Background Ambient Glow */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#2563EB]/10 rounded-full blur-3xl pointer-events-none" />

            {/* Header info */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-white/5">
              <div>
                <span className="text-xs font-mono text-[#38BDF8] uppercase tracking-widest block mb-1">
                  Active Discipline
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#F8FAFC]">
                  {currentCategory.category}
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[#94A3B8] max-w-md sm:text-right">
                {currentCategory.description}
              </p>
            </div>

            {/* Skills Grid with Verified Focus Tags */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {currentCategory.skills.map((skill, i) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.3 }}
                  whileHover={{ y: -3 }}
                  className="p-5 rounded-2xl bg-[#05070D] border border-white/5 hover:border-[#38BDF8]/40 transition-all duration-300 group"
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h4 className="text-base font-bold text-[#F8FAFC] group-hover:text-[#38BDF8] transition-colors">
                      {skill.name}
                    </h4>
                    <span className="w-2 h-2 rounded-full bg-[#2563EB] mt-1.5 shrink-0 shadow-[0_0_8px_#2563EB]" />
                  </div>
                  <p className="text-xs font-mono text-[#94A3B8] leading-relaxed">
                    {skill.focus}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Full Landscape Strip */}
        <div className="mt-14 pt-10 border-t border-white/5">
          <span className="text-xs font-mono uppercase tracking-widest text-[#38BDF8] block mb-6">
            Complete Engineering Landscape
          </span>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {SKILLS_DATA.map((cat, idx) => (
              <button
                key={cat.category}
                onClick={() => setSelectedIdx(idx)}
                className={`p-4 rounded-2xl text-left raaz-card transition-all cursor-pointer ${
                  selectedIdx === idx ? "border-[#38BDF8] bg-[#0A1020]" : "hover:border-white/20"
                }`}
              >
                <div className="text-[#38BDF8] mb-2">
                  {categoryIconMap[cat.category] || <FiCpu size={16} />}
                </div>
                <h5 className="text-xs font-bold text-[#F8FAFC] mb-1">
                  {cat.category}
                </h5>
                <span className="text-[10px] font-mono text-[#64748B]">
                  {cat.skills.length} core stacks
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
