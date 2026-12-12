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

  const imageEntries = photos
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

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${escapeXml(`${GALLERY_SITE_URL}/gallery`)}</loc>
${imageEntries}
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
