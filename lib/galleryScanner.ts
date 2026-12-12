// lib/galleryScanner.ts
// Zero-dependency Server-side Auto-Scanner for public/images/gallery/
// Discovers every supported image file (.jpg, .jpeg, .png, .webp, .avif, .heic, .gif) dynamically,
// extracts real binary dimensions & magic formats, deduplicates via SHA-256,
// and enriches matched entries with pre-generated optimized WebP/JPEG derivatives.

import fs from "fs";
import path from "path";
import crypto from "crypto";
import type { GalleryCategory, GalleryPhoto } from "@/data/galleryData";
import manifestJson from "@/data/galleryManifest.json";

const GALLERY_PUBLIC_DIR = path.join(process.cwd(), "public", "images", "gallery");
const PUBLIC_ROOT_DIR = path.join(process.cwd(), "public");

const SUPPORTED_EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif", ".heic", ".gif"]);

const MIME_BY_EXT: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".heic": "image/heic",
  ".gif": "image/gif",
};

function computeGcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function detectMagicFormat(buf: Buffer): string {
  if (buf.length >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return "JPEG";
  }
  if (
    buf.length >= 8 &&
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47
  ) {
    return "PNG";
  }
  if (
    buf.length >= 12 &&
    buf.subarray(0, 4).toString("ascii") === "RIFF" &&
    buf.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    return "WEBP";
  }
  if (buf.length >= 6 && (buf.subarray(0, 6).toString("ascii") === "GIF87a" || buf.subarray(0, 6).toString("ascii") === "GIF89a")) {
    return "GIF";
  }
  if (buf.length >= 12 && buf.subarray(4, 8).toString("ascii") === "ftyp") {
    const brand = buf.subarray(8, 12).toString("ascii").toLowerCase();
    return brand.includes("avif") ? "AVIF" : "HEIF";
  }
  return "UNKNOWN";
}

function parseJpegDimensions(buf: Buffer): { width: number; height: number } | null {
  let offset = 2;
  while (offset + 4 < buf.length) {
    if (buf[offset] !== 0xff) {
      offset += 1;
      continue;
    }
    const marker = buf[offset + 1];
    // SOF0..SOF3, SOF5..SOF7, SOF9..SOF11, SOF13..SOF15
    const isSof =
      (marker >= 0xc0 && marker <= 0xc3) ||
      (marker >= 0xc5 && marker <= 0xc7) ||
      (marker >= 0xc9 && marker <= 0xcb) ||
      (marker >= 0xcd && marker <= 0xcf);
    if (isSof && offset + 9 <= buf.length) {
      const height = buf.readUInt16BE(offset + 5);
      const width = buf.readUInt16BE(offset + 7);
      if (width > 0 && height > 0) return { width, height };
    }
    if (marker === 0xd8 || marker === 0xd9 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
      offset += 2;
    } else {
      const segLen = buf.readUInt16BE(offset + 2);
      if (segLen < 2) break;
      offset += 2 + segLen;
    }
  }
  return null;
}

function parsePngDimensions(buf: Buffer): { width: number; height: number } | null {
  if (buf.length >= 24) {
    const width = buf.readUInt32BE(16);
    const height = buf.readUInt32BE(20);
    if (width > 0 && height > 0) return { width, height };
  }
  return null;
}

function parseGifDimensions(buf: Buffer): { width: number; height: number } | null {
  if (buf.length >= 10) {
    return {
      width: buf.readUInt16LE(6),
      height: buf.readUInt16LE(8),
    };
  }
  return null;
}

function parseWebpDimensions(buf: Buffer): { width: number; height: number } | null {
  if (buf.length < 30) return null;
  const chunk = buf.subarray(12, 16).toString("ascii");
  if (chunk === "VP8X" && buf.length >= 30) {
    const width = 1 + (buf[24] | (buf[25] << 8) | (buf[26] << 16));
    const height = 1 + (buf[27] | (buf[28] << 8) | (buf[29] << 16));
    return { width, height };
  }
  if (chunk === "VP8 " && buf.length >= 30) {
    const width = buf.readUInt16LE(26) & 0x3fff;
    const height = buf.readUInt16LE(28) & 0x3fff;
    return { width, height };
  }
  if (chunk === "VP8L" && buf.length >= 25) {
    const bits = buf.readUInt32LE(21);
    const width = (bits & 0x3fff) + 1;
    const height = ((bits >> 14) & 0x3fff) + 1;
    return { width, height };
  }
  return null;
}

function parseIsobmffDimensions(buf: Buffer): { width: number; height: number } | null {
  const ispeIdx = buf.indexOf(Buffer.from("ispe"));
  if (ispeIdx !== -1 && ispeIdx + 16 <= buf.length) {
    const width = buf.readUInt32BE(ispeIdx + 8);
    const height = buf.readUInt32BE(ispeIdx + 12);
    if (width > 0 && height > 0) return { width, height };
  }
  return null;
}

function parseDimensionsByMagic(buf: Buffer, magic: string): { width: number; height: number } {
  if (magic === "JPEG") return parseJpegDimensions(buf) ?? { width: 1080, height: 1350 };
  if (magic === "PNG") return parsePngDimensions(buf) ?? { width: 1080, height: 1350 };
  if (magic === "WEBP") return parseWebpDimensions(buf) ?? { width: 1080, height: 1350 };
  if (magic === "GIF") return parseGifDimensions(buf) ?? { width: 1080, height: 1350 };
  if (magic === "AVIF" || magic === "HEIF") return parseIsobmffDimensions(buf) ?? { width: 1080, height: 1350 };
  return { width: 1080, height: 1350 };
}

function publicAssetExists(webPath: string): boolean {
  const normalized = webPath.replace(/^\//, "");
  return fs.existsSync(path.join(PUBLIC_ROOT_DIR, normalized));
}

export function getScannedGalleryItems(): GalleryPhoto[] {
  const manifestItems = (manifestJson.items || []) as GalleryPhoto[];
  const byFilename = new Map<string, GalleryPhoto>(
    manifestItems.map((item) => [item.originalFilename, item])
  );

  if (!fs.existsSync(GALLERY_PUBLIC_DIR)) {
    return manifestItems;
  }

  const diskFiles = fs
    .readdirSync(GALLERY_PUBLIC_DIR, { withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => entry.name)
    .filter((name) => SUPPORTED_EXT.has(path.extname(name).toLowerCase()))
    .sort((a, b) => a.localeCompare(b));

  const seenSha = new Set<string>();
  const resolved: GalleryPhoto[] = [];

  for (let i = 0; i < diskFiles.length; i++) {
    const filename = diskFiles[i];
    const absPath = path.join(GALLERY_PUBLIC_DIR, filename);
    const buf = fs.readFileSync(absPath);
    const sha256Prefix = crypto.createHash("sha256").update(buf).digest("hex").slice(0, 16);

    if (seenSha.has(sha256Prefix)) {
      continue;
    }
    seenSha.add(sha256Prefix);

    const existing = byFilename.get(filename);
    if (
      existing &&
      publicAssetExists(existing.webpSrc) &&
      publicAssetExists(existing.thumbWebpSrc) &&
      publicAssetExists(existing.jpegFallbackSrc)
    ) {
      resolved.push(existing);
      continue;
    }

    // Dynamic fallback for newly added images not yet processed by scripts/optimize_gallery.py
    const ext = path.extname(filename).toLowerCase();
    const magic = detectMagicFormat(buf);
    const dims = parseDimensionsByMagic(buf, magic);
    const ratio = Number((dims.width / dims.height).toFixed(4));
    const divisor = computeGcd(dims.width, dims.height);
    const orientation: GalleryPhoto["orientation"] =
      Math.abs(ratio - 1) <= 0.08
        ? "square"
        : dims.width > dims.height
        ? "landscape"
        : "portrait";

    const rawBase = path.basename(filename, path.extname(filename));
    const safeSlug = rawBase.toLowerCase().replace(/[^a-z0-9-]+/g, "-");
    const fallbackSrc = `/images/gallery/${filename}`;
    const defaultCategory: GalleryCategory = "Personal Moments";

    resolved.push({
      id: `photo-auto-${i + 1}`,
      slug: safeSlug,
      originalFilename: filename,
      originalSrc: fallbackSrc,
      originalExtension: ext,
      declaredMime: MIME_BY_EXT[ext] ?? "application/octet-stream",
      actualMagicFormat: magic,
      webpSrc: fallbackSrc,
      thumbWebpSrc: fallbackSrc,
      jpegFallbackSrc: fallbackSrc,
      width: dims.width,
      height: dims.height,
      thumbWidth: dims.width,
      thumbHeight: dims.height,
      aspectRatio: ratio,
      aspectLabel: `${dims.width / divisor}:${dims.height / divisor}`,
      orientation,
      focalY: 25,
      category: defaultCategory,
      featured: false,
      title: `Raaz Mehra Photograph (${rawBase})`,
      alt: "Raaz Mehra (Raj Mehra) personal gallery photograph",
      caption: "Personal photograph from the gallery of Raaz Mehra (Raj Mehra).",
      sha256Prefix,
    });
  }

  return resolved;
}
