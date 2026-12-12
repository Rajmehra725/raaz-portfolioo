// data/galleryData.ts
// Client- & Server-safe types, manifest loader, categories, and grounded AEO content for Raaz Mehra Photo Gallery.

import manifestJson from "./galleryManifest.json";

export type GalleryCategory = "Portraits" | "Personal Moments" | "Travel & Places";

export interface GalleryPhoto {
  id: string;
  slug: string;
  originalFilename: string;
  originalSrc: string;
  originalExtension: string;
  declaredMime: string;
  actualMagicFormat: string;
  webpSrc: string;
  thumbWebpSrc: string;
  jpegFallbackSrc: string;
  width: number;
  height: number;
  thumbWidth: number;
  thumbHeight: number;
  aspectRatio: number;
  aspectLabel: string;
  orientation: "portrait" | "landscape" | "square";
  focalY: number;
  category: GalleryCategory;
  featured: boolean;
  title: string;
  alt: string;
  caption: string;
  sha256Prefix: string;
}

export interface GallerySummary {
  totalFilesScanned: number;
  uniqueImages: number;
  duplicateFilesDetected: { file: string; duplicateOf: string; sha256: string }[];
  nearDuplicatesDetected: { fileA: string; fileB: string; hammingDistance: number }[];
  formatsByExtension: Record<string, number>;
  formatsByMagic: Record<string, number>;
  orientations: {
    portrait: number;
    landscape: number;
    square: number;
  };
}

export interface GalleryManifest {
  generatedNote: string;
  summary: GallerySummary;
  items: GalleryPhoto[];
}

export const GALLERY_SITE_URL = "https://theraazprofile.vercel.app";

export const GALLERY_AEO_INTRO =
  "Raaz Mehra, also known as Raj Mehra and Raj Dehariya, is a Software Engineer from Madhya Pradesh. This gallery showcases his personal photographs, portraits and selected memories.";

export const GALLERY_FAQS = [
  {
    question: "Who is Raaz Mehra?",
    answer:
      "Raaz Mehra (born Raj Mehra, also known as Raj Dehariya) is a Software Engineer, Full Stack Developer, and App Developer from Seoni district, Madhya Pradesh, India. He completed his B.Tech in Computer Science and Engineering at AKS University, Satna.",
  },
  {
    question: "Are Raaz Mehra and Raj Mehra the same person?",
    answer:
      "Yes. Raaz Mehra, Raj Mehra, and Raj Dehariya all refer to the exact same real individual. Raaz Mehra is his commonly used professional and personal identity alongside his primary name Raj Mehra.",
  },
  {
    question: "Where can I find Raaz Mehra's photos?",
    answer:
      "Verified personal photographs, portraits, and selected moments of Raaz Mehra are hosted directly on his official portfolio website gallery at theraazprofile.vercel.app/gallery.",
  },
  {
    question: "Where is the official photo gallery of Raj Mehra?",
    answer:
      "The official photo gallery of Raj Mehra (Raaz Mehra) is located at https://theraazprofile.vercel.app/gallery, integrated directly with his portfolio, project case studies, and official biography.",
  },
];

export const VERIFIED_GALLERY_SAME_AS = [
  "https://github.com/Rajmehra725",
  "https://www.linkedin.com/in/raj-mehra-181a80233/",
  "https://www.instagram.com/itzzzme_raazzz/",
];

export function getGalleryItemsFromManifest(): GalleryPhoto[] {
  const manifest = manifestJson as GalleryManifest;
  return manifest.items;
}

export function getFeaturedGalleryItems(items: GalleryPhoto[] = getGalleryItemsFromManifest()): GalleryPhoto[] {
  const featured = items.filter((item) => item.featured);
  return featured.length > 0 ? featured : items.slice(0, 6);
}

export function getAvailableCategories(items: GalleryPhoto[]): { name: "All Photos" | GalleryCategory; count: number }[] {
  const orderedCategories: GalleryCategory[] = ["Portraits", "Personal Moments", "Travel & Places"];
  const result: { name: "All Photos" | GalleryCategory; count: number }[] = [
    { name: "All Photos", count: items.length },
  ];

  for (const cat of orderedCategories) {
    const count = items.filter((item) => item.category === cat).length;
    if (count > 0) {
      result.push({ name: cat, count });
    }
  }

  return result;
}
