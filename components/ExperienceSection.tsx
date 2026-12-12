// components/ExperienceSection.tsx
"use client";

import React from "react";
import { motion } from "framer-motion";
import { TIMELINE_EXPERIENCE, EDUCATION_DATA } from "@/data/portfolioData";
import { FiBookOpen, FiCheck, FiCalendar } from "react-icons/fi";

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-24 sm:py-32 relative bg-[#05070D] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Editorial Eyebrow */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-16 pb-6 border-b border-white/5">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono tracking-[0.25em] text-[#39A9FF] uppercase font-bold">
              04 // CHRONOLOGY & TRAJECTORY
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#1677FF]" />
            <span className="text-xs font-mono text-[#5B657A] uppercase">
              PROFESSIONAL MILESTONES
            </span>
          </div>

          <span className="text-xs font-mono text-[#929BB0] hidden sm:block">
            VERIFIED INDUSTRY JOURNEY
          </span>
        </div>

        {/* Headline */}
        <div className="max-w-3xl mb-16">
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#F5F7FF] font-editorial mb-4">
            Professional Timeline & <br className="hidden sm:block" />
            <span className="text-gradient-electric">Academic Pedigree.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#929BB0] leading-relaxed">
            A chronicle of practical systems building, architectural breakthroughs, and rigorous Computer Science foundations.
          </p>
        </div>

        {/* Vertical Timeline Structure */}
        <div className="relative pl-6 sm:pl-10 border-l border-[#1677FF]/30 space-y-12 sm:space-y-16">
          {TIMELINE_EXPERIENCE.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="relative"
            >
              {/* Timeline Connection Node */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-[#05070D] border-2 border-[#39A9FF] shadow-[0_0_12px_#1677FF]" />

              {/* Timeline Card */}
              <div className="rounded-3xl p-7 sm:p-10 raaz-card border border-white/10 hover:border-[#39A9FF]/40 transition-all duration-300">
                {/* Period & Role Badges */}
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono text-[#39A9FF] bg-[#1677FF]/15 border border-[#1677FF]/30">
                    <FiCalendar size={13} />
                    <span>{item.period}</span>
                  </span>
                  {item.organization && (
                    <span className="text-xs font-mono text-[#929BB0] raaz-pill px-3 py-1 rounded-full">
                      {item.organization}
                    </span>
                  )}
                </div>

                {/* Title */}
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#F5F7FF] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm font-mono text-[#39A9FF] mb-4">
                  {item.role}
                </p>

                {/* Description */}
                <p className="text-sm sm:text-base text-[#929BB0] leading-relaxed mb-6">
                  {item.description}
                </p>

                {/* Highlights List */}
                <div className="space-y-2.5 pt-4 border-t border-white/5">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#5B657A] font-semibold block mb-2">
                    Key Technical Achievements
                  </span>
                  {item.highlights.map((highlight, hIdx) => (
                    <div key={hIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#D4DAE8]">
                      <FiCheck className="text-[#39A9FF] mt-1 shrink-0" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Education Credentials Section */}
        <div className="mt-20 pt-12 border-t border-white/5">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#39A9FF] mb-6">
            <FiBookOpen size={16} />
            <span>Academic Qualifications</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {EDUCATION_DATA.map((edu, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="p-8 rounded-3xl raaz-card border border-[#1677FF]/25 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-mono border inline-block ${
                      edu.status === "Currently Pursuing"
                        ? "text-[#38BDF8] bg-[#2563EB]/20 border-[#38BDF8]/40 font-semibold"
                        : "text-emerald-400 bg-emerald-500/10 border-emerald-500/30"
                    }`}
                  >
                    Status: {edu.status}
                  </span>
                  <span className="text-[11px] font-mono text-[#929BB0]">
                    {edu.location}
                  </span>
                </div>

                <h4 className="text-xl font-bold text-[#F5F7FF]">
                  {edu.degree}
                </h4>

                <p className="text-xs font-mono text-[#38BDF8]">
                  Specialization: {edu.specialization}
                </p>

                <p className="text-xs font-mono text-[#929BB0]">
                  Institution: {edu.institution} &bull; {edu.location}
                </p>

                <p className="text-xs text-[#929BB0] leading-relaxed pt-3 border-t border-white/5">
                  <strong className="text-[#F5F7FF]">Academic Scope:</strong> {edu.focus}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
