// app/robots.ts
import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
      {
        userAgent: [
          "Googlebot",
          "Bingbot",
          "Applebot",
          "OAI-SearchBot",
          "PerplexityBot",
          "ClaudeBot",
          "ChatGPT-User",
        ],
        allow: "/",
      },
    ],
    sitemap: [
      "https://theraazprofile.vercel.app/sitemap.xml",
      "https://theraazprofile.vercel.app/image-sitemap.xml",
    ],
  };
}
