// components/ProcessSection.tsx
"use client";

import React from "react";
import { motion } from "framer-motion";
import { PROCESS_DATA } from "@/data/portfolioData";
import {
  FiSearch,
  FiCompass,
  FiLayout,
  FiCode,
  FiCheckCircle,
  FiSend,
  FiCheck,
} from "react-icons/fi";

const stepIconMap: Record<string, React.ReactNode> = {
  "01": <FiSearch size={22} />,
  "02": <FiCompass size={22} />,
  "03": <FiLayout size={22} />,
  "04": <FiCode size={22} />,
  "05": <FiCheckCircle size={22} />,
  "06": <FiSend size={22} />,
};

export default function ProcessSection() {
  return (
    <section id="process" className="py-24 sm:py-32 relative bg-[#05070D] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Editorial Eyebrow */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-14 pb-6 border-b border-white/5">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono tracking-[0.25em] text-[#38BDF8] uppercase font-bold">
              05 // METHODOLOGY & WORKFLOW
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
            <span className="text-xs font-mono text-[#64748B] uppercase">
              STRUCTURED EXECUTION
            </span>
          </div>

          <span className="text-xs font-mono text-[#94A3B8] hidden sm:block">
            6-PHASE DEVELOPMENT LIFECYCLE
          </span>
        </div>

        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#F8FAFC] font-editorial mb-4">
            Disciplined Engineering <br className="hidden sm:block" />
            <span className="text-gradient-electric">Workflow & Process.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed">
            Every web application, mobile app, and software project follows a structured 6-phase engineering roadmap designed for transparency, code quality, and on-time delivery.
          </p>
        </div>

        {/* 6 Process Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROCESS_DATA.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="p-7 sm:p-8 rounded-3xl raaz-card flex flex-col justify-between group hover:border-[#38BDF8]/40 relative overflow-hidden"
            >
              {/* Top Accent Pill and Icon */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-[#38BDF8] font-bold raaz-pill px-3 py-1 rounded-full border border-[#2563EB]/30">
                      STEP {step.number}
                    </span>
                    <span className="text-xs font-mono uppercase tracking-wider text-[#64748B]">
                      {step.step}
                    </span>
                  </div>

                  <div className="w-11 h-11 rounded-2xl bg-[#0A1020] border border-white/10 flex items-center justify-center text-[#38BDF8] group-hover:scale-110 group-hover:border-[#2563EB] group-hover:bg-[#2563EB]/15 transition-all">
                    {stepIconMap[step.number] || <FiCode size={20} />}
                  </div>
                </div>

                <h3 className="text-xl font-bold text-[#F8FAFC] group-hover:text-[#38BDF8] transition-colors mb-3">
                  {step.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed mb-6">
                  {step.description}
                </p>
              </div>

              {/* Deliverables Checklist */}
              <div className="pt-4 border-t border-white/5 space-y-2">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#64748B] font-semibold block mb-1">
                  Key Deliverables
                </span>
                {step.deliverables.map((item, dIdx) => (
                  <div key={dIdx} className="flex items-start gap-2 text-xs text-[#E2E8F0]">
                    <FiCheck className="text-[#38BDF8] mt-0.5 shrink-0" size={13} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
