// app/gallery/page.tsx
import type { Metadata } from "next";
import { getScannedGalleryItems } from "@/lib/galleryScanner";
import {
  GALLERY_AEO_INTRO,
  GALLERY_FAQS,
  GALLERY_SITE_URL,
  VERIFIED_GALLERY_SAME_AS,
} from "@/data/galleryData";
import AppleGalleryExperience from "@/components/gallery/AppleGalleryExperience";

const PAGE_URL = `${GALLERY_SITE_URL}/gallery`;
const PAGE_TITLE = "Raaz Mehra Photos & Gallery | Raj Mehra";
const PAGE_DESCRIPTION =
  "Explore the official photo gallery of Raaz Mehra, also known as Raj Mehra and Raj Dehariya. View personal portraits, photographs and memorable moments.";

export const metadata: Metadata = {
  title: {
    absolute: PAGE_TITLE,
  },
  description: PAGE_DESCRIPTION,
  keywords: [
    "Raaz Mehra photos",
    "Raj Mehra photo gallery",
    "Raaz Mehra gallery",
    "Raj Mehra",
    "Raj Dehariya",
    "Raj Mehra Software Engineer photos",
    "Raaz Mehra portraits",
  ],
  authors: [{ name: "Raj Mehra", url: GALLERY_SITE_URL }],
  creator: "Raj Mehra (Raaz Mehra)",
  publisher: "Raj Mehra (Raaz Mehra)",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    siteName: "Raj Mehra (Raaz Mehra) Portfolio",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/gallery-optimized/raaz-mehra-mirror-portrait.jpg",
        width: 691,
        height: 1536,
        alt: "Raaz Mehra (Raj Mehra) official portrait from personal photo gallery",
      },
      {
        url: "/images/gallery-optimized/raaz-mehra-dream-code-build-grow-portrait.jpg",
        width: 1152,
        height: 1536,
        alt: "Raaz Mehra developer portrait beside Dream Code Build Grow display",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ["/images/gallery-optimized/raaz-mehra-dream-code-build-grow-portrait.jpg"],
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

export default function GalleryPage() {
  const photos = getScannedGalleryItems();

  const imageObjects = photos.map((photo, index) => ({
    "@type": "ImageObject",
    "@id": `${PAGE_URL}#${photo.slug}`,
    name: photo.title,
    description: photo.alt,
    caption: photo.caption,
    contentUrl: `${GALLERY_SITE_URL}${photo.jpegFallbackSrc}`,
    thumbnailUrl: `${GALLERY_SITE_URL}${photo.thumbWebpSrc}`,
    encodingFormat: "image/jpeg",
    width: photo.width,
    height: photo.height,
    representativeOfPage: index === 0,
    author: {
      "@id": `${GALLERY_SITE_URL}/#person`,
    },
  }));

  const primaryImageUrl =
    photos[0] !== undefined
      ? `${GALLERY_SITE_URL}${photos[0].jpegFallbackSrc}`
      : `${GALLERY_SITE_URL}/images/raj-mehra-profile-square.webp`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${GALLERY_SITE_URL}/#person`,
        name: "Raj Mehra",
        alternateName: ["Raaz Mehra", "Raj Dehariya"],
        jobTitle: "Software Engineer",
        description: GALLERY_AEO_INTRO,
        url: `${GALLERY_SITE_URL}/`,
        image: `${GALLERY_SITE_URL}/images/raj-mehra-profile-square.webp`,
        sameAs: VERIFIED_GALLERY_SAME_AS,
      },
      {
        "@type": "WebSite",
        "@id": `${GALLERY_SITE_URL}/#website`,
        url: `${GALLERY_SITE_URL}/`,
        name: "Raj Mehra (Raaz Mehra) Portfolio",
        publisher: {
          "@id": `${GALLERY_SITE_URL}/#person`,
        },
      },
      {
        "@type": "WebPage",
        "@id": `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: PAGE_TITLE,
        description: PAGE_DESCRIPTION,
        isPartOf: {
          "@id": `${GALLERY_SITE_URL}/#website`,
        },
        about: {
          "@id": `${GALLERY_SITE_URL}/#person`,
        },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: primaryImageUrl,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: GALLERY_SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Photo Gallery",
            item: PAGE_URL,
          },
        ],
      },
      {
        "@type": "ImageGallery",
        "@id": `${PAGE_URL}#imagegallery`,
        name: "Raaz Mehra — Official Photo Gallery",
        description: PAGE_DESCRIPTION,
        url: PAGE_URL,
        author: {
          "@id": `${GALLERY_SITE_URL}/#person`,
        },
        about: {
          "@id": `${GALLERY_SITE_URL}/#person`,
        },
        image: imageObjects,
      },
      {
        "@type": "FAQPage",
        mainEntity: GALLERY_FAQS.map((faq) => ({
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
      <AppleGalleryExperience photos={photos} />
    </>
  );
}
