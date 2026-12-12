// app/author/raj-mehra/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PERSONAL_INFO, VERIFIED_PROJECTS } from "@/data/portfolioData";
import {
  FiMapPin,
  FiArrowUpRight,
  FiExternalLink,
  FiCalendar,
  FiLayers,
  FiCheckCircle,
  FiTerminal,
  FiGlobe,
} from "react-icons/fi";
import { FaGithub, FaLinkedin, FaInstagram, FaWhatsapp } from "react-icons/fa";

export const metadata: Metadata = {
  title: "Author Profile: Raj Mehra (Raaz Mehra) | Full Stack & App Developer",
  description:
    "Official author profile and verified credentials of Raj Mehra (Raaz Mehra) — Full Stack Developer & App Developer based in Seoni, Madhya Pradesh, India. Creator of DeepEdu, Star News Networks, Jan Connect, and BABY AI.",
  keywords: [
    "Raj Mehra",
    "Raaz Mehra",
    "Raj Mehra Developer",
    "Raj Mehra Seoni",
    "Raj Mehra Full Stack Developer",
    "Raaz Mehra Software Engineer",
    "Author Raj Mehra",
  ],
  alternates: {
    canonical: "https://theraazprofile.vercel.app/author/raj-mehra",
  },
  openGraph: {
    title: "Author Profile: Raj Mehra (Raaz Mehra) — Full Stack Developer",
    description:
      "Verified author profile, technology specializations, and portfolio of Raj Mehra (Raaz Mehra), software and mobile app developer based in Seoni, MP.",
    url: "https://theraazprofile.vercel.app/author/raj-mehra",
    type: "profile",
    images: [
      {
        url: "/images/raj-mehra-profile-square.webp",
        width: 800,
        height: 800,
        alt: "Raj Mehra (Raaz Mehra) — Author Portrait",
      },
    ],
  },
};

export default function AuthorProfilePage() {
  const profileSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": "https://theraazprofile.vercel.app/author/raj-mehra#webpage",
        url: "https://theraazprofile.vercel.app/author/raj-mehra",
        name: "Raj Mehra (Raaz Mehra) — Author Profile & Technical Credentials",
        isPartOf: {
          "@type": "WebSite",
          "@id": "https://theraazprofile.vercel.app/#website",
          name: "Raj Mehra Portfolio",
          url: "https://theraazprofile.vercel.app",
        },
        mainEntity: {
          "@id": "https://theraazprofile.vercel.app/#person",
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
              name: "Authors",
              item: "https://theraazprofile.vercel.app/author",
            },
            {
              "@type": "ListItem",
              position: 3,
              name: "Raj Mehra",
              item: "https://theraazprofile.vercel.app/author/raj-mehra",
            },
          ],
        },
      },
      {
        "@type": "Person",
        "@id": "https://theraazprofile.vercel.app/#person",
        name: "Raj Mehra",
        alternateName: "Raaz Mehra",
        jobTitle: "Full Stack Developer & App Developer",
        description:
          "Raj Mehra, professionally known as Raaz Mehra, is an independent Full Stack Developer and App Developer based in Seoni, Madhya Pradesh, India. He focuses on building modern web applications, full-stack software solutions and mobile applications, with an academic specialization in Artificial Intelligence and Machine Learning.",
        url: "https://theraazprofile.vercel.app",
        image: "https://theraazprofile.vercel.app/images/raj-mehra-profile-square.webp",
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "AKS University",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Satna",
            addressRegion: "Madhya Pradesh",
            addressCountry: "IN",
          },
        },
        sameAs: [
          PERSONAL_INFO.instagramUrl,
          PERSONAL_INFO.githubUrl,
          PERSONAL_INFO.linkedinUrl,
        ],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Seoni",
          addressRegion: "Madhya Pradesh",
          postalCode: "480661",
          addressCountry: "IN",
        },
        knowsAbout: [
          "Full Stack Development",
          "Mobile Application Development",
          "React Native Mobile Apps",
          "Next.js App Router Architecture",
          "TypeScript & Node.js",
          "Artificial Intelligence",
          "Machine Learning",
        ],
      },
    ],
  };

  const safeProfileSchema = JSON.stringify(profileSchema).replace(
    /</g,
    "\\u003c"
  );

  return (
    <main className="min-h-screen bg-[#05070D] text-[#F8FAFC] pt-28 sm:pt-36 pb-24 selection:bg-[#2563EB] selection:text-white">
      {/* ProfilePage Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeProfileSchema }}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Navigation Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs font-mono text-[#94A3B8] mb-8"
        >
          <Link href="/" className="hover:text-[#38BDF8] transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-[#38BDF8]">Author Profile</span>
          <span>/</span>
          <span className="text-[#F8FAFC]">Raj Mehra</span>
        </nav>

        {/* Author Bio Header Card */}
        <div className="raaz-card rounded-3xl p-6 sm:p-10 border border-[#2563EB]/30 bg-gradient-to-br from-[#0A1020] to-[#05070D] shadow-[0_20px_60px_rgba(0,0,0,0.8)] mb-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Centerpiece Author Photograph */}
            <div className="md:col-span-4 flex justify-center">
              <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-3xl overflow-hidden border-2 border-[#2563EB]/40 shadow-[0_0_40px_rgba(37,99,235,0.3)]">
                <Image
                  src={PERSONAL_INFO.profileSquareImage}
                  alt="Raj Mehra (Raaz Mehra) — Verified Author & Developer"
                  fill
                  priority
                  sizes="(max-width: 768px) 192px, 224px"
                  className="object-cover object-top filter contrast-[1.04]"
                />
              </div>
            </div>

            {/* Author Profile Information */}
            <div className="md:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2563EB]/20 border border-[#2563EB]/40 text-[#38BDF8] text-[11px] font-mono uppercase tracking-wider">
                <FiCheckCircle size={13} />
                <span>Verified Author & Technical Contributor</span>
              </div>

              <div>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-[#F8FAFC] tracking-tight">
                  Raj Mehra <span className="text-[#38BDF8]">(Raaz Mehra)</span>
                </h1>
                <p className="text-base sm:text-lg font-mono text-[#94A3B8] mt-1">
                  Full Stack Developer & App Developer
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[#94A3B8]">
                <div className="flex items-center gap-1.5">
                  <FiMapPin className="text-[#38BDF8]" />
                  <span>Seoni, Madhya Pradesh, India (480661)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <FiGlobe className="text-[#38BDF8]" />
                  <span>theraazprofile.vercel.app</span>
                </div>
              </div>

              <p className="text-sm sm:text-base text-[#E2E8F0] leading-relaxed pt-2">
                Raj Mehra, professionally known as Raaz Mehra, is an independent Full Stack
                Developer and App Developer based in Seoni, Madhya Pradesh, India, currently
                pursuing an M.Tech in Computer Science &amp; Engineering (AI/ML) at AKS University, Satna.
                His projects include DeepEdu, Star News Networks, SmileyX, and Jan Connect.
              </p>

              {/* Verified External Profiles (sameAs links) */}
              <div className="flex flex-wrap items-center gap-3 pt-3">
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#05070D] border border-white/10 hover:border-[#38BDF8] text-xs font-mono text-[#F8FAFC] hover:text-[#38BDF8] transition-all"
                >
                  <FaGithub size={14} />
                  <span>GitHub (@Rajmehra725)</span>
                  <FiExternalLink size={11} className="text-[#94A3B8]" />
                </a>

                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#05070D] border border-white/10 hover:border-[#38BDF8] text-xs font-mono text-[#F8FAFC] hover:text-[#38BDF8] transition-all"
                >
                  <FaLinkedin size={14} className="text-[#38BDF8]" />
                  <span>LinkedIn (Raj Mehra)</span>
                  <FiExternalLink size={11} className="text-[#94A3B8]" />
                </a>

                <a
                  href={PERSONAL_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#05070D] border border-white/10 hover:border-[#38BDF8] text-xs font-mono text-[#F8FAFC] hover:text-[#38BDF8] transition-all"
                >
                  <FaInstagram size={14} className="text-pink-400" />
                  <span>Instagram (@itzzzme_raazzz)</span>
                  <FiExternalLink size={11} className="text-[#94A3B8]" />
                </a>

                <a
                  href={PERSONAL_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#2563EB] hover:bg-[#38BDF8] text-white text-xs font-mono font-bold transition-all shadow-[0_0_20px_rgba(37,99,235,0.35)]"
                >
                  <FaWhatsapp size={14} />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Entity Disambiguation Notice */}
        <div className="p-6 rounded-2xl bg-[#0A1020]/50 border border-white/5 mb-14 text-xs font-mono text-[#94A3B8] space-y-2">
          <div className="flex items-center gap-2 text-[#38BDF8] font-bold uppercase tracking-wider">
            <FiTerminal size={14} />
            <span>Search Entity Disambiguation Note</span>
          </div>
          <p>
            This page represents Raj Mehra (Raaz Mehra), contemporary Full Stack
            Developer, Mobile App Developer, and Software Engineer residing in
            Seoni, Madhya Pradesh, India. This professional identity is separate
            from other individuals bearing the name Raj Mehra in Indian film,
            cinema, or unrelated industries.
          </p>
        </div>

        {/* Verified Technical Publications & Insights */}
        <div className="space-y-8 mb-16">
          <div className="border-b border-white/5 pb-4 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-[#F8FAFC] flex items-center gap-3">
              <FiLayers className="text-[#38BDF8]" />
              <span>Technical Articles & Architecture Breakdowns</span>
            </h2>
            <Link
              href="/blog"
              className="text-xs font-mono text-[#38BDF8] hover:underline inline-flex items-center gap-1"
            >
              <span>View All</span>
              <FiArrowUpRight />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link
              href="/blog/architecting-multi-role-saas-deepedu"
              className="raaz-card p-6 rounded-2xl border border-white/5 hover:border-[#2563EB]/40 transition-all group block space-y-3"
            >
              <div className="flex items-center justify-between text-[11px] font-mono text-[#94A3B8]">
                <span className="text-[#38BDF8]">Case Study // Full Stack</span>
                <span className="flex items-center gap-1">
                  <FiCalendar /> Jan 2026
                </span>
              </div>
              <h3 className="text-lg font-bold text-[#F8FAFC] group-hover:text-[#38BDF8] transition-colors">
                DeepEdu: Enterprise School SaaS & Multi-Role Mobile Platform
              </h3>
              <p className="text-xs text-[#94A3B8] line-clamp-2">
                Architectural breakdown of how role-based security, parent
                notifications, and fee automation were engineered into a
                production school management ecosystem.
              </p>
            </Link>

            <Link
              href="/blog/high-throughput-digital-news-star-news"
              className="raaz-card p-6 rounded-2xl border border-white/5 hover:border-[#2563EB]/40 transition-all group block space-y-3"
            >
              <div className="flex items-center justify-between text-[11px] font-mono text-[#94A3B8]">
                <span className="text-[#38BDF8]">Engineering // Media</span>
                <span className="flex items-center gap-1">
                  <FiCalendar /> Dec 2025
                </span>
              </div>
              <h3 className="text-lg font-bold text-[#F8FAFC] group-hover:text-[#38BDF8] transition-colors">
                Star News Networks: High-Concurrency News Ecosystem
              </h3>
              <p className="text-xs text-[#94A3B8] line-clamp-2">
                Techniques used to build sub-second editorial publishing, hybrid
                caching, and low-latency mobile news consumption on Android and
                web.
              </p>
            </Link>
          </div>
        </div>

        {/* Verified Portfolio Projects Authored */}
        <div className="space-y-6">
          <div className="border-b border-white/5 pb-4 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-[#F8FAFC]">
              Authored Software Systems & Apps
            </h2>
            <Link
              href="/projects"
              className="text-xs font-mono text-[#38BDF8] hover:underline inline-flex items-center gap-1"
            >
              <span>Explore Projects</span>
              <FiArrowUpRight />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {VERIFIED_PROJECTS.map((proj) => (
              <Link
                key={proj.id}
                href={`/projects/${proj.slug}`}
                className="p-5 rounded-2xl bg-[#0A1020] border border-white/5 space-y-2 hover:border-[#38BDF8]/40 transition block"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-[#38BDF8] uppercase">
                    {proj.platform}
                  </span>
                  <span className="text-[10px] font-mono text-emerald-400">
                    ● {proj.status}
                  </span>
                </div>
                <h4 className="text-sm font-bold text-[#F8FAFC]">{proj.title}</h4>
                <p className="text-xs text-[#94A3B8] line-clamp-2">
                  {proj.tagline}
                </p>
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom Back Button */}
        <div className="mt-16 pt-8 border-t border-white/5 flex items-center justify-between">
          <Link
            href="/"
            className="text-xs font-mono text-[#38BDF8] hover:underline"
          >
            ← Return to Home
          </Link>
          <Link
            href="/software-development-seoni"
            className="text-xs font-mono text-[#94A3B8] hover:text-[#38BDF8] transition-colors"
          >
            Software Development in Seoni, MP →
          </Link>
        </div>
      </div>
    </main>
  );
}
