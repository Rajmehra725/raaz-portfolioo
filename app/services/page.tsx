// app/services/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { SERVICES_DATA, PERSONAL_INFO } from "@/data/portfolioData";
import {
  FiGlobe,
  FiSmartphone,
  FiLayers,
  FiPenTool,
  FiServer,
  FiCpu,
  FiZap,
  FiTrendingUp,
  FiCheck,
  FiArrowUpRight,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

const iconMap: Record<string, React.ReactNode> = {
  Globe: <FiGlobe size={26} />,
  Layers: <FiLayers size={26} />,
  Smartphone: <FiSmartphone size={26} />,
  Palette: <FiPenTool size={26} />,
  Server: <FiServer size={26} />,
  Cpu: <FiCpu size={26} />,
  Zap: <FiZap size={26} />,
  TrendingUp: <FiTrendingUp size={26} />,
};

export const metadata: Metadata = {
  title: "Professional Software & Digital Services | Raj Mehra (Raaz Mehra)",
  description:
    "Explore the 8 specialized development services offered by Raj Mehra (Raaz Mehra): Website Development, Full Stack Development, Mobile App Development, UI/UX Development, Backend Development, API Integration, Website Optimization, and SEO Solutions.",
  alternates: {
    canonical: "https://theraazprofile.vercel.app/services",
  },
  openGraph: {
    title: "Development & Digital Services | Raj Mehra (Raaz Mehra)",
    description:
      "Modern web applications, cross-platform React Native apps, scalable full-stack architectures, and Core Web Vitals optimization.",
    url: "https://theraazprofile.vercel.app/services",
    type: "website",
    images: [
      {
        url: "/profile.webp",
        width: 800,
        height: 800,
        alt: "Raj Mehra — Services",
      },
    ],
  },
};

export default function ServicesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        serviceType: "Software & Web Development Services",
        provider: {
          "@type": "Person",
          name: "Raj Mehra",
          alternateName: "Raaz Mehra",
          url: "https://theraazprofile.vercel.app",
        },
        areaServed: {
          "@type": "Place",
          name: "Seoni, Madhya Pradesh, India & Remote Worldwide",
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Raj Mehra Development Services",
          itemListElement: SERVICES_DATA.map((service, index) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.title,
              description: service.shortDesc,
            },
            position: index + 1,
          })),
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
              <li className="text-[#38BDF8]" aria-current="page">
                Services
              </li>
            </ol>
          </nav>

          {/* Section Eyebrow */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-16 pb-6 border-b border-white/5">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono tracking-[0.25em] text-[#38BDF8] uppercase font-bold">
                CAPABILITIES // DIGITAL DISCIPLINES
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
              <span className="text-xs font-mono text-[#64748B] uppercase">
                DELIVERABLES & ARCHITECTURE
              </span>
            </div>

            <span className="text-xs font-mono text-[#94A3B8] hidden sm:block">
              8 PRODUCTION-GRADE SERVICES
            </span>
          </div>

          {/* Headline */}
          <div className="max-w-3xl mb-16">
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-[#F8FAFC] font-editorial mb-4">
              Specialized Development & <br className="hidden sm:block" />
              <span className="text-gradient-electric">Digital Services.</span>
            </h1>
            <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed">
              From responsive websites and cross-platform mobile apps to full-stack architectures, backend microservices, and speed optimization.
            </p>
          </div>

          {/* Dedicated Deep-Dive Service Links */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-16">
            <Link
              href="/web-development"
              className="p-6 rounded-2xl raaz-card border border-[#2563EB]/30 hover:border-[#38BDF8] group transition block"
            >
              <div className="text-[#38BDF8] mb-3">
                <FiGlobe size={24} />
              </div>
              <h3 className="text-lg font-bold text-[#F8FAFC] group-hover:text-[#38BDF8] transition flex items-center justify-between">
                <span>Web Development</span>
                <FiArrowUpRight size={16} />
              </h3>
              <p className="text-xs text-[#94A3B8] mt-1">
                Explore our dedicated Next.js & React website engineering architecture.
              </p>
            </Link>

            <Link
              href="/app-development"
              className="p-6 rounded-2xl raaz-card border border-[#2563EB]/30 hover:border-[#38BDF8] group transition block"
            >
              <div className="text-[#38BDF8] mb-3">
                <FiSmartphone size={24} />
              </div>
              <h3 className="text-lg font-bold text-[#F8FAFC] group-hover:text-[#38BDF8] transition flex items-center justify-between">
                <span>Mobile App Dev</span>
                <FiArrowUpRight size={16} />
              </h3>
              <p className="text-xs text-[#94A3B8] mt-1">
                Explore our React Native & Expo cross-platform mobile frameworks.
              </p>
            </Link>

            <Link
              href="/full-stack-development"
              className="p-6 rounded-2xl raaz-card border border-[#2563EB]/30 hover:border-[#38BDF8] group transition block"
            >
              <div className="text-[#38BDF8] mb-3">
                <FiLayers size={24} />
              </div>
              <h3 className="text-lg font-bold text-[#F8FAFC] group-hover:text-[#38BDF8] transition flex items-center justify-between">
                <span>Full Stack Dev</span>
                <FiArrowUpRight size={16} />
              </h3>
              <p className="text-xs text-[#94A3B8] mt-1">
                Explore our complete frontend, Node.js API, and database systems.
              </p>
            </Link>
          </div>

          {/* 8 Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {SERVICES_DATA.map((service) => {
              const inquiryUrl = `https://wa.me/917509291446?text=${encodeURIComponent(
                `Hello Raj, I am interested in your "${service.title}" service and would like to discuss scope and pricing.`
              )}`;

              return (
                <article
                  key={service.id}
                  id={service.id}
                  className="rounded-3xl p-7 raaz-card flex flex-col justify-between group hover:border-[#38BDF8]/40 relative overflow-hidden"
                >
                  {/* Subtle Electric Accent */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-[#2563EB]/5 rounded-bl-full pointer-events-none group-hover:bg-[#2563EB]/15 transition-colors" />

                  <div>
                    {/* Top Bar with Number & Icon */}
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-xs font-mono text-[#38BDF8] tracking-widest font-black raaz-pill px-3 py-1 rounded-full border border-[#2563EB]/30">
                        {service.number}
                      </span>

                      <div className="w-12 h-12 rounded-2xl bg-[#0A1020] border border-white/10 flex items-center justify-center text-[#38BDF8] group-hover:scale-110 group-hover:border-[#2563EB] group-hover:bg-[#2563EB]/15 transition-all duration-300">
                        {iconMap[service.iconName] || <FiGlobe size={22} />}
                      </div>
                    </div>

                    {/* Title */}
                    <h2 className="text-xl font-bold text-[#F8FAFC] group-hover:text-[#38BDF8] transition-colors mb-2.5">
                      {service.title}
                    </h2>

                    {/* Short Description */}
                    <p className="text-xs text-[#94A3B8] leading-relaxed mb-6">
                      {service.shortDesc}
                    </p>

                    {/* Deliverables Checklist */}
                    <div className="space-y-2 mb-6 pt-4 border-t border-white/5">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#64748B] font-semibold block">
                        Key Deliverables
                      </span>
                      {service.deliverables.map((item, dIdx) => (
                        <div key={dIdx} className="flex items-start gap-2 text-xs text-[#E2E8F0]">
                          <FiCheck className="text-[#38BDF8] mt-0.5 shrink-0" size={13} />
                          <span className="line-clamp-2">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Footer Tech Stack & Scoping Action */}
                  <div className="pt-4 border-t border-white/5 space-y-3">
                    <div className="flex flex-wrap gap-1">
                      {service.techStack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#05070D] text-[#94A3B8] border border-white/5"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <Link
                        href={service.href}
                        className="py-2 px-3 rounded-xl raaz-pill text-xs font-medium flex items-center justify-center gap-1 text-[#94A3B8] hover:text-[#F8FAFC] hover:border-white/20 transition"
                      >
                        <span>Details</span>
                        <FiArrowUpRight size={12} />
                      </Link>

                      <a
                        href={inquiryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="py-2 px-3 rounded-xl bg-[#2563EB]/20 border border-[#2563EB]/40 text-xs font-semibold flex items-center justify-center gap-1 text-[#38BDF8] hover:bg-[#2563EB] hover:text-[#F8FAFC] transition"
                      >
                        <FaWhatsapp size={13} className="text-emerald-400" />
                        <span>Inquire</span>
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Consultation Callout */}
          <div className="p-8 sm:p-12 rounded-3xl raaz-card border border-[#2563EB]/30 bg-gradient-to-r from-[#0A1020] via-[#05070D] to-[#0A1020] text-center space-y-4">
            <span className="text-xs font-mono uppercase tracking-widest text-[#38BDF8]">
              CUSTOM ENGINEERING
            </span>
            <h3 className="text-2xl sm:text-4xl font-extrabold text-[#F8FAFC]">
              Have a Project with Unique Technical Requirements?
            </h3>
            <p className="text-sm text-[#94A3B8] max-w-xl mx-auto leading-relaxed">
              Every project has distinct architecture needs. Connect directly with Raj Mehra to discuss feature scopes, tech constraints, and delivery timelines.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <a
                href={PERSONAL_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl btn-electric text-xs font-bold"
              >
                <FaWhatsapp size={16} />
                <span>Discuss on WhatsApp</span>
              </a>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl btn-ghost-raaz text-xs font-bold"
              >
                <span>Send Project Brief</span>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
