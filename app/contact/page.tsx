// app/contact/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import ContactExperience from "@/components/ContactExperience";
import { PERSONAL_INFO } from "@/data/portfolioData";

export const metadata: Metadata = {
  title: "Contact Raj Mehra (Raaz Mehra) | Full Stack & App Developer",
  description:
    "Get in touch with Raj Mehra (Raaz Mehra) for website development, mobile application development, full stack engineering, or software consultation in Seoni, MP & worldwide.",
  alternates: {
    canonical: "https://theraazprofile.vercel.app/contact",
  },
  openGraph: {
    title: "Contact Raj Mehra (Raaz Mehra) — Full Stack Developer",
    description:
      "Direct communication via WhatsApp, email, or interactive project brief transmission.",
    url: "https://theraazprofile.vercel.app/contact",
    type: "website",
    images: [
      {
        url: "/images/raj-mehra-profile-landscape.webp",
        width: 1200,
        height: 630,
        alt: "Contact Raj Mehra (Raaz Mehra)",
      },
    ],
  },
};

export default function ContactPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        name: "Contact Raj Mehra (Raaz Mehra)",
        description: "Official contact hub and inquiry channel for Raj Mehra.",
        url: "https://theraazprofile.vercel.app/contact",
        mainEntity: {
          "@type": "Person",
          "@id": "https://theraazprofile.vercel.app/#person",
          name: "Raj Mehra",
          alternateName: "Raaz Mehra",
          email: PERSONAL_INFO.email,
          telephone: PERSONAL_INFO.phone,
          image: "https://theraazprofile.vercel.app/images/raj-mehra-profile-square.webp",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Seoni",
            addressRegion: "Madhya Pradesh",
            postalCode: "480661",
            addressCountry: "IN",
          },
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
            name: "Contact",
            item: "https://theraazprofile.vercel.app/contact",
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

      <main className="min-h-screen bg-[#05070D] text-[#F8FAFC] pt-24 sm:pt-28 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-2">
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-xs font-mono text-[#94A3B8]">
              <li>
                <Link href="/" className="hover:text-[#38BDF8] transition">
                  Home
                </Link>
              </li>
              <li>/</li>
              <li className="text-[#38BDF8]" aria-current="page">
                Contact & Enquiry
              </li>
            </ol>
          </nav>
        </div>

        <ContactExperience />
      </main>
    </>
  );
}
