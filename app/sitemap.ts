// app/sitemap.ts
import { MetadataRoute } from "next";
import { VERIFIED_PROJECTS, BLOG_ARTICLES } from "@/data/portfolioData";
import { getScannedGalleryItems } from "@/lib/galleryScanner";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://theraazprofile.vercel.app";
  const lastModified = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: "daily",
      priority: 1.0,
      images: [
        `${baseUrl}/images/raj-mehra-profile-portrait.webp`,
        `${baseUrl}/images/raj-mehra-profile-square.webp`,
        `${baseUrl}/images/raj-mehra-profile-landscape.webp`,
      ],
    },
    {
      url: `${baseUrl}/gallery`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
      images: getScannedGalleryItems().map((item) => `${baseUrl}${item.jpegFallbackSrc}`),
    },
    {
      url: `${baseUrl}/biography`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.95,
      alternates: {
        languages: {
          en: `${baseUrl}/biography/en`,
          hi: `${baseUrl}/biography/hi`,
        },
      },
    },
    {
      url: `${baseUrl}/biography/en`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.95,
      alternates: {
        languages: {
          en: `${baseUrl}/biography/en`,
          hi: `${baseUrl}/biography/hi`,
        },
      },
    },
    {
      url: `${baseUrl}/biography/hi`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.95,
      alternates: {
        languages: {
          en: `${baseUrl}/biography/en`,
          hi: `${baseUrl}/biography/hi`,
        },
      },
    },
    {
      url: `${baseUrl}/software-development-seoni`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/about-raj-mehra`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
      images: [
        `${baseUrl}/images/raj-mehra-profile-portrait.webp`,
        `${baseUrl}/images/raj-mehra-profile-square.webp`,
      ],
    },
    {
      url: `${baseUrl}/services`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/web-development`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/app-development`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/full-stack-development`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/projects`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  // Dynamic project routes
  const projectRoutes: MetadataRoute.Sitemap = VERIFIED_PROJECTS.map((project) => ({
    url: `${baseUrl}/projects/${project.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  // Dynamic blog routes
  const blogRoutes: MetadataRoute.Sitemap = BLOG_ARTICLES.map((article) => ({
    url: `${baseUrl}/blog/${article.slug}`,
    lastModified: new Date(article.dateModified),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...projectRoutes, ...blogRoutes];
}
