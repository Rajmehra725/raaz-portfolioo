// app/software-development-seoni/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { PERSONAL_INFO, VERIFIED_PROJECTS } from "@/data/portfolioData";
import {
  FiMapPin,
  FiArrowUpRight,
  FiClock,
  FiShield,
  FiSmartphone,
  FiGlobe,
  FiLayers,
  FiCheck,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

export const metadata: Metadata = {
  title: "Software Developer & Web Developer in Seoni, MP | Raj Mehra (Raaz Mehra)",
  description:
    "Raj Mehra (Raaz Mehra) is a verified Full Stack Developer, Web Developer, and App Developer based in Seoni, Madhya Pradesh, India. Engineering high-performance websites, mobile applications (Android/iOS), institutional software, and digital solutions for local and regional businesses.",
  keywords: [
    "Software Developer in Seoni",
    "Software Engineer in Seoni",
    "Web Developer in Seoni",
    "App Developer in Seoni",
    "Full Stack Developer in Seoni",
    "Website Developer in Seoni",
    "Mobile App Developer in Seoni",
    "Software Developer in Madhya Pradesh",
    "Raj Mehra Seoni",
    "Raaz Mehra Seoni",
    "Best Software Developer in Seoni",
    "Website Development Seoni",
  ],
  alternates: {
    canonical: "https://theraazprofile.vercel.app/software-development-seoni",
  },
  openGraph: {
    title: "Software & Web Developer in Seoni, Madhya Pradesh | Raj Mehra",
    description:
      "Looking for a professional software developer or web developer in Seoni? Raj Mehra engineers production-grade web applications, native mobile apps, and full-stack software.",
    url: "https://theraazprofile.vercel.app/software-development-seoni",
    siteName: "Raj Mehra — Software Developer Seoni",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/raj-mehra-profile-landscape.webp",
        width: 1200,
        height: 630,
        alt: "Raj Mehra (Raaz Mehra) — Software Developer in Seoni, Madhya Pradesh",
      },
    ],
  },
};

export default function SoftwareDevelopmentSeoniPage() {
  const localProjects = VERIFIED_PROJECTS.slice(0, 4);

  const localSeoJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": "https://theraazprofile.vercel.app/#person",
        name: "Raj Mehra",
        alternateName: "Raaz Mehra",
        jobTitle: "Full Stack Developer & App Developer",
        description:
          "Professional individual software developer and full stack developer based in Seoni, Madhya Pradesh, specializing in high-performance web systems, Android mobile applications, and software architectures.",
        url: "https://theraazprofile.vercel.app",
        image: "https://theraazprofile.vercel.app/images/raj-mehra-profile-square.webp",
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
          PERSONAL_INFO.githubUrl,
          PERSONAL_INFO.linkedinUrl,
          PERSONAL_INFO.instagramUrl,
        ],
        knowsAbout: [
          "Website Development in Seoni",
          "Android App Development in Seoni",
          "Next.js Development",
          "React Native Android Apps",
          "Full-Stack Web Development",
          "Institutional School Management Software (DeepEdu)",
          "Digital News Media Platforms (Star News Networks)",
        ],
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
            name: "Software Development in Seoni",
            item: "https://theraazprofile.vercel.app/software-development-seoni",
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localSeoJsonLd) }}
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
                Software Development in Seoni, MP
              </li>
            </ol>
          </nav>

          {/* Local Authority Hero Banner */}
          <div className="rounded-3xl p-8 sm:p-14 raaz-card border border-[#2563EB]/30 bg-gradient-to-br from-[#0A1020] via-[#05070D] to-[#0A1020] mb-20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#2563EB]/10 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-3xl space-y-6 relative z-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono uppercase tracking-widest text-[#38BDF8] raaz-pill border border-[#2563EB]/40">
                <FiMapPin size={14} />
                <span>LOCAL PRACTITIONER • SEONI, MADHYA PRADESH</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#F8FAFC] font-editorial leading-tight">
                Software Developer & <br />
                Web Developer in <span className="text-gradient-electric">Seoni, Madhya Pradesh.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed">
                I am <strong className="text-[#F8FAFC]">Raj Mehra</strong> (also known as <strong className="text-[#F8FAFC]">Raaz Mehra</strong>) — an independent full-stack developer, mobile app developer, and software engineer based in Seoni, Madhya Pradesh. I engineer custom websites, cross-platform Android mobile applications, and software platforms for local schools, retail businesses, and organizations in Seoni and across Central India.
              </p>

              {/* Local Highlights Badges */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <span className="px-3.5 py-1.5 rounded-full text-xs font-mono bg-[#05070D] border border-white/10 text-[#E2E8F0]">
                  📍 Operating from Seoni (PIN: 480661, MP)
                </span>
                <span className="px-3.5 py-1.5 rounded-full text-xs font-mono bg-[#05070D] border border-white/10 text-[#E2E8F0]">
                  ⚡ IST Timezone (UTC+5:30)
                </span>
                <span className="px-3.5 py-1.5 rounded-full text-xs font-mono bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                  ● Available for Local & Remote Projects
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
                  href="/contact"
                  className="px-6 py-3.5 rounded-2xl btn-ghost-raaz text-sm font-semibold"
                >
                  Request Project Consultation
                </Link>
              </div>
            </div>
          </div>

          {/* Section: Advantages of Working with a Local Developer */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-24">
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#38BDF8]">
                REGIONAL COLLABORATION
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F8FAFC] tracking-tight">
                Direct Collaboration with a Local Tech Specialist.
              </h2>
              <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
                Partnering directly with an experienced software developer in Seoni provides clear communication, rapid response times in Indian Standard Time (IST), and custom software tailored to regional workflows without agency markups.
              </p>
              <div className="p-6 rounded-2xl raaz-card space-y-3">
                <h3 className="text-sm font-bold text-[#F8FAFC] flex items-center gap-2">
                  <FiClock className="text-[#38BDF8]" /> Direct & Transparent Communication
                </h3>
                <p className="text-xs text-[#94A3B8] leading-relaxed">
                  Available for phone calls, WhatsApp messages, and direct consultation for businesses and institutions in Seoni district and neighboring areas of Madhya Pradesh.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  title: "Website Development in Seoni",
                  desc: "Modern business websites, digital portals, and landing pages engineered with Next.js, React, and Tailwind CSS for local businesses.",
                  icon: <FiGlobe size={22} />,
                },
                {
                  title: "Android & Mobile App Development",
                  desc: "Native-grade cross-platform apps using React Native and Expo Router for local retail, educational, and service businesses.",
                  icon: <FiSmartphone size={22} />,
                },
                {
                  title: "Full-Stack Custom Software",
                  desc: "Custom operational software, school management suites (like DeepEdu), attendance tools, and secure database systems.",
                  icon: <FiLayers size={22} />,
                },
                {
                  title: "Website Speed & SEO Optimization",
                  desc: "Speeding up sluggish websites, enhancing Core Web Vitals, and boosting search visibility in Seoni & Madhya Pradesh.",
                  icon: <FiShield size={22} />,
                },
              ].map((service, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl raaz-card border border-white/5 space-y-3 hover:border-[#2563EB]/40 transition"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#05070D] border border-white/10 flex items-center justify-center text-[#38BDF8]">
                    {service.icon}
                  </div>
                  <h3 className="text-base font-bold text-[#F8FAFC]">
                    {service.title}
                  </h3>
                  <p className="text-xs text-[#94A3B8] leading-relaxed">
                    {service.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Section: Verified Deployments */}
          <div className="mb-24 pt-16 border-t border-white/5">
            <div className="max-w-3xl mb-12">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#38BDF8] block mb-2">
                VERIFIED TRACK RECORD
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F8FAFC] tracking-tight mb-3">
                Software Engineered & Deployed from Seoni, MP
              </h2>
              <p className="text-sm text-[#94A3B8]">
                Every project below is a genuine, verified codebase engineered by Raj Mehra (Raaz Mehra).
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {localProjects.map((project) => (
                <article
                  key={project.id}
                  className="p-7 rounded-3xl raaz-card border border-white/10 space-y-4 hover:border-[#38BDF8]/40 transition"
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
                      <span>View Case Study</span>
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

          {/* Direct Consultation Hub in Seoni */}
          <div className="p-8 sm:p-12 rounded-3xl raaz-card border border-[#2563EB]/30 bg-gradient-to-r from-[#0A1020] via-[#05070D] to-[#0A1020] text-center space-y-6">
            <div className="max-w-2xl mx-auto space-y-3">
              <span className="text-xs font-mono uppercase tracking-widest text-[#38BDF8]">
                SEONI & MADHYA PRADESH INQUIRIES
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-[#F8FAFC]">
                Start Your Project with Raj Mehra Today
              </h2>
              <p className="text-sm text-[#94A3B8] leading-relaxed">
                Whether you need a modern business website in Seoni, a custom Android mobile application, or technical software consultation, reach out directly.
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

              <Link
                href="/contact"
                className="px-8 py-4 rounded-2xl btn-ghost-raaz text-sm font-semibold"
              >
                Email: {PERSONAL_INFO.email}
              </Link>
            </div>

            <p className="text-xs font-mono text-[#64748B] pt-4">
              Raj Mehra (Raaz Mehra) • Seoni, Madhya Pradesh 480661, India • Phone: {PERSONAL_INFO.phone}
            </p>
          </div>
        </div>
      </main>
    </>
  );
}
