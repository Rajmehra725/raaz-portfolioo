// app/projects/[slug]/page.tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { VERIFIED_PROJECTS } from "@/data/portfolioData";
import {
  FiExternalLink,
  FiGithub,
  FiLayers,
  FiCheck,
  FiCode,
  FiArrowLeft,
  FiArrowRight,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return VERIFIED_PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = VERIFIED_PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  const title = `${project.title} — Case Study | Raj Mehra (Raaz Mehra)`;
  const description = `${project.title}: ${project.tagline}. Developed by Raj Mehra (Raaz Mehra) using ${project.technologies.slice(0, 4).join(", ")}.`;

  return {
    title,
    description,
    alternates: {
      canonical: `https://theraazprofile.vercel.app/projects/${project.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `https://theraazprofile.vercel.app/projects/${project.slug}`,
      type: "article",
      images: [
        {
          url: project.image.startsWith("http") ? project.image : `https://theraazprofile.vercel.app${project.image}`,
          width: 1200,
          height: 630,
          alt: project.title,
        },
      ],
    },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const currentIndex = VERIFIED_PROJECTS.findIndex((p) => p.slug === slug);
  const project = VERIFIED_PROJECTS[currentIndex];

  if (!project) {
    notFound();
  }

  const prevProject = currentIndex > 0 ? VERIFIED_PROJECTS[currentIndex - 1] : null;
  const nextProject =
    currentIndex < VERIFIED_PROJECTS.length - 1 ? VERIFIED_PROJECTS[currentIndex + 1] : null;

  const inquiryUrl = `https://wa.me/917509291446?text=${encodeURIComponent(
    `Hello Raj, I am reviewing your case study for "${project.title}" and would like to discuss it.`
  )}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareSourceCode",
        name: project.title,
        description: project.overview,
        programmingLanguage: project.technologies,
        author: {
          "@id": "https://theraazprofile.vercel.app/#person",
        },
        codeRepository: project.githubLink || "https://github.com/Rajmehra725",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://theraazprofile.vercel.app",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Projects",
            item: "https://theraazprofile.vercel.app/projects",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.title,
            item: `https://theraazprofile.vercel.app/projects/${project.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="min-h-screen bg-[#05070D] text-[#F8FAFC] pt-28 sm:pt-36 pb-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 text-xs font-mono text-[#94A3B8]">
              <li>
                <Link href="/" className="hover:text-[#38BDF8] transition">
                  Home
                </Link>
              </li>
              <li>/</li>
              <li>
                <Link href="/projects" className="hover:text-[#38BDF8] transition">
                  Projects
                </Link>
              </li>
              <li>/</li>
              <li className="text-[#38BDF8]" aria-current="page">
                {project.title}
              </li>
            </ol>
          </nav>

          {/* Hero Banner */}
          <div className="rounded-3xl p-6 sm:p-12 raaz-card border border-[#2563EB]/30 bg-gradient-to-br from-[#0A1020] via-[#05070D] to-[#0A1020] mb-12">
            <div className="flex flex-wrap items-center gap-2.5 mb-4">
              <span
                className={`px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider font-bold ${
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

            <h1 className="text-3xl sm:text-5xl font-black text-[#F8FAFC] tracking-tight font-editorial mb-4">
              {project.title}
            </h1>

            <p className="text-base sm:text-xl text-[#94A3B8] leading-relaxed mb-8 max-w-3xl">
              {project.tagline}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-white/5">
              {project.liveLink && (
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-3 rounded-xl btn-electric text-xs font-bold"
                >
                  <FiExternalLink size={15} />
                  <span>Live Experience</span>
                </a>
              )}

              {project.githubLink && (
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-3 rounded-xl btn-ghost-raaz text-xs font-semibold"
                >
                  <FiGithub size={15} />
                  <span>Inspect Source Code</span>
                </a>
              )}

              <a
                href={inquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition"
              >
                <FaWhatsapp size={15} />
                <span>Discuss Project on WhatsApp</span>
              </a>
            </div>
          </div>

            {/* Visual Showcase Media */}
          <div className="relative rounded-3xl overflow-hidden mb-14 aspect-video bg-[#05070D] border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.7)]">
            <Image
              src={project.image}
              alt={project.title}
              fill
              unoptimized={project.image.endsWith(".svg")}
              priority
              sizes="(max-width: 1024px) 100vw, 1000px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A1020]/80 via-transparent to-transparent pointer-events-none" />
            {project.visualDisclaimer && (
              <span className="absolute bottom-3 left-4 z-10 px-3 py-1 rounded-full bg-[#05070D]/85 border border-white/10 text-[11px] font-mono text-[#94A3B8]">
                {project.visualDisclaimer}
              </span>
            )}
          </div>

          {/* Overview, Challenge & Solution */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-14">
            <div className="md:col-span-8 space-y-8">
              {/* Overview */}
              <div className="p-8 rounded-3xl raaz-card space-y-3">
                <h2 className="text-xs font-mono uppercase tracking-widest text-[#38BDF8] font-bold flex items-center gap-2">
                  <FiLayers /> Project Overview
                </h2>
                <p className="text-sm sm:text-base text-[#E2E8F0] leading-relaxed">
                  {project.overview}
                </p>
              </div>

              {/* Challenge & Solution if available */}
              {project.challenge && (
                <div className="p-8 rounded-3xl raaz-card space-y-3">
                  <h3 className="text-xs font-mono uppercase tracking-widest text-[#38BDF8] font-bold">
                    The Engineering Challenge
                  </h3>
                  <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
                    {project.challenge}
                  </p>
                </div>
              )}

              {project.solution && (
                <div className="p-8 rounded-3xl raaz-card space-y-3 border border-[#2563EB]/30 bg-[#2563EB]/5">
                  <h3 className="text-xs font-mono uppercase tracking-widest text-[#38BDF8] font-bold">
                    The Architectural Solution
                  </h3>
                  <p className="text-sm sm:text-base text-[#E2E8F0] leading-relaxed">
                    {project.solution}
                  </p>
                </div>
              )}

              {/* Architecture Breakdown */}
              {project.architecture && project.architecture.length > 0 && (
                <div className="p-8 rounded-3xl raaz-card space-y-4">
                  <h3 className="text-xs font-mono uppercase tracking-widest text-[#38BDF8] font-bold">
                    Architectural Highlights
                  </h3>
                  <ul className="space-y-2.5">
                    {project.architecture.map((arch, aIdx) => (
                      <li key={aIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#94A3B8]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] mt-1.5 shrink-0" />
                        <span>{arch}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Sidebar Details */}
            <div className="md:col-span-4 space-y-6">
              {/* Actual Developer Role */}
              <div className="p-6 rounded-3xl raaz-card space-y-2 border border-[#2563EB]/25">
                <h3 className="text-xs font-mono uppercase tracking-widest text-[#38BDF8] font-bold">
                  Developer Role
                </h3>
                <p className="text-sm font-semibold text-[#F8FAFC]">
                  {project.role || "Full Stack & Application Developer"}
                </p>
                <p className="text-[11px] font-mono text-[#94A3B8]">
                  Author: Raj Mehra (Raaz Mehra)
                </p>
              </div>

              {/* Tech Stack */}
              <div className="p-6 rounded-3xl raaz-card space-y-3">
                <h3 className="text-xs font-mono uppercase tracking-widest text-[#38BDF8] font-bold flex items-center gap-2">
                  <FiCode /> Technologies Used
                </h3>
                <div className="flex flex-wrap gap-1.5">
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

              {/* Core Objectives */}
              {project.objectives && project.objectives.length > 0 && (
                <div className="p-6 rounded-3xl raaz-card space-y-3">
                  <h3 className="text-xs font-mono uppercase tracking-widest text-[#38BDF8] font-bold">
                    Objectives
                  </h3>
                  <ul className="space-y-2">
                    {project.objectives.map((obj, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-[#94A3B8]">
                        <FiCheck className="text-[#38BDF8] mt-0.5 shrink-0" size={13} />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* Key Modules & Features */}
          {project.features && project.features.length > 0 && (
            <div className="p-8 sm:p-10 rounded-3xl raaz-card space-y-4 mb-16">
              <h3 className="text-xs font-mono uppercase tracking-widest text-[#38BDF8] font-bold">
                Key Features & Capabilities
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {project.features.map((feat, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-2xl bg-[#05070D] border border-white/5 flex items-start gap-3 text-xs sm:text-sm text-[#E2E8F0]"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8] mt-2 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Project Prev/Next Navigation */}
          <div className="pt-8 border-t border-white/5 flex flex-wrap items-center justify-between gap-4">
            {prevProject ? (
              <Link
                href={`/projects/${prevProject.slug}`}
                className="flex items-center gap-2 text-xs font-mono text-[#94A3B8] hover:text-[#38BDF8] transition"
              >
                <FiArrowLeft />
                <span>Previous: {prevProject.title}</span>
              </Link>
            ) : (
              <div />
            )}

            {nextProject && (
              <Link
                href={`/projects/${nextProject.slug}`}
                className="flex items-center gap-2 text-xs font-mono text-[#94A3B8] hover:text-[#38BDF8] transition ml-auto"
              >
                <span>Next: {nextProject.title}</span>
                <FiArrowRight />
              </Link>
            )}
          </div>
        </div>
      </main>
    </>
  );
}
