// components/ProjectModal.tsx
"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ProjectItem } from "@/data/portfolioData";
import { FiX, FiExternalLink, FiGithub, FiCheck, FiLayers, FiCode, FiArrowUpRight } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (project) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const inquiryUrl = `https://wa.me/917509291446?text=${encodeURIComponent(
    `Hello Raj, I reviewed your project "${project.title}" and would like to discuss it.`
  )}`;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#05070D]/85 backdrop-blur-xl transition-opacity"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: "spring", damping: 28, stiffness: 320 }}
          className="relative w-full max-w-3xl bg-[#0A1020] text-[#F8FAFC] rounded-3xl p-6 sm:p-8 shadow-[0_25px_80px_rgba(0,0,0,0.8)] border border-[#2563EB]/30 z-10 my-8 max-h-[90vh] overflow-y-auto"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full raaz-pill hover:bg-white/10 text-[#94A3B8] hover:text-[#F8FAFC] transition"
            aria-label="Close modal"
          >
            <FiX size={20} />
          </button>

          {/* Header Badges */}
          <div className="flex flex-wrap items-center gap-2 mb-3 pr-10">
            <span
              className={`px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider font-bold ${
                project.status === "Live"
                  ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                  : "bg-[#2563EB]/20 text-[#38BDF8] border border-[#2563EB]/30"
              }`}
            >
              ● {project.status}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-medium raaz-pill text-[#94A3B8]">
              {project.category}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-mono text-[#38BDF8] raaz-pill border border-[#2563EB]/30">
              {project.platform}
            </span>
          </div>

          {/* Title & Tagline */}
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#F8FAFC] mb-2 tracking-tight">
            {project.title}
          </h2>
          <p className="text-sm sm:text-base text-[#94A3B8] mb-6">
            {project.tagline}
          </p>

          {/* Media Showcase */}
          <div className="relative rounded-2xl overflow-hidden mb-6 aspect-video bg-[#05070D] border border-white/5 flex items-center justify-center">
            <Image
              src={project.image}
              alt={project.title}
              fill
              unoptimized={project.image.endsWith(".svg")}
              sizes="(max-width: 768px) 100vw, 800px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A1020]/80 via-transparent to-transparent pointer-events-none" />
          </div>

          {/* Architecture Overview */}
          <div className="mb-6">
            <h3 className="text-xs uppercase tracking-widest font-mono text-[#38BDF8] mb-2 flex items-center gap-2">
              <FiLayers /> Architecture Overview
            </h3>
            <p className="text-sm sm:text-base text-[#E2E8F0] leading-relaxed">
              {project.overview}
            </p>
          </div>

          {/* Objectives */}
          {project.objectives && project.objectives.length > 0 && (
            <div className="mb-6">
              <h3 className="text-xs uppercase tracking-widest font-mono text-[#94A3B8] mb-3">
                Core Engineering Objectives
              </h3>
              <ul className="space-y-2">
                {project.objectives.map((obj, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#94A3B8]">
                    <FiCheck className="text-[#38BDF8] mt-0.5 shrink-0" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Features */}
          {project.features && project.features.length > 0 && (
            <div className="mb-6">
              <h3 className="text-xs uppercase tracking-widest font-mono text-[#94A3B8] mb-3">
                Key Modules & Functional Architecture
              </h3>
              <ul className="grid sm:grid-cols-2 gap-2.5">
                {project.features.map((feat, i) => (
                  <li
                    key={i}
                    className="p-3.5 rounded-xl bg-[#05070D] border border-white/5 text-xs sm:text-sm text-[#E2E8F0] flex items-start gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8] mt-1.5 shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Verified Technology Stack */}
          <div className="mb-8">
            <h3 className="text-xs uppercase tracking-widest font-mono text-[#94A3B8] mb-3 flex items-center gap-2">
              <FiCode /> Verified Technology Stack
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-lg text-xs font-mono bg-[#2563EB]/15 border border-[#2563EB]/30 text-[#38BDF8]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Actions & Links */}
          <div className="flex flex-wrap items-center gap-3 pt-5 border-t border-white/10">
            <Link
              href={`/projects/${project.slug}`}
              onClick={onClose}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl btn-electric text-xs font-semibold"
            >
              <span>Full Case Study Page</span>
              <FiArrowUpRight size={13} />
            </Link>

            {project.liveLink && (
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl btn-ghost-raaz font-semibold text-xs transition"
              >
                <FiExternalLink /> Live Demo
              </a>
            )}

            {project.githubLink && (
              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl btn-ghost-raaz font-semibold text-xs transition"
              >
                <FiGithub /> Source Code
              </a>
            )}

            <a
              href={inquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition ml-auto"
            >
              <FaWhatsapp size={16} /> Discuss on WhatsApp
            </a>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
