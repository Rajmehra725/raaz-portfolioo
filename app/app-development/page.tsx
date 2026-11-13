// app/app-development/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { PERSONAL_INFO, VERIFIED_PROJECTS } from "@/data/portfolioData";
import {
  FiSmartphone,
  FiCheck,
  FiArrowUpRight,
  FiZap,
  FiLayers,
  FiCpu,
  FiBell,
  FiHardDrive,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

export const metadata: Metadata = {
  title: "Mobile App Development Services | Raj Mehra (Raaz Mehra)",
  description:
    "Cross-platform mobile application development for Android and iOS by Raj Mehra (Raaz Mehra). Specializing in React Native, Expo Router, Reanimated 60 FPS gestures, and offline-first architectures.",
  alternates: {
    canonical: "https://theraazprofile.vercel.app/app-development",
  },
  openGraph: {
    title: "Mobile App Development Services | Raj Mehra (Raaz Mehra)",
    description:
      "Native-grade Android & iOS mobile applications engineered with React Native and Expo Router.",
    url: "https://theraazprofile.vercel.app/app-development",
    type: "website",
    images: [
      {
        url: "/profile.webp",
        width: 800,
        height: 800,
        alt: "Mobile App Development by Raj Mehra",
      },
    ],
  },
};

export default function AppDevelopmentPage() {
  const mobileProjects = VERIFIED_PROJECTS.filter(
    (p) => p.category === "Mobile Apps" || p.platform === "Android" || p.platform === "Mobile Application"
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "Mobile Application Development Services",
        serviceType: "Mobile App Development",
        provider: {
          "@type": "Person",
          name: "Raj Mehra",
          alternateName: "Raaz Mehra",
          url: "https://theraazprofile.vercel.app",
        },
        description:
          "Cross-platform mobile applications for Android and iOS using React Native and Expo Router.",
        areaServed: {
          "@type": "Place",
          name: "Seoni, Madhya Pradesh, India & Remote Worldwide",
        },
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
            name: "Services",
            item: "https://theraazprofile.vercel.app/services",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Mobile App Development",
            item: "https://theraazprofile.vercel.app/app-development",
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
              <li>
                <Link href="/services" className="hover:text-[#38BDF8] transition">
                  Services
                </Link>
              </li>
              <li>/</li>
              <li className="text-[#38BDF8]" aria-current="page">
                Mobile App Development
              </li>
            </ol>
          </nav>

          {/* Service Hero */}
          <div className="rounded-3xl p-8 sm:p-14 raaz-card border border-[#2563EB]/30 bg-gradient-to-br from-[#0A1020] via-[#05070D] to-[#0A1020] mb-20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#2563EB]/10 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-3xl space-y-6 relative z-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono uppercase tracking-widest text-[#38BDF8] raaz-pill border border-[#2563EB]/40">
                <FiSmartphone size={14} />
                <span>SERVICE 02 // CROSS-PLATFORM MOBILE ENGINEERING</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#F8FAFC] font-editorial leading-tight">
                Native & Cross-Platform <br />
                <span className="text-gradient-electric">Mobile App Development.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed">
                I develop high-retention Android and iOS mobile applications using React Native and Expo Router. From multi-role institutional platforms like DeepEdu to news reader apps with offline sync, I deliver fluid 60 FPS mobile experiences that feel truly native.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={`https://wa.me/917509291446?text=${encodeURIComponent(
                    "Hello Raj, I am looking for Mobile App Development services and would like to discuss my project requirements."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-7 py-3.5 rounded-2xl btn-electric text-xs font-bold"
                >
                  <FaWhatsapp size={16} />
                  <span>Inquire for Mobile App Development</span>
                </a>

                <Link
                  href="/contact"
                  className="px-6 py-3.5 rounded-2xl btn-ghost-raaz text-xs font-semibold"
                >
                  Request Technical Proposal
                </Link>
              </div>
            </div>
          </div>

          {/* Mobile Architecture Pillars */}
          <div className="mb-24">
            <div className="max-w-2xl mb-12">
              <span className="text-xs font-mono uppercase tracking-widest text-[#38BDF8] block mb-2">
                MOBILE ENGINEERING STACK
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F8FAFC] tracking-tight">
                Built for High Retention and Fluid Ergonomics
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  title: "Expo Router & File-based Nav",
                  desc: "Predictable, typed navigation with native stack and tab navigators that feel seamless on iOS and Android.",
                  icon: <FiLayers size={22} />,
                },
                {
                  title: "60 FPS Reanimated Gestures",
                  desc: "Fluid physics-driven swipe gestures, card transitions, and bottom sheet interactions running directly on the native thread.",
                  icon: <FiZap size={22} />,
                },
                {
                  title: "Offline Storage & Async Sync",
                  desc: "Local data persistence ensuring user data, schedules, and feeds remain accessible even in poor connectivity.",
                  icon: <FiHardDrive size={22} />,
                },
                {
                  title: "Push Notifications & Background Tasks",
                  desc: "Real-time alert delivery for breaking updates, institutional announcements, and transactional notices.",
                  icon: <FiBell size={22} />,
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="p-7 rounded-3xl raaz-card border border-white/5 space-y-3 hover:border-[#38BDF8]/40 transition"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#05070D] border border-white/10 flex items-center justify-center text-[#38BDF8]">
                    {item.icon}
                  </div>
                  <h3 className="text-lg font-bold text-[#F8FAFC]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#94A3B8] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Case Studies */}
          <div className="mb-24 pt-16 border-t border-white/5">
            <div className="max-w-2xl mb-10">
              <span className="text-xs font-mono uppercase tracking-widest text-[#38BDF8] block mb-2">
                VERIFIED APPS
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F8FAFC] tracking-tight">
                Featured Mobile Applications
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {mobileProjects.map((project) => (
                <article
                  key={project.id}
                  className="p-7 rounded-3xl raaz-card border border-white/5 space-y-4 hover:border-[#38BDF8]/40 transition"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-[#38BDF8] raaz-pill px-3 py-1 rounded-full">
                      {project.platform}
                    </span>
                    <span className="text-xs font-mono text-emerald-400">
                      ● {project.status}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-[#F8FAFC]">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                    {project.tagline || project.overview}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 rounded text-[11px] font-mono bg-[#05070D] text-[#94A3B8] border border-white/5"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-white/5 flex items-center justify-between">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="text-xs font-semibold text-[#38BDF8] hover:underline inline-flex items-center gap-1"
                    >
                      <span>Read Case Study</span>
                      <FiArrowUpRight size={13} />
                    </Link>

                    {project.githubLink && (
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-mono text-[#94A3B8] hover:text-[#F8FAFC]"
                      >
                        GitHub Repo →
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Consultation CTA */}
          <div className="p-8 sm:p-12 rounded-3xl raaz-card border border-[#2563EB]/30 bg-gradient-to-r from-[#0A1020] via-[#05070D] to-[#0A1020] text-center space-y-4">
            <span className="text-xs font-mono uppercase tracking-widest text-[#38BDF8]">
              APP DEVELOPMENT INQUIRY
            </span>
            <h3 className="text-2xl sm:text-4xl font-black text-[#F8FAFC]">
              Ready to Turn Your Idea into a Mobile Application?
            </h3>
            <p className="text-sm text-[#94A3B8] max-w-xl mx-auto leading-relaxed">
              Connect directly with Raj Mehra for timeline estimates, architectural recommendations, and production bundle strategies.
            </p>
            <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
              <a
                href={PERSONAL_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3.5 rounded-2xl btn-electric text-xs font-bold flex items-center gap-2"
              >
                <FaWhatsapp size={16} />
                <span>Discuss Mobile App on WhatsApp</span>
              </a>

              <Link
                href="/contact"
                className="px-7 py-3.5 rounded-2xl btn-ghost-raaz text-xs font-semibold"
              >
                Send App Requirements
              </Link>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
