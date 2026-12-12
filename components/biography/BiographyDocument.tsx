// components/biography/BiographyDocument.tsx
import React from "react";
import Link from "next/link";
import {
  FiArrowLeft,
  FiArrowRight,
  FiArrowUpRight,
  FiCheck,
  FiClock,
  FiCompass,
  FiExternalLink,
  FiFilm,
  FiGlobe,
  FiHelpCircle,
  FiInfo,
  FiMapPin,
  FiUserCheck,
} from "react-icons/fi";
import { FaGithub } from "react-icons/fa";
import type { BiographyLocale, BiographyLocaleContent } from "@/data/biographyData";
import { BIOGRAPHY_CONFIG, VERIFIED_BIOGRAPHY_IDENTITY } from "@/data/biographyData";
import { BeginJourneyButton, DocumentaryControlRail } from "./BiographyControls";

interface BiographyDocumentProps {
  content: BiographyLocaleContent;
  locale: BiographyLocale;
}

export default function BiographyDocument({ content, locale }: BiographyDocumentProps) {
  const isHindi = locale === "hi";
  const pageUrl = content.meta.canonical;
  const { siteUrl } = BIOGRAPHY_CONFIG;
  const visibleChapters = content.chapters;

  // Validated Structured Data (Person, ProfilePage, WebSite, BreadcrumbList, FAQPage)
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: "Raj Mehra",
        alternateName: ["Raj Dehariya", "Raaz Mehra"],
        jobTitle: "Software Engineer",
        description: content.aeoBlock.summary,
        url: `${siteUrl}/`,
        image: `${siteUrl}/images/raj-mehra-profile-square.webp`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Seoni",
          addressRegion: "Madhya Pradesh",
          addressCountry: "IN",
        },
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
          VERIFIED_BIOGRAPHY_IDENTITY.githubUrl,
          VERIFIED_BIOGRAPHY_IDENTITY.linkedinUrl,
          VERIFIED_BIOGRAPHY_IDENTITY.instagramUrl,
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: `${siteUrl}/`,
        image: `${siteUrl}/images/raj-mehra-profile-square.webp`,
        name: "Raj Mehra Portfolio",
        publisher: {
          "@id": `${siteUrl}/#person`,
        },
        inLanguage: isHindi ? "hi-IN" : "en-IN",
      },
      {
        "@type": "ProfilePage",
        "@id": `${pageUrl}#profilepage`,
        url: pageUrl,
        name: content.meta.title,
        description: content.meta.description,
        inLanguage: isHindi ? "hi-IN" : "en-IN",
        datePublished: BIOGRAPHY_CONFIG.datePublished,
        dateModified: BIOGRAPHY_CONFIG.dateModified,
        isPartOf: {
          "@id": `${siteUrl}/#website`,
        },
        mainEntity: {
          "@id": `${siteUrl}/#person`,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: content.breadcrumbHome,
            item: siteUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Biography",
            item: `${siteUrl}/biography`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: content.breadcrumbCurrent,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: content.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  const safeJsonLd = JSON.stringify(jsonLd).replace(/</g, "\\u003c");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd }}
      />

      <article lang={isHindi ? "hi" : "en"} className="relative min-h-screen overflow-hidden pb-28">
        {/* Subtle Cinematic Grain Layer */}
        <div className="pointer-events-none fixed inset-0 bio-film-grain opacity-70 z-0" aria-hidden="true" />

        {/* Ambient Warm Gold Spotlight */}
        <div
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[550px] rounded-full bg-[#D4AF37]/10 blur-[160px] z-0"
          aria-hidden="true"
        />

        {/* ======================================================
            1. FULL-SCREEN CINEMATIC DOCUMENTARY HERO
        ======================================================= */}
        <header className="relative z-10 min-h-[88vh] flex flex-col justify-between pt-28 sm:pt-36 pb-16 px-4 sm:px-6 border-b border-[#D4AF37]/15">
          <div className="max-w-6xl mx-auto w-full space-y-8 my-auto">
            {/* Breadcrumbs & Language Switcher Row */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <nav aria-label="Breadcrumb">
                <ol className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#B4AEA3]">
                  <li>
                    <Link href="/" className="hover:text-[#F3D06B] transition">
                      {content.breadcrumbHome}
                    </Link>
                  </li>
                  <li>/</li>
                  <li>
                    <Link href="/biography" className="hover:text-[#F3D06B] transition">
                      {isHindi ? "जीवनी" : "Biography"}
                    </Link>
                  </li>
                  <li>/</li>
                  <li className="text-[#F3D06B]" aria-current="page">
                    {content.breadcrumbCurrent}
                  </li>
                </ol>
              </nav>

              <div className="flex items-center gap-2">
                <Link
                  href="/biography/en"
                  hrefLang="en"
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition border ${
                    locale === "en"
                      ? "bg-[#D4AF37] text-[#0B0C0F] border-[#D4AF37] font-bold"
                      : "bg-[#13151B] text-[#B4AEA3] border-white/10 hover:border-[#D4AF37]/50 hover:text-[#F3EFE6]"
                  }`}
                >
                  English
                </Link>
                <Link
                  href="/biography/hi"
                  hrefLang="hi"
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition border ${
                    locale === "hi"
                      ? "bg-[#D4AF37] text-[#0B0C0F] border-[#D4AF37] font-bold"
                      : "bg-[#13151B] text-[#B4AEA3] border-white/10 hover:border-[#D4AF37]/50 hover:text-[#F3EFE6]"
                  }`}
                >
                  हिंदी
                </Link>
              </div>
            </div>

            {/* Eyebrow Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#13151B] border border-[#D4AF37]/30 text-xs font-mono uppercase tracking-[0.22em] text-[#F3D06B]">
              <FiFilm size={14} className="text-[#D4AF37]" />
              <span>{content.hero.eyebrow}</span>
            </div>

            {/* Descriptive Documentary H1 */}
            <div className="space-y-4 max-w-5xl">
              <h1 className="bio-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#F3EFE6] leading-[1.06]">
                {content.hero.title}
                {isHindi && (
                  <span className="block text-2xl sm:text-4xl font-semibold text-[#F3D06B] mt-3">
                    राज मेहरा की जीवनी — जीवन, शिक्षा और सॉफ्टवेयर इंजीनियरिंग का सफर
                  </span>
                )}
              </h1>

              <p
                className={`bio-serif text-2xl sm:text-3xl lg:text-4xl font-medium bio-gold-gradient leading-normal ${
                  isHindi ? "" : "italic"
                }`}
              >
                {content.hero.subtitle}
              </p>

              <p className="text-base sm:text-xl text-[#B4AEA3] max-w-3xl leading-relaxed pt-1">
                {content.hero.supportingLine}
              </p>
            </div>

            {/* Identity Strip */}
            <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-[#B4AEA3]">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#13151B] border border-white/10">
                <FiUserCheck size={14} className="text-[#D4AF37]" />
                <span>{VERIFIED_BIOGRAPHY_IDENTITY[locale].alternateLine}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#13151B] border border-white/10">
                <FiMapPin size={14} className="text-[#D4AF37]" />
                <span>{VERIFIED_BIOGRAPHY_IDENTITY[locale].hometown}</span>
              </span>
            </div>

            {/* Primary Documentary Actions */}
            <div className="flex flex-wrap items-center gap-4 pt-3">
              <BeginJourneyButton
                label={content.hero.ctaLabel}
                targetId="aeo-overview"
              />

              <Link
                href={content.hero.localeSwitchHref}
                className="inline-flex items-center gap-2 px-6 py-4 rounded-2xl bio-btn-outline text-sm font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D06B]"
              >
                <FiGlobe size={16} className="text-[#D4AF37]" />
                <span>{content.hero.localeSwitchLabel}</span>
              </Link>

              <a
                href={VERIFIED_BIOGRAPHY_IDENTITY.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-4 rounded-2xl bio-btn-outline text-sm text-[#B4AEA3] hover:text-[#F3EFE6]"
              >
                <FaGithub size={16} />
                <span>GitHub</span>
                <FiExternalLink size={13} />
              </a>
            </div>
          </div>

          {/* Publication Meta Footer inside Hero */}
          <div className="max-w-6xl mx-auto w-full pt-8 mt-10 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-[#7E786E]">
            <div className="flex items-center gap-2">
              <FiClock size={13} className="text-[#D4AF37]" />
              <span>
                {isHindi
                  ? `अंतिम अद्यतन: ${BIOGRAPHY_CONFIG.dateModified} • ${visibleChapters.length} अध्याय`
                  : `Last Updated: ${BIOGRAPHY_CONFIG.dateModified} • ${visibleChapters.length} Chapters`}
              </span>
            </div>
            <span>
              {VERIFIED_BIOGRAPHY_IDENTITY[locale].profession}
            </span>
          </div>
        </header>

        {/* ======================================================
            2. AEO OVERVIEW + VERIFIED IDENTITY RECORD + CHAPTER TOC
        ======================================================= */}
        <section
          id="aeo-overview"
          className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 space-y-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Concise Answer-First Block (AEO/GEO) */}
            <div className="lg:col-span-7 bio-card rounded-3xl p-7 sm:p-10 space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#D4AF37]">
                <FiCompass size={14} />
                <span>{isHindi ? "त्वरित परिचय एवं तथ्य" : "Authoritative Identity Summary"}</span>
              </div>

              <h2 className="bio-serif text-3xl sm:text-4xl font-bold text-[#F3EFE6]">
                {content.aeoBlock.heading}
              </h2>

              <p className="text-sm sm:text-base text-[#EAE6DF] leading-relaxed">
                {content.aeoBlock.summary}
              </p>

              {/* Horizontal Chapter Jump Pills (Static Crawlable Table of Contents) */}
              <div className="pt-4 border-t border-white/10 space-y-3">
                <h3 className="text-xs font-mono uppercase tracking-widest text-[#D4AF37]">
                  {content.tocTitle}
                </h3>
                <nav aria-label={content.tocTitle}>
                  <ol className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {visibleChapters.map((ch) => (
                      <li key={ch.id}>
                        <a
                          href={`#${ch.id}`}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-[#0B0C0F]/70 border border-white/5 text-xs text-[#B4AEA3] hover:text-[#F3D06B] hover:border-[#D4AF37]/40 transition"
                        >
                          <span className="font-mono text-[#D4AF37] shrink-0">
                            {String(ch.number).padStart(2, "0")}.
                          </span>
                          <span className="truncate">{ch.title}</span>
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              </div>
            </div>

            {/* Verified Identity Facts Sheet */}
            <aside className="lg:col-span-5 bio-card rounded-3xl p-7 sm:p-8 border border-[#D4AF37]/25 space-y-5">
              <h2 className="bio-serif text-2xl font-bold text-[#F3D06B] border-b border-white/10 pb-3">
                {content.aeoBlock.factsTitle}
              </h2>
              <dl className="space-y-3.5 text-xs sm:text-sm">
                {content.aeoBlock.facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex flex-col gap-0.5 pb-2.5 border-b border-white/5 last:border-b-0 last:pb-0"
                  >
                    <dt className="text-[11px] font-mono uppercase tracking-wider text-[#7E786E]">
                      {fact.label}
                    </dt>
                    <dd className="text-[#F3EFE6] font-medium">
                      {fact.label === "GitHub" || fact.label.includes("गिटहब") ? (
                        <a
                          href={VERIFIED_BIOGRAPHY_IDENTITY.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#F3D06B] hover:underline inline-flex items-center gap-1"
                        >
                          <span>{fact.value}</span>
                          <FiExternalLink size={12} />
                        </a>
                      ) : (
                        fact.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </section>

        {/* ======================================================
            3. VERTICAL LIFE TIMELINE RIBBON
        ======================================================= */}
        <section className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pb-16">
          <div className="bio-card rounded-3xl p-6 sm:p-8 space-y-6">
            <h2 className="bio-serif text-2xl sm:text-3xl font-bold text-[#F3EFE6]">
              {content.timelineTitle}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {visibleChapters.map((ch) => (
                <a
                  key={ch.id}
                  href={`#${ch.id}`}
                  className="p-3.5 rounded-2xl bg-[#0B0C0F]/80 border border-white/5 hover:border-[#D4AF37]/45 transition group block space-y-1"
                >
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#D4AF37] block">
                    {String(ch.number).padStart(2, "0")} • {ch.timelineLabel}
                  </span>
                  <span className="text-xs font-semibold text-[#EAE6DF] group-hover:text-[#F3D06B] line-clamp-2 transition">
                    {ch.title}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ======================================================
            4. FULL DOCUMENTARY CHAPTERS (ALTERNATING LAYOUT)
        ======================================================= */}
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 space-y-24 sm:space-y-32 py-8">
          {visibleChapters.map((chapter, idx) => {
            const imageFirstOnDesktop = idx % 2 === 1;
            const prevCh = idx > 0 ? visibleChapters[idx - 1] : null;
            const nextCh = idx < visibleChapters.length - 1 ? visibleChapters[idx + 1] : null;

            return (
              <section
                key={chapter.id}
                id={chapter.id}
                aria-labelledby={`${chapter.id}-heading`}
                className="scroll-mt-24 pt-12 border-t border-white/10 space-y-10"
              >
                {/* Chapter Header */}
                <div className="max-w-3xl space-y-2.5">
                  <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.22em] text-[#D4AF37]">
                    <span>{chapter.displayCode}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                    <span className="text-[#B4AEA3]">{chapter.timelineLabel}</span>
                  </div>

                  <h2
                    id={`${chapter.id}-heading`}
                    className="bio-serif text-3xl sm:text-5xl font-bold text-[#F3EFE6] leading-tight"
                  >
                    {chapter.title}
                  </h2>

                  <p className="text-sm sm:text-base font-medium text-[#D4AF37]/90">
                    {chapter.subtitle}
                  </p>
                </div>

                {/* Alternating Narrative & Documentary Visual Plate */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                  {/* Narrative Column */}
                  <div
                    className={`lg:col-span-6 space-y-5 ${
                      imageFirstOnDesktop ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    {chapter.paragraphs.map((para, pIdx) => (
                      <p
                        key={pIdx}
                        className="text-sm sm:text-base text-[#EAE6DF] leading-[1.8]"
                      >
                        {para}
                      </p>
                    ))}

                    {/* Bullet List (Games, Schooling, School Problems, Beliefs) */}
                    {chapter.bullets && chapter.bullets.length > 0 && (
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                        {chapter.bullets.map((bullet, bIdx) => (
                          <li
                            key={bIdx}
                            className="p-3 rounded-xl bg-[#13151B] border border-white/5 text-xs sm:text-sm text-[#F3EFE6] flex items-start gap-2.5"
                          >
                            <FiCheck className="text-[#D4AF37] mt-0.5 shrink-0" size={14} />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Signature Classroom Conversation Highlight (Chapter 3) */}
                    {chapter.dialogueHighlight && (
                      <div className="p-6 rounded-2xl bg-[#13151B] border border-[#D4AF37]/35 space-y-3">
                        <span className="text-xs font-mono uppercase tracking-widest text-[#F3D06B] block">
                          {chapter.dialogueHighlight.label}
                        </span>
                        <div className="space-y-3">
                          {chapter.dialogueHighlight.exchanges.map((ex, eIdx) => (
                            <div
                              key={eIdx}
                              className="pl-3.5 border-l-2 border-[#D4AF37]/50 space-y-0.5"
                            >
                              <span className="text-[11px] font-mono uppercase text-[#D4AF37] block">
                                {ex.speaker}
                              </span>
                              <p className="text-sm text-[#F3EFE6] leading-relaxed">
                                {ex.text}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Pull Quote */}
                    {chapter.pullQuote && (
                      <blockquote className="p-5 sm:p-6 rounded-2xl bg-[#D4AF37]/8 border-l-4 border-[#D4AF37] bio-serif text-xl sm:text-2xl italic text-[#F3D06B] leading-snug">
                        {chapter.pullQuote}
                      </blockquote>
                    )}

                    {/* Transparency Disclosure Note (e.g., Chapter 4 unconfirmed stack) */}
                    {chapter.noteDisclosure && (
                      <div className="p-4 rounded-xl bg-[#13151B] border border-white/10 text-xs text-[#B4AEA3] flex items-start gap-2.5 leading-relaxed">
                        <FiInfo size={15} className="text-[#D4AF37] mt-0.5 shrink-0" />
                        <span>{chapter.noteDisclosure}</span>
                      </div>
                    )}
                  </div>

                  {/* Documentary Visual Column */}
                  <div
                    className={`lg:col-span-6 ${
                      imageFirstOnDesktop ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <figure className="bio-card rounded-3xl overflow-hidden border border-[#D4AF37]/25">
                      {/* 16:9 on Desktop, 4:3 crop-friendly on small screens */}
                      <div className="relative aspect-[4/3] sm:aspect-video w-full bg-[#090A0D] overflow-hidden">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={chapter.visual.src}
                          alt={chapter.visual.alt}
                          width={1600}
                          height={900}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover"
                        />

                        {chapter.visual.isIllustrativeAi && (
                          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#0B0C0F]/85 border border-[#D4AF37]/40 text-[10px] font-mono uppercase tracking-wider text-[#F3D06B]">
                            Illustrative AI visual
                          </span>
                        )}
                      </div>

                      <figcaption className="px-5 py-3.5 text-xs text-[#B4AEA3] border-t border-white/5 leading-relaxed">
                        {chapter.visual.caption}
                      </figcaption>
                    </figure>
                  </div>
                </div>

                {/* Chapter 7 Separate Project Visual Cards */}
                {chapter.projectCards && chapter.projectCards.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                    {chapter.projectCards.map((card) => (
                      <div
                        key={card.id}
                        className="bio-card rounded-3xl overflow-hidden flex flex-col justify-between"
                      >
                        <div>
                          <div className="relative aspect-[16/9] w-full bg-[#090A0D] border-b border-white/10">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={card.image}
                              alt={card.imageAlt}
                              width={1600}
                              height={900}
                              loading="lazy"
                              decoding="async"
                              className="w-full h-full object-cover object-top"
                            />
                            <span
                              className={`absolute top-3 left-3 px-2.5 py-1 rounded-md text-[10px] font-mono uppercase tracking-wider border ${
                                card.isActualScreenshot
                                  ? "bg-emerald-950/90 border-emerald-400/50 text-emerald-300"
                                  : "bg-[#0B0C0F]/90 border-[#D4AF37]/40 text-[#F3D06B]"
                              }`}
                            >
                              {card.visualBadge}
                            </span>
                          </div>

                          <div className="p-6 space-y-2.5">
                            <span className="text-[11px] font-mono text-[#D4AF37] block">
                              {card.roleOrType}
                            </span>
                            <h3 className="bio-serif text-2xl font-bold text-[#F3EFE6]">
                              {card.name}
                            </h3>
                            <p className="text-xs sm:text-sm text-[#B4AEA3] leading-relaxed">
                              {card.description}
                            </p>
                          </div>
                        </div>

                        <div className="px-6 py-4 border-t border-white/5 flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="text-[11px] text-[#7E786E]">
                            {card.verificationNote}
                          </span>
                          {card.portfolioSlug && (
                            <Link
                              href={`/projects/${card.portfolioSlug}`}
                              className="inline-flex items-center gap-1 text-[#F3D06B] hover:underline font-medium shrink-0"
                            >
                              <span>{isHindi ? "प्रोजेक्ट विवरण" : "View Case Study"}</span>
                              <FiArrowUpRight size={13} />
                            </Link>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Chapter-to-Chapter Prev/Next Documentary Navigation */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 text-xs font-mono">
                  {prevCh ? (
                    <a
                      href={`#${prevCh.id}`}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bio-btn-outline text-[#B4AEA3] hover:text-[#F3D06B]"
                    >
                      <FiArrowLeft size={13} />
                      <span>
                        {content.navLabels.previousChapter}: {prevCh.title}
                      </span>
                    </a>
                  ) : (
                    <div />
                  )}

                  {nextCh && (
                    <a
                      href={`#${nextCh.id}`}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bio-btn-outline text-[#F3D06B] ml-auto"
                    >
                      <span>
                        {content.navLabels.nextChapter}: {nextCh.title}
                      </span>
                      <FiArrowRight size={13} />
                    </a>
                  )}
                </div>
              </section>
            );
          })}
        </div>

        {/* ======================================================
            5. CLOSING CINEMATIC SIGNATURE
        ======================================================= */}
        <section className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-16">
          <div className="bio-card rounded-3xl p-8 sm:p-14 border border-[#D4AF37]/35 text-center space-y-6">
            <blockquote className="bio-serif text-2xl sm:text-4xl font-semibold text-[#F3EFE6] italic leading-relaxed">
              &ldquo;{content.closing.quote}&rdquo;
            </blockquote>

            <div className="pt-6 border-t border-white/10 space-y-1.5">
              <p className="bio-serif text-2xl sm:text-3xl font-bold text-[#F3D06B]">
                {content.closing.name}
              </p>
              <p className="text-xs sm:text-sm text-[#EAE6DF]">
                {content.closing.alternateNames}
              </p>
              <p className="text-xs font-mono text-[#B4AEA3] uppercase tracking-wider">
                {content.closing.profession}
              </p>
            </div>
          </div>
        </section>

        {/* ======================================================
            6. VISIBLE AEO FAQ SECTION (10 GROUNDED QUESTIONS)
        ======================================================= */}
        <section
          id="biography-faq"
          aria-labelledby="faq-heading"
          className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-8"
        >
          <div className="max-w-3xl space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#D4AF37]">
              <FiHelpCircle size={14} />
              <span>ANSWER ENGINE OPTIMIZATION // FAQ</span>
            </div>
            <h2 id="faq-heading" className="bio-serif text-3xl sm:text-4xl font-bold text-[#F3EFE6]">
              {content.faqHeading}
            </h2>
            <p className="text-sm sm:text-base text-[#B4AEA3]">
              {content.faqSubheading}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {content.faqs.map((item, idx) => (
              <div
                key={idx}
                className="bio-card rounded-2xl p-6 space-y-2 border border-white/10"
              >
                <h3 className="text-base font-bold text-[#F3D06B] leading-snug">
                  {String(idx + 1).padStart(2, "0")}. {item.question}
                </h3>
                <p className="text-xs sm:text-sm text-[#EAE6DF] leading-relaxed">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ======================================================
            7. CRAWLABLE INTERNAL PORTFOLIO LINKS
        ======================================================= */}
        <section className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-8">
          <div className="bio-card rounded-3xl p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <span className="text-xs font-mono uppercase tracking-widest text-[#D4AF37] block">
                {isHindi ? "आगे एक्सप्लोर करें" : "INTERNAL NAVIGATION"}
              </span>
              <h2 className="bio-serif text-2xl sm:text-3xl font-bold text-[#F3EFE6]">
                {content.navLabels.explorePortfolioTitle}
              </h2>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {content.navLabels.links.map((navLink) => (
                <Link
                  key={navLink.href}
                  href={navLink.href}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bio-btn-outline text-xs font-medium"
                >
                  <span>{navLink.label}</span>
                  <FiArrowUpRight size={13} className="text-[#D4AF37]" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Persistent Floating Progress & Chapter Jump Rail */}
        <DocumentaryControlRail
          chapters={visibleChapters}
          tocTitle={content.tocTitle}
          chapterPrefix={content.navLabels.chapterPrefix}
          localeSwitchLabel={content.hero.localeSwitchLabel}
          localeSwitchHref={content.hero.localeSwitchHref}
        />
      </article>
    </>
  );
}
