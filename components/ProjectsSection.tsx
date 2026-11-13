// components/ProjectsSection.tsx
"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { VERIFIED_PROJECTS, ProjectItem } from "@/data/portfolioData";
import ProjectCard from "@/components/ProjectCard";
import ProjectModal from "@/components/ProjectModal";
import { FiSearch, FiArrowUpRight } from "react-icons/fi";

const CATEGORIES = [
  "All",
  "Mobile Apps",
  "SaaS & Web",
  "AI & 3D",
  "Full Stack",
];

export default function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeModalProject, setActiveModalProject] = useState<ProjectItem | null>(null);

  // Filter projects based on category and search query
  const filteredProjects = useMemo(() => {
    return VERIFIED_PROJECTS.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" ||
        project.category === selectedCategory ||
        (selectedCategory === "SaaS & Web" && project.category === "Next.js");

      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !query ||
        project.title.toLowerCase().includes(query) ||
        project.tagline.toLowerCase().includes(query) ||
        project.overview.toLowerCase().includes(query) ||
        project.technologies.some((tech) => tech.toLowerCase().includes(query));

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section id="projects" className="py-24 sm:py-32 relative bg-[#05070D] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Editorial Eyebrow */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-16 pb-6 border-b border-white/5">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono tracking-[0.25em] text-[#38BDF8] uppercase font-bold">
              04 // FEATURED PROJECTS
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
            <span className="text-xs font-mono text-[#64748B] uppercase">
              PRODUCTION CASE STUDIES
            </span>
          </div>

          <span className="text-xs font-mono text-[#94A3B8] hidden sm:block">
            {VERIFIED_PROJECTS.length} VERIFIED ARCHITECTURES & DEPLOYMENTS
          </span>
        </div>

        {/* Headline & Intro */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#F8FAFC] font-editorial mb-4">
              Featured Software & <br className="hidden sm:block" />
              <span className="text-gradient-electric">Digital Experiences.</span>
            </h2>
            <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed">
              Explore production-grade software: from multi-role school SaaS systems and high-throughput digital news engines to interactive 3D WebGL companions and native mobile apps.
            </p>
          </div>

          {/* Live Search Input */}
          <div className="relative w-full lg:w-80">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-[#64748B]" size={16} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tech, title, scope..."
              className="w-full pl-11 pr-4 py-3 rounded-2xl raaz-pill text-xs text-[#F8FAFC] placeholder-[#64748B] focus:outline-none focus:border-[#38BDF8] transition"
            />
          </div>
        </div>

        {/* Filter Category Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-12">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 sm:px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                selectedCategory === cat
                  ? "bg-[#2563EB] text-[#F8FAFC] shadow-[0_10px_25px_rgba(37,99,235,0.35)] scale-102"
                  : "raaz-pill text-[#94A3B8] hover:text-[#F8FAFC] hover:border-white/20"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Cinematic Projects Showcase */}
        {filteredProjects.length > 0 ? (
          <div className="space-y-8">
            {/* 1. Flagship Cinematic Showcase (First item) */}
            {filteredProjects[0] && (
              <ProjectCard
                key={filteredProjects[0].id}
                project={filteredProjects[0]}
                index={0}
                onSelect={(p) => setActiveModalProject(p)}
                cinematicLayout={true}
              />
            )}

            {/* 2. Remaining Projects in Large 2-Column Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
              {filteredProjects.slice(1).map((project, idx) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={idx + 1}
                  onSelect={(p) => setActiveModalProject(p)}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="py-20 text-center rounded-3xl raaz-card">
            <p className="text-sm font-mono text-[#94A3B8] mb-4">
              No projects matched your criteria &quot;{searchQuery}&quot;.
            </p>
            <button
              onClick={() => {
                setSelectedCategory("All");
                setSearchQuery("");
              }}
              className="px-6 py-2.5 rounded-xl btn-ghost-raaz text-xs font-semibold"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* View All Projects Archive Banner */}
        <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-[#0A1020] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h4 className="text-base sm:text-lg font-bold text-[#F8FAFC]">
              Interested in inspecting individual case studies and code repositories?
            </h4>
            <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
              Browse all {VERIFIED_PROJECTS.length} verified projects with architectural breakdowns.
            </p>
          </div>

          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 px-6 py-3 rounded-xl btn-electric text-xs font-bold shrink-0"
          >
            <span>Explore All Projects</span>
            <FiArrowUpRight size={14} />
          </Link>
        </div>
      </div>

      {/* Case Study Modal */}
      <ProjectModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </section>
  );
}
