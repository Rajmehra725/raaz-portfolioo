// components/ProjectCard.tsx
"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiExternalLink, FiGithub, FiArrowUpRight, FiLayers } from "react-icons/fi";
import { ProjectItem } from "@/data/portfolioData";

interface ProjectCardProps {
  project: ProjectItem;
  index?: number;
  onSelect?: (project: ProjectItem) => void;
  cinematicLayout?: boolean;
}

export default function ProjectCard({
  project,
  index = 0,
  onSelect,
  cinematicLayout = false,
}: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative rounded-3xl overflow-hidden raaz-card flex flex-col ${
        cinematicLayout ? "lg:grid lg:grid-cols-12 lg:gap-8 items-stretch" : ""
      }`}
    >
      {/* Visual Showcase Media */}
      <div
        className={`relative overflow-hidden bg-[#05070D] cursor-pointer ${
          cinematicLayout
            ? "lg:col-span-7 h-64 sm:h-80 lg:h-full min-h-[280px]"
            : "h-56 sm:h-64 w-full"
        }`}
        onClick={() => onSelect && onSelect(project)}
      >
        <Image
          src={project.image}
          alt={`Preview of ${project.title} - ${project.platform}`}
          fill
          unoptimized={project.image.endsWith(".svg")}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Cinematic Vignette & Ambient Glow */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1020] via-transparent to-black/30 pointer-events-none" />

        {/* Top Floating Meta Badges */}
        <div className="absolute top-4 left-4 flex flex-wrap items-center gap-2 z-10">
          <span
            className={`px-3 py-1 rounded-full text-[10px] font-mono tracking-wider uppercase font-bold backdrop-blur-md ${
              project.status === "Live"
                ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                : "bg-[#2563EB]/20 text-[#38BDF8] border border-[#2563EB]/30"
            }`}
          >
            ● {project.status}
          </span>
          <span className="px-2.5 py-1 rounded-full text-[10px] font-mono tracking-wider raaz-pill text-[#F8FAFC]/90">
            {project.platform}
          </span>
        </div>

        {/* Hover Click Prompt */}
        <div className="absolute bottom-4 right-4 px-3 py-1.5 rounded-full raaz-pill text-xs font-mono text-[#38BDF8] flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span>QUICK VIEW</span>
          <FiArrowUpRight size={14} />
        </div>
      </div>

      {/* Editorial Content Info */}
      <div
        className={`p-6 sm:p-8 flex flex-col justify-between flex-1 ${
          cinematicLayout ? "lg:col-span-5" : ""
        }`}
      >
        <div>
          {/* Category Tag */}
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#38BDF8] font-semibold">
              {project.category}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
            <span className="text-[11px] font-mono text-[#64748B] uppercase">
              {project.platform}
            </span>
          </div>

          {/* Project Title */}
          <h3
            onClick={() => onSelect && onSelect(project)}
            className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#F8FAFC] hover:text-[#38BDF8] cursor-pointer transition-colors mb-3"
          >
            {project.title}
          </h3>

          {/* Tagline / Overview */}
          <p className="text-sm text-[#94A3B8] line-clamp-3 leading-relaxed mb-6">
            {project.tagline || project.overview}
          </p>

          {/* Technology Badges */}
          <div className="flex flex-wrap gap-1.5 mb-6">
            {project.technologies.slice(0, 5).map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-[#05070D] text-[#94A3B8] border border-white/5"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 5 && (
              <span className="px-2 py-1 rounded-lg text-[11px] font-mono text-[#64748B]">
                +{project.technologies.length - 5}
              </span>
            )}
          </div>
        </div>

        {/* Action Controls */}
        <div className="pt-4 border-t border-white/5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              href={`/projects/${project.slug}`}
              className="text-xs font-semibold text-[#38BDF8] hover:text-white flex items-center gap-1.5 transition"
            >
              <span>Case Study Page</span>
              <FiArrowUpRight size={14} />
            </Link>

            <button
              onClick={() => onSelect && onSelect(project)}
              className="text-xs font-mono text-[#94A3B8] hover:text-[#F8FAFC] flex items-center gap-1 transition"
            >
              <FiLayers size={13} />
              <span>Modal</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            {project.githubLink && (
              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl raaz-pill text-[#94A3B8] hover:text-[#F8FAFC] hover:border-[#2563EB] transition"
                aria-label={`GitHub repository for ${project.title}`}
              >
                <FiGithub size={16} />
              </a>
            )}
            {project.liveLink && (
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl raaz-pill text-[#38BDF8] hover:text-white hover:border-[#38BDF8] transition"
                aria-label={`Live demo for ${project.title}`}
              >
                <FiExternalLink size={16} />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
