// app/biography/en/page.tsx
import type { Metadata } from "next";
import BiographyDocument from "@/components/biography/BiographyDocument";
import { BIOGRAPHY_CONFIG, getBiographyContent } from "@/data/biographyData";

const content = getBiographyContent("en");
const { siteUrl } = BIOGRAPHY_CONFIG;

export const metadata: Metadata = {
  title: {
    absolute: content.meta.title,
  },
  description: content.meta.description,
  keywords: content.meta.keywords,
  authors: [{ name: "Raj Mehra", url: siteUrl }],
  creator: "Raj Mehra",
  publisher: "Raj Mehra",
  alternates: {
    canonical: `${siteUrl}/biography/en`,
    languages: {
      "en": `${siteUrl}/biography/en`,
      "en-IN": `${siteUrl}/biography/en`,
      "hi": `${siteUrl}/biography/hi`,
      "hi-IN": `${siteUrl}/biography/hi`,
      "x-default": `${siteUrl}/biography/en`,
    },
  },
  openGraph: {
    title: content.meta.title,
    description: content.meta.description,
    url: `${siteUrl}/biography/en`,
    siteName: "Raj Mehra Portfolio",
    locale: "en_IN",
    alternateLocale: ["hi_IN"],
    type: "profile",
    images: [
      {
        url: "/images/raj-mehra-profile-square.webp",
        width: 800,
        height: 800,
        alt: "Raj Mehra (Raj Dehariya / Raaz Mehra) — Software Engineer Biography",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: content.meta.title,
    description: content.meta.description,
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

export default function EnglishBiographyPage() {
  const freshContent = getBiographyContent("en");
  return <BiographyDocument content={freshContent} locale="en" />;
}
