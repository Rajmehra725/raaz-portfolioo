// app/blog/[slug]/page.tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { BLOG_ARTICLES, PERSONAL_INFO } from "@/data/portfolioData";
import {
  FiClock,
  FiCalendar,
  FiUser,
  FiArrowLeft,
  FiArrowRight,
  FiCheck,
  FiShare2,
} from "react-icons/fi";
import { FaWhatsapp, FaLinkedin, FaGithub } from "react-icons/fa";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_ARTICLES.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = BLOG_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return {
      title: "Article Not Found",
    };
  }

  const title = `${article.title} | Raj Mehra (Raaz Mehra)`;
  const description = article.excerpt;

  return {
    title,
    description,
    alternates: {
      canonical: `https://theraazprofile.vercel.app/blog/${article.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `https://theraazprofile.vercel.app/blog/${article.slug}`,
      type: "article",
      publishedTime: article.datePublished,
      modifiedTime: article.dateModified,
      authors: ["Raj Mehra (Raaz Mehra)"],
      images: [
        {
          url: article.coverImage?.startsWith("http")
            ? article.coverImage
            : `https://theraazprofile.vercel.app${article.coverImage || "/profile.webp"}`,
          width: 1200,
          height: 630,
          alt: article.title,
        },
      ],
    },
  };
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;
  const currentIndex = BLOG_ARTICLES.findIndex((a) => a.slug === slug);
  const article = BLOG_ARTICLES[currentIndex];

  if (!article) {
    notFound();
  }

  const prevArticle = currentIndex > 0 ? BLOG_ARTICLES[currentIndex - 1] : null;
  const nextArticle =
    currentIndex < BLOG_ARTICLES.length - 1 ? BLOG_ARTICLES[currentIndex + 1] : null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        headline: article.title,
        description: article.excerpt,
        author: {
          "@type": "Person",
          name: "Raj Mehra",
          alternateName: "Raaz Mehra",
          url: "https://theraazprofile.vercel.app",
        },
        datePublished: article.datePublished,
        dateModified: article.dateModified,
        publisher: {
          "@type": "Person",
          name: "Raj Mehra",
          url: "https://theraazprofile.vercel.app",
        },
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": `https://theraazprofile.vercel.app/blog/${article.slug}`,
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
            name: "Blog",
            item: "https://theraazprofile.vercel.app/blog",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: article.title,
            item: `https://theraazprofile.vercel.app/blog/${article.slug}`,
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
        <article className="max-w-4xl mx-auto px-4 sm:px-6">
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
                <Link href="/blog" className="hover:text-[#38BDF8] transition">
                  Blog
                </Link>
              </li>
              <li>/</li>
              <li className="text-[#38BDF8] line-clamp-1" aria-current="page">
                {article.title}
              </li>
            </ol>
          </nav>

          {/* Article Header */}
          <header className="mb-12 space-y-4">
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#94A3B8]">
              <span className="px-3 py-1 rounded-full text-[#38BDF8] bg-[#2563EB]/15 border border-[#2563EB]/30 font-semibold">
                {article.category}
              </span>
              <span className="flex items-center gap-1.5">
                <FiClock size={13} />
                <span>{article.readTime}</span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <FiCalendar size={13} />
                <span>Published: {article.datePublished}</span>
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-[#F8FAFC] tracking-tight font-editorial leading-tight">
              {article.title}
            </h1>

            <p className="text-base sm:text-xl text-[#94A3B8] font-mono leading-relaxed">
              {article.subtitle}
            </p>

            {/* Author Byline */}
            <div className="pt-4 border-t border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-full overflow-hidden border border-[#2563EB]/40">
                  <Image
                    src={PERSONAL_INFO.profileImage}
                    alt="Raj Mehra"
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <span className="text-xs font-bold text-[#F8FAFC] block">Raj Mehra (Raaz Mehra)</span>
                  <span className="text-[10px] font-mono text-[#38BDF8]">Full Stack & App Developer • Seoni, MP</span>
                </div>
              </div>
            </div>
          </header>

          {/* Key Takeaways Box */}
          <div className="p-7 sm:p-8 rounded-3xl raaz-card border border-[#2563EB]/30 bg-gradient-to-br from-[#0A1020] via-[#05070D] to-[#0A1020] mb-12 space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-[#38BDF8] font-bold block">
              Core Architectural Highlights
            </span>
            <ul className="space-y-2.5">
              {article.keyTakeaways.map((takeaway, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#E2E8F0]">
                  <FiCheck className="text-[#38BDF8] mt-0.5 shrink-0" size={14} />
                  <span>{takeaway}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Article Body Content */}
          <div className="space-y-10 text-base sm:text-lg text-[#E2E8F0] leading-relaxed">
            {article.content.map((section, idx) => (
              <section key={idx} className="space-y-4">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F8FAFC] tracking-tight">
                  {section.heading}
                </h2>
                {section.body.map((para, pIdx) => (
                  <p key={pIdx} className="text-[#94A3B8] leading-relaxed">
                    {para}
                  </p>
                ))}
              </section>
            ))}
          </div>

          {/* Technologies Tag Strip */}
          <div className="mt-14 pt-6 border-t border-white/5 space-y-2">
            <span className="text-xs font-mono text-[#64748B] uppercase tracking-wider block">
              Referenced Technologies
            </span>
            <div className="flex flex-wrap gap-2">
              {article.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-lg text-xs font-mono bg-[#0A1020] border border-white/5 text-[#38BDF8]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Author Bio Card */}
          <div className="mt-16 p-8 rounded-3xl raaz-card border border-white/10 flex flex-col sm:flex-row items-center gap-6">
            <div className="relative w-20 h-20 rounded-2xl overflow-hidden border border-[#2563EB]/40 shrink-0">
              <Image
                src={PERSONAL_INFO.profileImage}
                alt="Raj Mehra"
                fill
                className="object-cover"
              />
            </div>
            <div className="space-y-2 text-center sm:text-left">
              <h3 className="text-lg font-bold text-[#F8FAFC]">
                Written by Raj Mehra (Raaz Mehra)
              </h3>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                Full Stack Developer & App Developer based in Seoni, Madhya Pradesh, India. Specializing in modern websites, React Native apps, and production systems.
              </p>
              <div className="pt-1 flex items-center justify-center sm:justify-start gap-3">
                <a
                  href={PERSONAL_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono text-[#38BDF8] hover:underline"
                >
                  WhatsApp Discussion →
                </a>
                <Link
                  href="/about-raj-mehra"
                  className="text-xs font-mono text-[#94A3B8] hover:text-[#F8FAFC]"
                >
                  Full Bio
                </Link>
              </div>
            </div>
          </div>

          {/* Prev / Next Article Navigation */}
          <div className="mt-14 pt-8 border-t border-white/5 flex flex-wrap items-center justify-between gap-4">
            {prevArticle ? (
              <Link
                href={`/blog/${prevArticle.slug}`}
                className="flex items-center gap-2 text-xs font-mono text-[#94A3B8] hover:text-[#38BDF8] transition"
              >
                <FiArrowLeft />
                <span>Previous: {prevArticle.title}</span>
              </Link>
            ) : (
              <div />
            )}

            {nextArticle && (
              <Link
                href={`/blog/${nextArticle.slug}`}
                className="flex items-center gap-2 text-xs font-mono text-[#94A3B8] hover:text-[#38BDF8] transition ml-auto"
              >
                <span>Next: {nextArticle.title}</span>
                <FiArrowRight />
              </Link>
            )}
          </div>
        </article>
      </main>
    </>
  );
}
