// app/image-sitemap.xml/route.ts
import { NextResponse } from "next/server";
import { getScannedGalleryItems } from "@/lib/galleryScanner";
import { GALLERY_SITE_URL } from "@/data/galleryData";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const photos = getScannedGalleryItems();
  const seenUrls = new Set<string>();

  const galleryEntries = photos
    .map((photo) => {
      const imageUrl = `${GALLERY_SITE_URL}${photo.jpegFallbackSrc}`;
      if (seenUrls.has(imageUrl)) return "";
      seenUrls.add(imageUrl);

      return [
        "    <image:image>",
        `      <image:loc>${escapeXml(imageUrl)}</image:loc>`,
        `      <image:title>${escapeXml(photo.title)}</image:title>`,
        `      <image:caption>${escapeXml(photo.caption)}</image:caption>`,
        "    </image:image>",
      ].join("\n");
    })
    .filter(Boolean)
    .join("\n");

  const profileImages = [
    {
      loc: `${GALLERY_SITE_URL}/images/raj-mehra-profile-portrait.webp`,
      title: "Raj Mehra (Raaz Mehra) — Official Developer Portrait",
      caption:
        "Official portrait photograph of Raj Mehra (Raaz Mehra), Full Stack Developer and App Developer based in Seoni, Madhya Pradesh, India.",
    },
    {
      loc: `${GALLERY_SITE_URL}/images/raj-mehra-profile-square.webp`,
      title: "Raj Mehra (Raaz Mehra) — Square Identity Portrait",
      caption:
        "Square cropped profile image of Raj Mehra (Raaz Mehra) derived from his mirror reflection photograph.",
    },
    {
      loc: `${GALLERY_SITE_URL}/images/raj-mehra-profile-landscape.webp`,
      title: "Raj Mehra (Raaz Mehra) — Social & OpenGraph Profile Portrait",
      caption:
        "Widescreen profile portrait of Raj Mehra (Raaz Mehra), Full Stack & App Developer and M.Tech CSE (AI/ML Pursuing) scholar.",
    },
  ];

  const profileEntries = profileImages
    .map((img) =>
      [
        "    <image:image>",
        `      <image:loc>${escapeXml(img.loc)}</image:loc>`,
        `      <image:title>${escapeXml(img.title)}</image:title>`,
        `      <image:caption>${escapeXml(img.caption)}</image:caption>`,
        "    </image:image>",
      ].join("\n")
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${escapeXml(`${GALLERY_SITE_URL}/`)}</loc>
${profileEntries}
  </url>
  <url>
    <loc>${escapeXml(`${GALLERY_SITE_URL}/gallery`)}</loc>
${galleryEntries}
  </url>
</urlset>
`;

  return new NextResponse(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
