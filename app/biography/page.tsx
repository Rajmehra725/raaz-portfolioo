// app/biography/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { FiArrowRight, FiBookOpen, FiFilm, FiGlobe, FiMapPin } from "react-icons/fi";
import { FaGithub } from "react-icons/fa";
import { BIOGRAPHY_CONFIG, VERIFIED_BIOGRAPHY_IDENTITY } from "@/data/biographyData";
import LanguageLandingHelper from "@/components/biography/LanguageLandingHelper";

const { siteUrl } = BIOGRAPHY_CONFIG;

export const metadata: Metadata = {
  title: {
    absolute: "The Story of Raj Mehra — Bilingual Official Biography (English & हिंदी)",
  },
  description:
    "Explore the official cinematic bilingual biography of Raj Mehra (also known as Raj Dehariya and Raaz Mehra) in English and Hindi — from Bakodi village, Seoni district to B.Tech CSE and software engineering.",
  keywords: [
    "Raj Mehra",
    "Raj Dehariya",
    "Raaz Mehra",
    "The Story of Raj Mehra",
    "Raj Mehra biography",
    "राज मेहरा की जीवनी",
    "राज देहरिया",
    "Seoni Software Engineer",
  ],
  alternates: {
    canonical: `${siteUrl}/biography`,
    languages: {
      "en": `${siteUrl}/biography/en`,
      "en-IN": `${siteUrl}/biography/en`,
      "hi": `${siteUrl}/biography/hi`,
      "hi-IN": `${siteUrl}/biography/hi`,
      "x-default": `${siteUrl}/biography/en`,
    },
  },
  openGraph: {
    title: "The Story of Raj Mehra — Bilingual Documentary Biography",
    description:
      "Read the complete verified story of Raj Mehra (Raj Dehariya / Raaz Mehra) in English and natural Hindi.",
    url: `${siteUrl}/biography`,
    siteName: "Raj Mehra Portfolio",
    type: "profile",
    images: [
      {
        url: "/images/raj-mehra-profile-square.webp",
        width: 800,
        height: 800,
        alt: "Raj Mehra (Raj Dehariya / Raaz Mehra)",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Story of Raj Mehra — Bilingual Official Biography",
    description:
      "Read the complete verified story of Raj Mehra (Raj Dehariya / Raaz Mehra) in English and Hindi.",
    images: ["/images/raj-mehra-profile-landscape.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function BiographyLandingPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: "Raj Mehra",
        alternateName: ["Raj Dehariya", "Raaz Mehra"],
        jobTitle: "Software Engineer",
        url: `${siteUrl}/`,
        image: `${siteUrl}/images/raj-mehra-profile-square.webp`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Seoni",
          addressRegion: "Madhya Pradesh",
          addressCountry: "IN",
        },
        sameAs: [
          VERIFIED_BIOGRAPHY_IDENTITY.githubUrl,
          VERIFIED_BIOGRAPHY_IDENTITY.linkedinUrl,
          VERIFIED_BIOGRAPHY_IDENTITY.instagramUrl,
        ],
      },
      {
        "@type": "ProfilePage",
        "@id": `${siteUrl}/biography#profilepage`,
        url: `${siteUrl}/biography`,
        name: "The Story of Raj Mehra — Bilingual Official Biography",
        isPartOf: { "@id": `${siteUrl}/#website` },
        mainEntity: { "@id": `${siteUrl}/#person` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Biography", item: `${siteUrl}/biography` },
        ],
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

      <main className="relative min-h-screen overflow-hidden pt-28 sm:pt-36 pb-24 px-4 sm:px-6">
        <div className="pointer-events-none fixed inset-0 bio-film-grain opacity-70 z-0" aria-hidden="true" />
        <div
          className="pointer-events-none absolute top-16 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full bg-[#D4AF37]/10 blur-[150px] z-0"
          aria-hidden="true"
        />

        <div className="max-w-5xl mx-auto relative z-10 space-y-12">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-xs font-mono text-[#B4AEA3]">
              <li>
                <Link href="/" className="hover:text-[#F3D06B] transition">
                  Home
                </Link>
              </li>
              <li>/</li>
              <li className="text-[#F3D06B]" aria-current="page">
                Biography
              </li>
            </ol>
          </nav>

          {/* Documentary Heading */}
          <header className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#13151B] border border-[#D4AF37]/30 text-xs font-mono uppercase tracking-[0.22em] text-[#F3D06B]">
              <FiFilm size={14} className="text-[#D4AF37]" />
              <span>BILINGUAL DOCUMENTARY EDITION</span>
            </div>

            <h1 className="bio-serif text-4xl sm:text-6xl font-bold text-[#F3EFE6] leading-tight">
              THE STORY OF <span className="bio-gold-gradient">RAJ MEHRA</span>
            </h1>

            <p className="bio-serif text-xl sm:text-3xl italic text-[#F3D06B]">
              From Bakodi to the World of Technology — The Journey of a Dreamer, Creator &amp; Software Engineer
            </p>

            <p className="text-sm sm:text-base text-[#B4AEA3] max-w-3xl leading-relaxed">
              Official biography connecting Raj Mehra, Raj Dehariya, and Raaz Mehra — born in Seoni district, Madhya Pradesh, raised in Bakodi village, B.Tech CSE graduate from AKS University Satna, and Software Engineer building web and mobile solutions. Choose your preferred language edition below.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <LanguageLandingHelper />
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#7E786E]">
                <FiMapPin size={13} className="text-[#D4AF37]" />
                <span>Bakodi • Seoni, Madhya Pradesh, India</span>
              </span>
            </div>
          </header>

          {/* Dual Language Edition Launch Cards */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6" aria-label="Language Editions">
            <Link
              href="/biography/en"
              hrefLang="en"
              className="bio-card rounded-3xl p-8 border border-[#D4AF37]/30 hover:border-[#F3D06B] transition group flex flex-col justify-between space-y-6"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4AF37]/15 text-[#F3D06B] text-xs font-mono">
                    <FiGlobe size={12} />
                    <span>ENGLISH EDITION</span>
                  </span>
                  <FiBookOpen size={18} className="text-[#D4AF37]" />
                </div>

                <h2 className="bio-serif text-3xl font-bold text-[#F3EFE6] group-hover:text-[#F3D06B] transition">
                  The Story of Raj Mehra
                </h2>

                <p className="text-sm text-[#B4AEA3] leading-relaxed">
                  Complete documentary biography in polished English — from Bakodi childhood games and school days to AKS University, Sunflower Public School (DeepEdu inspiration), Star News Networks, and future vision.
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-bold text-[#F3D06B]">
                <span>Begin English Edition</span>
                <FiArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            <Link
              href="/biography/hi"
              hrefLang="hi"
              lang="hi"
              className="bio-card rounded-3xl p-8 border border-[#D4AF37]/30 hover:border-[#F3D06B] transition group flex flex-col justify-between space-y-6"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4AF37]/15 text-[#F3D06B] text-xs font-mono">
                    <FiGlobe size={12} />
                    <span>हिंदी संस्करण • HINDI</span>
                  </span>
                  <FiBookOpen size={18} className="text-[#D4AF37]" />
                </div>

                <h2 className="bio-serif text-3xl font-bold text-[#F3EFE6] group-hover:text-[#F3D06B] transition">
                  राज मेहरा की जीवनी
                </h2>

                <p className="text-sm text-[#B4AEA3] leading-relaxed">
                  बकोडी गाँव से तकनीक की दुनिया तक की सच्ची कहानी — बचपन, &ldquo;सर, हैकर&rdquo; वाला किस्सा, AKS विश्वविद्यालय सतना से B.Tech CSE, शिक्षण अनुभव और सॉफ्टवेयर इंजीनियर बनने का सफर सहज हिंदी में।
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-bold text-[#F3D06B]">
                <span>हिंदी में जीवनी पढ़ें</span>
                <FiArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          </section>

          {/* Verified External & Portfolio Links */}
          <footer className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-[#B4AEA3]">
            <div className="flex flex-wrap items-center gap-3">
              <Link href="/about-raj-mehra" className="hover:text-[#F3D06B] transition">
                About
              </Link>
              <span>•</span>
              <Link href="/projects" className="hover:text-[#F3D06B] transition">
                Projects
              </Link>
              <span>•</span>
              <Link href="/services" className="hover:text-[#F3D06B] transition">
                Services
              </Link>
              <span>•</span>
              <Link href="/gallery" className="hover:text-[#F3D06B] transition">
                Photo Gallery
              </Link>
              <span>•</span>
              <Link href="/contact" className="hover:text-[#F3D06B] transition">
                Contact
              </Link>
            </div>

            <a
              href={VERIFIED_BIOGRAPHY_IDENTITY.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#F3D06B] hover:underline font-mono"
            >
              <FaGithub size={14} />
              <span>github.com/Rajmehra725</span>
            </a>
          </footer>
        </div>
      </main>
    </>
  );
}
