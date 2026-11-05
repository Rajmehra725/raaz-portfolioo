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
        url: "/profile.webp",
        width: 800,
        height: 800,
        alt: "Raj Mehra (Raaz Mehra)",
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
        alternateName: ["Raaz Mehra", "Raj Mehra (Raaz Mehra)"],
        jobTitle: "Full Stack Developer & App Developer",
        description:
          "Raj Mehra (professionally known as Raaz Mehra) is a Full Stack Developer and App Developer based in Seoni, Madhya Pradesh, India. Specializing in high-performance web applications, React Native mobile apps, Next.js architecture, and immersive digital experiences.",
        url: "https://theraazprofile.vercel.app",
        image: "https://theraazprofile.vercel.app/profile.webp",
        sameAs: [
          PERSONAL_INFO.githubUrl,
          PERSONAL_INFO.linkedinUrl,
          PERSONAL_INFO.instagramUrl,
        ],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Seoni",
          addressRegion: "Madhya Pradesh",
          postalCode: "480661",
          addressCountry: "IN",
        },
        knowsAbout: [
          "React Native Mobile Apps",
          "Next.js App Router Architecture",
          "Full Stack Web Development",
          "Three.js & WebGL Interactive Graphics",
          "TypeScript & Node.js",
          "REST APIs & Database Design",
        ],
      },
    ],
  };

  const safeProfileSchema = JSON.stringify(profileSchema).replace(
    /</g,
    "\\u003c"
  );

  return (
    <main className="min-h-screen bg-[#05070D] text-[#F5F7FF] pt-28 sm:pt-36 pb-24 selection:bg-[#1677FF] selection:text-white">
      {/* ProfilePage Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeProfileSchema }}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Navigation Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs font-mono text-[#929BB0] mb-8"
        >
          <Link href="/" className="hover:text-[#39A9FF] transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-[#39A9FF]">Author Profile</span>
          <span>/</span>
          <span className="text-[#F5F7FF]">Raj Mehra</span>
        </nav>

        {/* Author Bio Header Card */}
        <div className="raaz-card rounded-3xl p-6 sm:p-10 border border-[#1677FF]/30 bg-gradient-to-br from-[#090F1D] to-[#05070D] shadow-[0_20px_60px_rgba(0,0,0,0.8)] mb-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Centerpiece Author Photograph */}
            <div className="md:col-span-4 flex justify-center">
              <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-3xl overflow-hidden border-2 border-[#1677FF]/40 shadow-[0_0_40px_rgba(22,119,255,0.3)]">
                <Image
                  src={PERSONAL_INFO.profileImage}
                  alt="Raj Mehra (Raaz Mehra) — Verified Author & Developer"
                  fill
                  priority
                  sizes="(max-width: 768px) 192px, 224px"
                  className="object-cover object-center filter contrast-[1.04]"
                />
              </div>
            </div>

            {/* Author Profile Information */}
            <div className="md:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1677FF]/20 border border-[#1677FF]/40 text-[#39A9FF] text-[11px] font-mono uppercase tracking-wider">
                <FiCheckCircle size={13} />
                <span>Verified Author & Technical Contributor</span>
              </div>

              <div>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-[#F5F7FF] tracking-tight">
                  Raj Mehra <span className="text-[#39A9FF]">(Raaz Mehra)</span>
                </h1>
                <p className="text-base sm:text-lg font-mono text-[#929BB0] mt-1">
                  Full Stack Developer & App Developer
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[#929BB0]">
                <div className="flex items-center gap-1.5">
                  <FiMapPin className="text-[#39A9FF]" />
                  <span>Seoni, Madhya Pradesh, India (480661)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <FiGlobe className="text-[#39A9FF]" />
                  <span>theraazprofile.vercel.app</span>
                </div>
              </div>

              <p className="text-sm sm:text-base text-[#D4DAE8] leading-relaxed pt-2">
                Raj Mehra (professionally known as Raaz Mehra) is a software
                engineer and digital product developer from Seoni, MP. He is the
                architect and technical author behind multiple deployed
                applications including the DeepEdu school management ecosystem,
                the Star News Networks media platform, and Jan Connect.
              </p>

              {/* Verified External Profiles (sameAs links) */}
              <div className="flex flex-wrap items-center gap-3 pt-3">
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#05070D] border border-white/10 hover:border-[#39A9FF] text-xs font-mono text-[#F5F7FF] hover:text-[#39A9FF] transition-all"
                >
                  <FaGithub size={14} />
                  <span>GitHub</span>
                  <FiExternalLink size={11} className="text-[#929BB0]" />
                </a>

                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#05070D] border border-white/10 hover:border-[#39A9FF] text-xs font-mono text-[#F5F7FF] hover:text-[#39A9FF] transition-all"
                >
                  <FaLinkedin size={14} className="text-[#39A9FF]" />
                  <span>LinkedIn</span>
                  <FiExternalLink size={11} className="text-[#929BB0]" />
                </a>

                <a
                  href={PERSONAL_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#05070D] border border-white/10 hover:border-[#39A9FF] text-xs font-mono text-[#F5F7FF] hover:text-[#39A9FF] transition-all"
                >
                  <FaInstagram size={14} className="text-pink-400" />
                  <span>Instagram</span>
                  <FiExternalLink size={11} className="text-[#929BB0]" />
                </a>

                <a
                  href={PERSONAL_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#1677FF] hover:bg-[#39A9FF] text-white text-xs font-mono font-bold transition-all shadow-[0_0_20px_rgba(22,119,255,0.35)]"
                >
                  <FaWhatsapp size={14} />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Entity Disambiguation Notice (Critical for Knowledge Graph Integrity) */}
        <div className="p-6 rounded-2xl bg-[#090F1D]/50 border border-white/5 mb-14 text-xs font-mono text-[#929BB0] space-y-2">
          <div className="flex items-center gap-2 text-[#39A9FF] font-bold uppercase tracking-wider">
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
            <h2 className="text-2xl font-bold text-[#F5F7FF] flex items-center gap-3">
              <FiLayers className="text-[#39A9FF]" />
              <span>Technical Articles & Architecture Breakdowns</span>
            </h2>
            <Link
              href="/insights"
              className="text-xs font-mono text-[#39A9FF] hover:underline inline-flex items-center gap-1"
            >
              <span>View All</span>
              <FiArrowUpRight />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link
              href="/insights#deepedu"
              className="raaz-card p-6 rounded-2xl border border-white/5 hover:border-[#1677FF]/40 transition-all group block space-y-3"
            >
              <div className="flex items-center justify-between text-[11px] font-mono text-[#929BB0]">
                <span className="text-[#39A9FF]">Case Study // Full Stack</span>
                <span className="flex items-center gap-1">
                  <FiCalendar /> Jan 2026
                </span>
              </div>
              <h3 className="text-lg font-bold text-[#F5F7FF] group-hover:text-[#39A9FF] transition-colors">
                DeepEdu: Enterprise School SaaS & Multi-Role Mobile Platform
              </h3>
              <p className="text-xs text-[#929BB0] line-clamp-2">
                Architectural breakdown of how role-based security, parent
                notifications, and fee automation were engineered into a
                production school management ecosystem.
              </p>
            </Link>

            <Link
              href="/insights#starnews"
              className="raaz-card p-6 rounded-2xl border border-white/5 hover:border-[#1677FF]/40 transition-all group block space-y-3"
            >
              <div className="flex items-center justify-between text-[11px] font-mono text-[#929BB0]">
                <span className="text-[#39A9FF]">Engineering // Media</span>
                <span className="flex items-center gap-1">
                  <FiCalendar /> Dec 2025
                </span>
              </div>
              <h3 className="text-lg font-bold text-[#F5F7FF] group-hover:text-[#39A9FF] transition-colors">
                Star News Networks: High-Concurrency News Ecosystem
              </h3>
              <p className="text-xs text-[#929BB0] line-clamp-2">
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
            <h2 className="text-2xl font-bold text-[#F5F7FF]">
              Authored Software Systems & Apps
            </h2>
            <Link
              href="/projects"
              className="text-xs font-mono text-[#39A9FF] hover:underline inline-flex items-center gap-1"
            >
              <span>Explore Projects</span>
              <FiArrowUpRight />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {VERIFIED_PROJECTS.map((proj) => (
              <div
                key={proj.id}
                className="p-5 rounded-2xl bg-[#090F1D] border border-white/5 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-[#39A9FF] uppercase">
                    {proj.platform}
                  </span>
                  <span className="text-[10px] font-mono text-emerald-400">
                    ● {proj.status}
                  </span>
                </div>
                <h4 className="text-sm font-bold text-[#F5F7FF]">{proj.title}</h4>
                <p className="text-xs text-[#929BB0] line-clamp-2">
                  {proj.tagline}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Back Button */}
        <div className="mt-16 pt-8 border-t border-white/5 flex items-center justify-between">
          <Link
            href="/"
            className="text-xs font-mono text-[#39A9FF] hover:underline"
          >
            ← Return to Home
          </Link>
          <Link
            href="/software-engineer-seoni"
            className="text-xs font-mono text-[#929BB0] hover:text-[#39A9FF] transition-colors"
          >
            Software Development in Seoni, MP →
          </Link>
        </div>
      </div>
    </main>
  );
}
