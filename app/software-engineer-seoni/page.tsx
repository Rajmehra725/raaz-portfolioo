// app/software-engineer-seoni/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { PERSONAL_INFO, VERIFIED_PROJECTS } from "@/data/portfolioData";
import {
  FiMapPin,
  FiCheckCircle,
  FiArrowUpRight,
  FiClock,
  FiShield,
  FiSmartphone,
  FiGlobe,
  FiLayers,
  FiAward,
} from "react-icons/fi";
import { FaWhatsapp, FaGithub, FaLinkedin } from "react-icons/fa";

export const metadata: Metadata = {
  title: "Software Engineer & Web Developer in Seoni, Madhya Pradesh | Raaz Mehra",
  description:
    "Raaz Mehra is a verified Software Engineer and Full-Stack Developer based in Seoni, Madhya Pradesh, India. Specializing in high-performance website development, mobile apps (Android/iOS), SaaS architectures, and digital product engineering.",
  keywords: [
    "Raaz Mehra",
    "Raaz Mehra Software Engineer",
    "Software Engineer in Seoni",
    "Software Developer in Seoni",
    "Best Software Engineer in Seoni",
    "Web Developer in Seoni",
    "App Developer in Seoni",
    "Full Stack Developer in Seoni",
    "Website Development Seoni",
    "Software Developer Madhya Pradesh",
    "Android App Developer Seoni",
  ],
  alternates: {
    canonical: "https://theraazprofile.vercel.app/software-engineer-seoni",
  },
  openGraph: {
    title: "Software Engineer in Seoni, Madhya Pradesh | Raaz Mehra",
    description:
      "Looking for a professional software engineer or web developer in Seoni? Raaz Mehra engineers production-grade web applications, native mobile apps, and full-stack software architectures.",
    url: "https://theraazprofile.vercel.app/software-engineer-seoni",
    siteName: "Raaz Mehra — Software Engineer Seoni",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/profile.webp",
        width: 800,
        height: 800,
        alt: "Raaz Mehra — Software Engineer in Seoni, Madhya Pradesh",
      },
    ],
  },
};

// Rich Local Service Area & Personal Schema
const localSeoJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://theraazprofile.vercel.app/#person",
      name: "Raaz Mehra",
      alternateName: "Raj Mehra",
      jobTitle: "Software Engineer & Full Stack Developer",
      description:
        "Professional software engineer and creative full-stack developer based in Seoni, Madhya Pradesh, specializing in high-performance web systems, Android mobile applications, and SaaS architectures.",
      url: "https://theraazprofile.vercel.app",
      image: "https://theraazprofile.vercel.app/profile.webp",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Seoni",
        addressRegion: "Madhya Pradesh",
        postalCode: "480661",
        addressCountry: "IN",
      },
      workLocation: {
        "@type": "Place",
        name: "Seoni, Madhya Pradesh, India",
        geo: {
          "@type": "GeoCoordinates",
          latitude: "22.0867",
          longitude: "79.5435",
        },
      },
      areaServed: [
        { "@type": "City", name: "Seoni" },
        { "@type": "State", name: "Madhya Pradesh" },
        { "@type": "Country", name: "India" },
        { "@type": "AdministrativeArea", name: "Central India" },
      ],
      sameAs: [
        "https://github.com/Rajmehra725",
        "https://www.linkedin.com/in/raj-mehra-181a80233/",
        "https://www.instagram.com/itzzzme_raazzz/",
      ],
      knowsAbout: [
        "Software Engineering",
        "Next.js Development",
        "React Native Android Apps",
        "Full-Stack Web Development",
        "School Management Software (DeepEdu)",
        "Digital News Media Platforms",
      ],
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://theraazprofile.vercel.app/software-engineer-seoni/#service",
      name: "Raaz Mehra — Software Engineering & Web Development Services",
      image: "https://theraazprofile.vercel.app/profile.webp",
      url: "https://theraazprofile.vercel.app/software-engineer-seoni",
      telephone: "+91 7509291446",
      email: "nagiyaraj.725@gmail.com",
      priceRange: "$$",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Seoni",
        addressRegion: "Madhya Pradesh",
        postalCode: "480661",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: "22.0867",
        longitude: "79.5435",
      },
      areaServed: "Seoni, Madhya Pradesh, India",
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "09:00",
        closes: "19:00",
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
          name: "Software Engineer in Seoni",
          item: "https://theraazprofile.vercel.app/software-engineer-seoni",
        },
      ],
    },
  ],
};

export default function SoftwareEngineerSeoniPage() {
  const localProjects = VERIFIED_PROJECTS.slice(0, 4);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localSeoJsonLd) }}
      />

      <main className="min-h-screen bg-[#05070D] text-[#F5F7FF] pt-28 sm:pt-36 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 text-xs font-mono text-[#929BB0]">
              <li>
                <Link href="/" className="hover:text-[#39A9FF] transition">
                  Home
                </Link>
              </li>
              <li>/</li>
              <li className="text-[#39A9FF]" aria-current="page">
                Software Engineer in Seoni, MP
              </li>
            </ol>
          </nav>

          {/* Local Authority Hero Banner */}
          <div className="rounded-3xl p-8 sm:p-14 raaz-card border border-[#1677FF]/30 bg-gradient-to-br from-[#090F1D] via-[#05070D] to-[#090F1D] mb-20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#1677FF]/10 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-3xl space-y-6 relative z-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono uppercase tracking-widest text-[#39A9FF] raaz-pill border border-[#1677FF]/40">
                <FiMapPin className="text-[#39A9FF]" size={14} />
                <span>LOCAL & GLOBAL SOFTWARE ENGINEERING • SEONI, MP</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#F5F7FF] font-editorial leading-tight">
                Software Engineer & <br />
                Web Developer in <span className="text-gradient-electric">Seoni, Madhya Pradesh.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#929BB0] leading-relaxed">
                I am <strong className="text-[#F5F7FF]">Raaz Mehra</strong> — a professional software engineer, full-stack developer, and digital product architect based in Seoni, Madhya Pradesh. I engineer world-class web applications, native Android mobile applications, and institutional SaaS platforms for businesses in Seoni, across Central India, and for international clients.
              </p>

              {/* Local Highlights Badges */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <span className="px-3.5 py-1.5 rounded-full text-xs font-mono bg-[#05070D] border border-white/10 text-[#D4DAE8]">
                  📍 Operating from Seoni (480661, MP)
                </span>
                <span className="px-3.5 py-1.5 rounded-full text-xs font-mono bg-[#05070D] border border-white/10 text-[#D4DAE8]">
                  ⚡ IST Timezone (UTC+5:30)
                </span>
                <span className="px-3.5 py-1.5 rounded-full text-xs font-mono bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                  ● Available for Regional & Remote Projects
                </span>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <a
                  href={PERSONAL_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 px-7 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-[0_10px_30px_rgba(16,185,129,0.35)] transition"
                >
                  <FaWhatsapp size={18} />
                  <span>Consult on WhatsApp (+91 7509291446)</span>
                </a>

                <Link
                  href="/#contact"
                  className="px-6 py-3.5 rounded-2xl btn-ghost-raaz text-sm font-semibold"
                >
                  Request Technical Proposal
                </Link>
              </div>
            </div>
          </div>

          {/* Section: Why Hire a Seoni-Based Software Engineer */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-24">
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#39A9FF]">
                REGIONAL PROXIMITY & CRAFTSMANSHIP
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F5F7FF] tracking-tight">
                Direct Collaboration with a Local Tech Specialist.
              </h2>
              <p className="text-sm sm:text-base text-[#929BB0] leading-relaxed">
                Hiring an experienced local software engineer in Seoni gives you direct, frictionless access to modern development standards without bureaucratic agency markups or communication delays.
              </p>
              <div className="p-6 rounded-2xl raaz-card space-y-3">
                <h3 className="text-sm font-bold text-[#F5F7FF] flex items-center gap-2">
                  <FiClock className="text-[#39A9FF]" /> Real-Time Communication
                </h3>
                <p className="text-xs text-[#929BB0] leading-relaxed">
                  Available in the local Indian Standard Time (IST) zone for instant messaging, telephone discussions, and in-person consultations when feasible in Seoni district.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  title: "Website Development in Seoni",
                  desc: "High-performance business websites, portals, and e-commerce platforms engineered with Next.js, React, and Tailwind CSS.",
                  icon: <FiGlobe size={22} />,
                },
                {
                  title: "Android & Mobile App Development",
                  desc: "Native-grade cross-platform apps using React Native and Expo Router for local retail, educational, and service businesses.",
                  icon: <FiSmartphone size={22} />,
                },
                {
                  title: "Full-Stack Custom Software",
                  desc: "Internal operations portals, school management suites (like DeepEdu), inventory management, and database architectures.",
                  icon: <FiLayers size={22} />,
                },
                {
                  title: "Website Speed & SEO Optimization",
                  desc: "Speed up existing sluggish websites, boost Google search rankings in Seoni & Madhya Pradesh, and modernize infrastructure.",
                  icon: <FiShield size={22} />,
                },
              ].map((service, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl raaz-card border border-white/5 space-y-3 hover:border-[#1677FF]/40 transition"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#05070D] border border-white/10 flex items-center justify-center text-[#39A9FF]">
                    {service.icon}
                  </div>
                  <h3 className="text-base font-bold text-[#F5F7FF]">
                    {service.title}
                  </h3>
                  <p className="text-xs text-[#929BB0] leading-relaxed">
                    {service.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Section: Verified Regional & Local Deployments */}
          <div className="mb-24 pt-16 border-t border-white/5">
            <div className="max-w-3xl mb-12">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#39A9FF] block mb-2">
                VERIFIED TRACK RECORD
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F5F7FF] tracking-tight mb-3">
                Proven Software Deployed in Central India & Beyond
              </h2>
              <p className="text-sm text-[#929BB0]">
                Every project below is an active or production-grade codebase engineered by Raaz Mehra.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {localProjects.map((project) => (
                <article
                  key={project.id}
                  className="p-7 rounded-3xl raaz-card border border-white/10 space-y-4 hover:border-[#39A9FF]/40 transition"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-[#39A9FF] raaz-pill px-3 py-1 rounded-full">
                      {project.platform}
                    </span>
                    <span className="text-xs font-mono text-emerald-400">
                      ● {project.status}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-[#F5F7FF]">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#929BB0] leading-relaxed">
                    {project.tagline || project.overview}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 rounded text-[11px] font-mono bg-[#05070D] text-[#929BB0] border border-white/5"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {project.githubLink && (
                    <div className="pt-3 border-t border-white/5">
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#39A9FF] hover:underline"
                      >
                        <span>Inspect Code on GitHub</span>
                        <FiArrowUpRight size={13} />
                      </a>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>

          {/* Section: Direct Contact Hub in Seoni */}
          <div className="p-8 sm:p-12 rounded-3xl raaz-card border border-[#1677FF]/30 bg-gradient-to-r from-[#090F1D] via-[#05070D] to-[#090F1D] text-center space-y-6">
            <div className="max-w-2xl mx-auto space-y-3">
              <span className="text-xs font-mono uppercase tracking-widest text-[#39A9FF]">
                SEONI & MADHYA PRADESH INQUIRIES
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-[#F5F7FF]">
                Start Your Project with Raaz Mehra Today
              </h2>
              <p className="text-sm text-[#929BB0] leading-relaxed">
                Whether you need a modern business website in Seoni, a custom Android mobile application, or technical software consultation, connect directly.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <a
                href={PERSONAL_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-8 py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-[0_10px_30px_rgba(16,185,129,0.35)] transition"
              >
                <FaWhatsapp size={18} />
                <span>Message on WhatsApp</span>
              </a>

              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="px-8 py-4 rounded-2xl btn-ghost-raaz text-sm font-semibold"
              >
                Email: {PERSONAL_INFO.email}
              </a>
            </div>

            <p className="text-xs font-mono text-[#5B657A] pt-4">
              Raaz Mehra • Seoni, Madhya Pradesh 480661, India • Phone: {PERSONAL_INFO.phone}
            </p>
          </div>
        </div>
      </main>
    </>
  );
}
