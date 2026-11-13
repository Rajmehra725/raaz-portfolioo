// app/about-raj-mehra/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  PERSONAL_INFO,
  TIMELINE_EXPERIENCE,
  EDUCATION_DATA,
  SKILLS_DATA,
} from "@/data/portfolioData";
import {
  FiDownload,
  FiCompass,
  FiTarget,
  FiBookOpen,
  FiCheck,
  FiMapPin,
  FiLayers,
  FiCode,
  FiArrowUpRight,
} from "react-icons/fi";
import { FaWhatsapp, FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

export const metadata: Metadata = {
  title: "About Raj Mehra (Raaz Mehra) | Full Stack & App Developer",
  description:
    "Detailed professional profile and background of Raj Mehra (Raaz Mehra), Full Stack Developer and App Developer based in Seoni, Madhya Pradesh, India. Specializing in Next.js, React Native, Node.js, and modern digital experiences.",
  alternates: {
    canonical: "https://theraazprofile.vercel.app/about-raj-mehra",
  },
  openGraph: {
    title: "About Raj Mehra (Raaz Mehra) — Full Stack & App Developer",
    description:
      "Engineering philosophy, Computer Science background, career timeline, and verified technical capabilities of Raj Mehra based in Seoni, MP, India.",
    url: "https://theraazprofile.vercel.app/about-raj-mehra",
    type: "profile",
    images: [
      {
        url: "/profile.webp",
        width: 800,
        height: 800,
        alt: "Raj Mehra (Raaz Mehra)",
      },
    ],
  },
};

export default function AboutRajMehraPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: {
      "@type": "Person",
      name: "Raj Mehra",
      alternateName: ["Raaz Mehra", "Raj Mehra (Raaz Mehra)"],
      jobTitle: "Full Stack Developer & App Developer",
      description:
        "Full Stack Developer and App Developer based in Seoni, Madhya Pradesh, India.",
      url: "https://theraazprofile.vercel.app",
      image: "https://theraazprofile.vercel.app/profile.webp",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Seoni",
        addressRegion: "Madhya Pradesh",
        postalCode: "480661",
        addressCountry: "IN",
      },
      sameAs: [
        PERSONAL_INFO.githubUrl,
        PERSONAL_INFO.linkedinUrl,
        PERSONAL_INFO.instagramUrl,
      ],
    },
    breadcrumb: {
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
          name: "About Raj Mehra",
          item: "https://theraazprofile.vercel.app/about-raj-mehra",
        },
      ],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="min-h-screen bg-[#05070D] text-[#F8FAFC] pt-28 sm:pt-36 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 text-xs font-mono text-[#94A3B8]">
              <li>
                <Link href="/" className="hover:text-[#38BDF8] transition">
                  Home
                </Link>
              </li>
              <li>/</li>
              <li className="text-[#38BDF8]" aria-current="page">
                About Raj Mehra (Raaz Mehra)
              </li>
            </ol>
          </nav>

          {/* Section Eyebrow */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-16 pb-6 border-b border-white/5">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono tracking-[0.25em] text-[#38BDF8] uppercase font-bold">
                PROFILE // IDENTITY & PEDIGREE
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
              <span className="text-xs font-mono text-[#64748B] uppercase">
                FULL STACK & APP DEVELOPER
              </span>
            </div>

            <span className="text-xs font-mono text-[#94A3B8] hidden sm:block">
              SEONI, MADHYA PRADESH • IST (UTC+5:30)
            </span>
          </div>

          {/* Main Profile Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-24">
            {/* Left Column: Centerpiece Portrait & Quick Facts */}
            <div className="lg:col-span-5 space-y-6">
              <div className="relative rounded-3xl p-3 bg-gradient-to-b from-[#2563EB]/25 via-[#0A1020] to-[#05070D] border border-[#2563EB]/30 shadow-[0_20px_60px_rgba(37,99,235,0.2)] overflow-hidden group">
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#05070D]">
                  <Image
                    src={PERSONAL_INFO.profileImage}
                    alt="Raj Mehra (Raaz Mehra) — Verified Portrait"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 450px"
                    className="object-cover filter contrast-[1.04] brightness-[0.98] transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#05070D] via-transparent to-black/20 pointer-events-none" />
                </div>

                {/* Identity Card */}
                <div className="p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h1 className="text-2xl font-black text-[#F8FAFC] tracking-tight">
                        {PERSONAL_INFO.name}
                      </h1>
                      <p className="text-xs font-mono text-[#38BDF8] uppercase tracking-wider">
                        {PERSONAL_INFO.title}
                      </p>
                    </div>
                    <span className="text-xs font-mono px-3 py-1 rounded-md raaz-pill text-[#94A3B8]">
                      SEONI, MP
                    </span>
                  </div>

                  <div className="pt-2 border-t border-white/5 space-y-2 text-xs font-mono text-[#94A3B8]">
                    <div className="flex items-center gap-2">
                      <FiMapPin className="text-[#38BDF8]" />
                      <span>Seoni, Madhya Pradesh (480661), India</span>
                    </div>
                    <div className="flex items-center gap-2 text-emerald-400">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span>{PERSONAL_INFO.statusBadge}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-3 border-t border-white/5 grid grid-cols-2 gap-2.5">
                    <a
                      href={PERSONAL_INFO.resumeUrl}
                      target="_blank"
                      download
                      className="py-3 px-4 rounded-xl raaz-pill text-xs font-semibold flex items-center justify-center gap-2 hover:text-[#38BDF8] hover:border-[#2563EB] transition"
                    >
                      <FiDownload size={14} />
                      <span>Download CV</span>
                    </a>

                    <a
                      href={PERSONAL_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition"
                    >
                      <FaWhatsapp size={15} />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Verified Profiles */}
              <div className="p-6 rounded-2xl raaz-card flex items-center justify-between">
                <span className="text-xs font-mono uppercase tracking-wider text-[#94A3B8]">
                  Verified Profiles
                </span>
                <div className="flex items-center gap-3">
                  <a
                    href={PERSONAL_INFO.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl raaz-pill text-[#94A3B8] hover:text-[#F8FAFC] hover:border-[#38BDF8] transition"
                    aria-label="GitHub Profile"
                  >
                    <FaGithub size={18} />
                  </a>
                  <a
                    href={PERSONAL_INFO.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl raaz-pill text-[#94A3B8] hover:text-[#38BDF8] hover:border-[#38BDF8] transition"
                    aria-label="LinkedIn Profile"
                  >
                    <FaLinkedin size={18} />
                  </a>
                  <a
                    href={PERSONAL_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl raaz-pill text-[#94A3B8] hover:text-[#38BDF8] hover:border-[#38BDF8] transition"
                    aria-label="Instagram Profile"
                  >
                    <FaInstagram size={18} />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: In-Depth Narrative */}
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-4">
                <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#38BDF8]">
                  PROFESSIONAL INTRODUCTION
                </span>
                <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#F8FAFC] font-editorial leading-tight">
                  Hi, I&apos;m Raj Mehra — <br />
                  <span className="text-gradient-electric">Also Known as Raaz Mehra.</span>
                </h2>
                <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed">
                  {PERSONAL_INFO.bio}
                </p>
              </div>

              {/* Extended Philosophy & Journey */}
              <div className="p-8 rounded-3xl raaz-card space-y-4 border border-white/5">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#38BDF8]">
                  <FiCompass size={16} />
                  <span>The Engineering Journey</span>
                </div>
                {PERSONAL_INFO.aboutExtended.map((para, i) => (
                  <p key={i} className="text-sm sm:text-base text-[#E2E8F0] leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>

              {/* Technical Interests */}
              <div className="space-y-3">
                <span className="text-xs font-mono uppercase tracking-widest text-[#38BDF8] block">
                  Technical Focus & Specialization Areas
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {PERSONAL_INFO.interests.map((interest, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-xl bg-[#0A1020] border border-white/5 text-xs text-[#F8FAFC] flex items-center gap-2.5 hover:border-[#2563EB]/40 transition"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
                      <span>{interest}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Career Goals */}
              <div className="p-7 rounded-3xl border border-[#2563EB]/25 bg-[#2563EB]/5 space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#38BDF8]">
                  <FiTarget size={16} />
                  <span>Direction & Professional Goals</span>
                </div>
                <p className="text-sm text-[#E2E8F0] leading-relaxed">
                  {PERSONAL_INFO.goals}
                </p>
              </div>
            </div>
          </div>

          {/* Chronological Timeline */}
          <div className="mb-24 pt-16 border-t border-white/5">
            <div className="max-w-3xl mb-12">
              <span className="text-xs font-mono uppercase tracking-widest text-[#38BDF8] block mb-2">
                CHRONOLOGY & TRAJECTORY
              </span>
              <h3 className="text-3xl sm:text-4xl font-extrabold text-[#F8FAFC] tracking-tight mb-3">
                Verified Career Progression & Milestones
              </h3>
              <p className="text-sm text-[#94A3B8]">
                A factual chronicle of practical systems building, cross-platform mobile engineering, and Computer Science foundations.
              </p>
            </div>

            <div className="relative pl-6 sm:pl-10 border-l border-[#2563EB]/30 space-y-12">
              {TIMELINE_EXPERIENCE.map((item, idx) => (
                <div key={idx} className="relative">
                  <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-[#05070D] border-2 border-[#38BDF8] shadow-[0_0_12px_#2563EB]" />

                  <div className="rounded-3xl p-7 sm:p-9 raaz-card">
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                      <span className="text-xs font-mono text-[#38BDF8] raaz-pill px-3 py-1 rounded-full border border-[#2563EB]/30">
                        {item.period}
                      </span>
                      {item.organization && (
                        <span className="text-xs font-mono text-[#94A3B8]">
                          {item.organization}
                        </span>
                      )}
                    </div>

                    <h4 className="text-2xl font-bold text-[#F8FAFC] mb-1">
                      {item.title}
                    </h4>
                    <p className="text-xs font-mono text-[#38BDF8] mb-4">
                      {item.role}
                    </p>
                    <p className="text-sm text-[#94A3B8] leading-relaxed mb-4">
                      {item.description}
                    </p>

                    <div className="space-y-2 pt-3 border-t border-white/5">
                      {item.highlights.map((highlight, hIdx) => (
                        <div key={hIdx} className="flex items-start gap-2 text-xs text-[#E2E8F0]">
                          <FiCheck className="text-[#38BDF8] mt-0.5 shrink-0" size={13} />
                          <span>{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Academic Pedigree */}
          <div className="pt-12 border-t border-white/5">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#38BDF8] mb-6">
              <FiBookOpen size={16} />
              <span>Academic Qualifications</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {EDUCATION_DATA.map((edu, idx) => (
                <div key={idx} className="p-8 rounded-3xl raaz-card border border-[#2563EB]/25">
                  <span className="px-3 py-1 rounded-full text-xs font-mono text-[#38BDF8] bg-[#2563EB]/10 border border-[#2563EB]/20 inline-block mb-3">
                    {edu.period}
                  </span>
                  <h4 className="text-xl font-bold text-[#F8FAFC] mb-2">
                    {edu.degree}
                  </h4>
                  <p className="text-xs font-mono text-[#94A3B8] mb-4">
                    {edu.institution}
                  </p>
                  <p className="text-xs text-[#94A3B8] leading-relaxed pt-3 border-t border-white/5">
                    <strong className="text-[#F8FAFC]">Curriculum Focus:</strong> {edu.focus}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Navigation */}
          <div className="mt-16 pt-8 border-t border-white/5 flex flex-wrap items-center justify-between gap-4">
            <Link href="/" className="text-xs font-mono text-[#38BDF8] hover:underline">
              ← Return to Home
            </Link>
            <div className="flex items-center gap-4">
              <Link
                href="/services"
                className="text-xs font-mono text-[#94A3B8] hover:text-[#38BDF8] transition"
              >
                Services →
              </Link>
              <Link
                href="/projects"
                className="text-xs font-mono text-[#94A3B8] hover:text-[#38BDF8] transition"
              >
                Verified Projects →
              </Link>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
