// app/blog/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { BLOG_ARTICLES, PERSONAL_INFO } from "@/data/portfolioData";
import { FiClock, FiCalendar, FiUser, FiArrowUpRight, FiTerminal, FiSearch } from "react-icons/fi";

export const metadata: Metadata = {
  title: "Technical Blog & Engineering Insights | Raj Mehra (Raaz Mehra)",
  description:
    "Original technical deep-dives, software architecture breakdowns, Next.js tutorials, mobile development insights, and local technology articles by Raj Mehra (Raaz Mehra).",
  alternates: {
    canonical: "https://theraazprofile.vercel.app/blog",
  },
  openGraph: {
    title: "Technical Blog & Engineering Insights | Raj Mehra (Raaz Mehra)",
    description:
      "Original software engineering articles, Next.js performance strategies, React Native architectures, and systems design by Raj Mehra.",
    url: "https://theraazprofile.vercel.app/blog",
    type: "website",
    images: [
      {
        url: "/profile.webp",
        width: 800,
        height: 800,
        alt: "Raj Mehra Blog",
      },
    ],
  },
};

export default function BlogIndexPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: "Raj Mehra Engineering Insights & Technical Blog",
        description: "Technical articles on software architecture, Next.js, and mobile development by Raj Mehra.",
        url: "https://theraazprofile.vercel.app/blog",
        author: {
          "@type": "Person",
          name: "Raj Mehra",
          alternateName: "Raaz Mehra",
          url: "https://theraazprofile.vercel.app",
        },
        hasPart: BLOG_ARTICLES.map((art) => ({
          "@type": "TechArticle",
          headline: art.title,
          description: art.excerpt,
          author: {
            "@type": "Person",
            name: "Raj Mehra",
          },
          datePublished: art.datePublished,
          dateModified: art.dateModified,
          url: `https://theraazprofile.vercel.app/blog/${art.slug}`,
        })),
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
            name: "Blog",
            item: "https://theraazprofile.vercel.app/blog",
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
                Technical Blog & Insights
              </li>
            </ol>
          </nav>

          {/* Header */}
          <div className="max-w-3xl mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono uppercase tracking-widest text-[#38BDF8] raaz-pill border border-[#2563EB]/40 mb-4">
              <FiTerminal size={14} />
              <span>TECHNICAL KNOWLEDGE HUB • ARCHITECTURE ARTICLES</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-[#F8FAFC] font-editorial mb-4">
              Engineering Insights & <br />
              <span className="text-gradient-electric">Technical Deconstructions.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed">
              Original software architecture breakdowns, Next.js optimization lessons, and mobile engineering case studies written by Raj Mehra from practical production experience.
            </p>
          </div>

          {/* Articles Feed */}
          <div className="space-y-8">
            {BLOG_ARTICLES.map((article) => (
              <article
                key={article.slug}
                className="p-8 sm:p-12 rounded-3xl raaz-card border border-white/10 hover:border-[#38BDF8]/40 transition-all duration-300 space-y-6"
              >
                {/* Meta Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-[#94A3B8]">
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 rounded-full text-[#38BDF8] bg-[#2563EB]/15 border border-[#2563EB]/30 font-semibold">
                      {article.category}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <FiClock size={13} />
                      <span>{article.readTime}</span>
                    </span>
                  </div>

                  <div className="flex items-center gap-4 text-[#64748B]">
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
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F8FAFC] hover:text-[#38BDF8] transition-colors">
                    <Link href={`/blog/${article.slug}`}>
                      {article.title}
                    </Link>
                  </h2>
                  <p className="text-sm font-mono text-[#94A3B8]">
                    {article.subtitle}
                  </p>
                </div>

                {/* Excerpt */}
                <p className="text-sm sm:text-base text-[#E2E8F0] leading-relaxed">
                  {article.excerpt}
                </p>

                {/* Key Architectural Takeaways */}
                <div className="p-6 rounded-2xl bg-[#05070D] border border-white/5 space-y-2.5">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#38BDF8] font-semibold block">
                    Core Architectural Insights
                  </span>
                  <ul className="space-y-2">
                    {article.keyTakeaways.map((takeaway, tIdx) => (
                      <li key={tIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#94A3B8]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] mt-1.5 shrink-0" />
                        <span>{takeaway}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack & Read Article Link */}
                <div className="pt-4 border-t border-white/5 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {article.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg text-xs font-mono bg-[#0A1020] text-[#94A3B8] border border-white/5"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-3 text-xs font-mono text-[#94A3B8]">
                    <span className="flex items-center gap-1.5 text-[#F8FAFC]">
                      <FiUser size={13} className="text-[#38BDF8]" />
                      <span>Author: Raj Mehra</span>
                    </span>
                    <span>•</span>
                    <Link
                      href={`/blog/${article.slug}`}
                      className="text-[#38BDF8] hover:underline flex items-center gap-1 font-semibold"
                    >
                      <span>Read Full Article</span>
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
