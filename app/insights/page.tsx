// app/insights/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { FiClock, FiCalendar, FiUser, FiArrowUpRight, FiBookOpen, FiTerminal } from "react-icons/fi";

export const metadata: Metadata = {
  title: "Engineering Insights & Software Architecture Hub | Raaz Mehra",
  description:
    "Original technical deep-dives, software architecture breakdowns, Next.js tutorials, and mobile engineering insights by Raaz Mehra, creative developer and software engineer.",
  keywords: [
    "Raaz Mehra Blog",
    "Raaz Mehra Engineering Insights",
    "Next.js Architecture Articles",
    "React Native Mobile App Development",
    "Three.js WebGL Tutorials",
    "Software Engineer in Seoni",
  ],
  alternates: {
    canonical: "https://theraazprofile.vercel.app/insights",
  },
  openGraph: {
    title: "Engineering Insights & Software Architecture Hub | Raaz Mehra",
    description:
      "Technical deep-dives on multi-role SaaS architecture, high-throughput digital news publishing, and real-time WebGL 3D systems.",
    url: "https://theraazprofile.vercel.app/insights",
    type: "website",
  },
};

export interface ArticleItem {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  readTime: string;
  datePublished: string;
  dateModified: string;
  excerpt: string;
  technologies: string[];
  keyTakeaways: string[];
}

export const ARTICLES_DATA: ArticleItem[] = [
  {
    slug: "architecting-multi-role-saas-deepedu",
    title: "Architecting Multi-Role Education SaaS Platforms: A Deep Dive into DeepEdu",
    subtitle: "How to engineer unified administrative web portals and cross-platform mobile apps with synchronized role-based security.",
    category: "Full-Stack & SaaS",
    readTime: "8 min read",
    datePublished: "2024-10-15",
    dateModified: "2026-11-04",
    excerpt:
      "Building DeepEdu required solving a fundamental architectural challenge: orchestrating four distinct user personas (Super Admin, Principal, Teacher, Student/Parent) across high-speed Next.js web dashboards and React Native mobile apps without data divergence.",
    technologies: ["React Native", "Expo Router", "Next.js", "Node.js", "MongoDB", "RBAC"],
    keyTakeaways: [
      "Implementing declarative Role-Based Access Control (RBAC) at the middleware level.",
      "Synchronizing attendance notifications between Node.js socket queues and native push services.",
      "Optimizing offline-first state caching for parents in low-connectivity areas.",
    ],
  },
  {
    slug: "high-throughput-digital-news-star-news",
    title: "High-Throughput Digital News Architecture: Lessons from Building Star News Networks",
    subtitle: "Strategies for achieving sub-second LCP, zero-downtime editorial updates, and fluid mobile feeds under regional traffic spikes.",
    category: "Next.js & Performance",
    readTime: "6 min read",
    datePublished: "2024-11-20",
    dateModified: "2026-11-04",
    excerpt:
      "Digital news media is uniquely unforgiving: breaking news events trigger massive traffic spikes while readers expect instantaneous page loads. Here is how I structured the Next.js SSR pipeline and Redis/REST cache boundaries for Star News Networks.",
    technologies: ["Next.js", "Server-Side Rendering", "Tailwind CSS", "REST API", "Android SDK"],
    keyTakeaways: [
      "Stale-while-revalidate caching patterns for breaking news tickers.",
      "Optimizing image payloads with WebP/AVIF and responsive srcset generation.",
      "Maintaining 60 FPS mobile list rendering in the companion Android application.",
    ],
  },
  {
    slug: "realtime-3d-character-webgl-baby-ai",
    title: "Real-Time 3D Web Character Engineering: Integrating Three.js with Conversational AI",
    subtitle: "Pioneering browser-based interactive 3D character animation loops and voice state machines in BABY AI (Sara).",
    category: "Three.js & WebGL",
    readTime: "7 min read",
    datePublished: "2025-02-10",
    dateModified: "2026-11-04",
    excerpt:
      "Interactive 3D on the web is traditionally plagued by heavyweight asset bundles and erratic frame rates. In developing BABY AI (Sara), I engineered a lightweight shader and skeletal animation state machine that runs at 60 FPS on standard laptops and mobile devices.",
    technologies: ["Three.js", "WebGL Shaders", "React", "Animation State Machine", "Vite"],
    keyTakeaways: [
      "Designing state-driven character animations (Idle, Listening, Thinking, Speaking).",
      "Using custom GLSL vertex shaders for ambient breathing motions without CPU overhead.",
      "Managing memory lifecycle and WebGL context loss recovery in single-page apps.",
    ],
  },
];

export default function InsightsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Raaz Mehra Engineering Insights Hub",
    description: "Technical deep-dives on software architecture, Next.js, and Three.js by Raaz Mehra.",
    url: "https://theraazprofile.vercel.app/insights",
    author: {
      "@type": "Person",
      name: "Raaz Mehra",
      jobTitle: "Software Engineer",
      url: "https://theraazprofile.vercel.app",
    },
    hasPart: ARTICLES_DATA.map((art) => ({
      "@type": "TechArticle",
      headline: art.title,
      description: art.excerpt,
      author: {
        "@type": "Person",
        name: "Raaz Mehra",
      },
      datePublished: art.datePublished,
      dateModified: art.dateModified,
      url: `https://theraazprofile.vercel.app/insights#${art.slug}`,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="min-h-screen bg-[#05070D] text-[#F5F7FF] pt-28 sm:pt-36 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 text-xs font-mono text-[#929BB0]">
              <li>
                <Link href="/" className="hover:text-[#39A9FF] transition">
                  Home
                </Link>
              </li>
              <li>/</li>
              <li className="text-[#39A9FF]" aria-current="page">
                Insights & Architecture Hub
              </li>
            </ol>
          </nav>

          {/* Header */}
          <div className="max-w-3xl mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono uppercase tracking-widest text-[#39A9FF] raaz-pill border border-[#1677FF]/40 mb-4">
              <FiTerminal size={14} />
              <span>TECHNICAL KNOWLEDGE HUB • ARCHITECTURE ARTICLES</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-[#F5F7FF] font-editorial mb-4">
              Engineering Insights & <br />
              <span className="text-gradient-electric">Technical Deconstructions.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#929BB0] leading-relaxed">
              Original software architecture breakdowns, Next.js optimization lessons, and WebGL 3D experiments written from genuine production experiences.
            </p>
          </div>

          {/* Articles Feed */}
          <div className="space-y-10">
            {ARTICLES_DATA.map((article) => (
              <article
                key={article.slug}
                id={article.slug}
                className="p-8 sm:p-12 rounded-3xl raaz-card border border-white/10 hover:border-[#39A9FF]/40 transition-all duration-300 space-y-6"
              >
                {/* Meta Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-[#929BB0]">
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 rounded-full text-[#39A9FF] bg-[#1677FF]/15 border border-[#1677FF]/30 font-semibold">
                      {article.category}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <FiClock size={13} />
                      <span>{article.readTime}</span>
                    </span>
                  </div>

                  <div className="flex items-center gap-4 text-[#5B657A]">
                    <span className="flex items-center gap-1">
                      <FiCalendar size={13} />
                      <span>Published: {article.datePublished}</span>
                    </span>
                    <span>•</span>
                    <span>Updated: {article.dateModified}</span>
                  </div>
                </div>

                {/* Title & Subtitle */}
                <div className="space-y-2">
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F5F7FF] hover:text-[#39A9FF] transition-colors">
                    {article.title}
                  </h2>
                  <p className="text-sm font-mono text-[#929BB0]">
                    {article.subtitle}
                  </p>
                </div>

                {/* Excerpt */}
                <p className="text-sm sm:text-base text-[#D4DAE8] leading-relaxed">
                  {article.excerpt}
                </p>

                {/* Key Architectural Takeaways */}
                <div className="p-6 rounded-2xl bg-[#05070D] border border-white/5 space-y-2.5">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#39A9FF] font-semibold block">
                    Core Architectural Insights & Solutions
                  </span>
                  <ul className="space-y-2">
                    {article.keyTakeaways.map((takeaway, tIdx) => (
                      <li key={tIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#929BB0]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#1677FF] mt-1.5 shrink-0" />
                        <span>{takeaway}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack & Author Footer */}
                <div className="pt-4 border-t border-white/5 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {article.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg text-xs font-mono bg-[#090F1D] text-[#929BB0] border border-white/5"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-3 text-xs font-mono text-[#929BB0]">
                    <span className="flex items-center gap-1.5 text-[#F5F7FF]">
                      <FiUser size={13} className="text-[#39A9FF]" />
                      <span>Author: Raaz Mehra</span>
                    </span>
                    <span>•</span>
                    <Link
                      href="/#contact"
                      className="text-[#39A9FF] hover:underline flex items-center gap-1 font-semibold"
                    >
                      <span>Discuss Architecture</span>
                      <FiArrowUpRight size={13} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
