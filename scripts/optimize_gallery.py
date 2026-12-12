"""
Offline Gallery Analyzer & Derivative Optimizer for Raaz Mehra Portfolio.
- Reads all supported images in public/images/gallery/ (case-insensitive)
- Preserves original photographs completely untouched
- Detects real file format via magic bytes/decoder, pixel dimensions, aspect ratios, orientation, and duplicates
- Generates stripped, genuinely encoded WebP full, WebP thumbnail (720px), and JPEG fallback derivatives
- Outputs clean data/galleryManifest.json with zero private filesystem paths or EXIF metadata
"""

import hashlib
import json
import os
from math import gcd
from typing import Any, Dict, List
from PIL import Image, ImageOps

try:
    import pillow_heif  # type: ignore

    pillow_heif.register_heif_opener()
except Exception:
    pass

GALLERY_DIR = os.path.join("public", "images", "gallery")
OPT_DIR = os.path.join("public", "images", "gallery-optimized")
MANIFEST_PATH = os.path.join("data", "galleryManifest.json")

SUPPORTED_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp", ".avif", ".heic", ".gif"}

MIME_BY_EXT = {
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".png": "image/png",
    ".webp": "image/webp",
    ".avif": "image/avif",
    ".heic": "image/heic",
    ".gif": "image/gif",
}

CURATED_METADATA: Dict[str, Dict[str, Any]] = {
    "raaz-mehra-01.jpg": {
        "slug": "raaz-mehra-mirror-portrait",
        "title": "Raaz Mehra Mirror Reflection Portrait",
        "category": "Portraits",
        "alt": "Raaz Mehra wearing a dark teal shirt with sunglasses resting on his hair in a mirror portrait",
        "caption": "Mirror reflection portrait of Raaz Mehra in a dark teal button-down shirt.",
        "featured": True,
        "focalY": 22,
    },
    "raaz-mehra-02.png": {
        "slug": "raaz-mehra-lattice-hall-moment",
        "title": "Raaz Mehra Personal Moment Inside Heritage Hall",
        "category": "Personal Moments",
        "alt": "Raj Mehra wearing a brown fleece-lined jacket and scarf inside a marble hall beside ornate golden lattice panels",
        "caption": "Candid side-profile moment of Raj Mehra wearing a brown winter jacket indoors.",
        "featured": False,
        "focalY": 32,
    },
    "raaz-mehra-03.png": {
        "slug": "raaz-mehra-phone-call-candid",
        "title": "Raaz Mehra Candid Phone Call Photograph",
        "category": "Personal Moments",
        "alt": "Raaz Mehra smiling while speaking on a smartphone along indoor marble staircase railings",
        "caption": "Candid phone call moment indoors wearing a brown winter jacket and sunglasses.",
        "featured": False,
        "focalY": 35,
    },
    "raaz-mehra-04.png": {
        "slug": "raaz-mehra-outdoor-car-travel",
        "title": "Raaz Mehra Roadside Travel Portrait",
        "category": "Travel & Places",
        "alt": "Raj Mehra standing outdoors beside a white car wearing sunglasses, black turtleneck, and patterned scarf",
        "caption": "Outdoor travel portrait of Raj Mehra standing beside a white car under clear blue skies.",
        "featured": True,
        "focalY": 18,
    },
    "raaz-mehra-05.jpg": {
        "slug": "raaz-mehra-countryside-ride",
        "title": "Raaz Mehra Countryside Motorcycle Stop",
        "category": "Travel & Places",
        "alt": "Raaz Mehra seated on a motorcycle along a tree-lined rural road wearing a brown jacket and shawl",
        "caption": "Outdoor portrait seated on a motorcycle beside green trees along a sunlit rural road.",
        "featured": True,
        "focalY": 20,
    },
    "raaz-mehra-06.png": {
        "slug": "raaz-mehra-dream-code-build-grow-portrait",
        "title": "Raaz Mehra Developer Lifestyle Portrait",
        "category": "Portraits",
        "alt": "Raaz Mehra in a black shirt and dark sunglasses beside a wall reading Dream Code Build Grow",
        "caption": "Developer portrait of Raaz Mehra in a black button-down shirt next to Dream Code Build Grow lettering.",
        "featured": True,
        "focalY": 18,
    },
    "raaz-mehra-07.jpg": {
        "slug": "raaz-mehra-golden-sunset-silhouette",
        "title": "Raaz Mehra Watching Sunset Over Green Fields",
        "category": "Personal Moments",
        "alt": "Raj Mehra photographed from behind in a white shirt looking toward a warm orange sunset over green hills",
        "caption": "Quiet evening moment overlooking open green fields as the sun sets on the horizon.",
        "featured": True,
        "focalY": 28,
    },
    "raaz-mehra-08.jpg": {
        "slug": "raaz-mehra-outdoor-green-portrait",
        "title": "Raaz Mehra Outdoor Portrait Against Foliage",
        "category": "Portraits",
        "alt": "Raaz Mehra outdoor portrait in a deep teal corduroy shirt and dark sunglasses framed by green trees",
        "caption": "Natural outdoor portrait of Raaz Mehra wearing rectangular dark sunglasses against foliage.",
        "featured": False,
        "focalY": 24,
    },
    "raaz-mehra-09.jpg": {
        "slug": "raaz-mehra-white-overshirt-portrait",
        "title": "Raaz Mehra Daytime Outdoor Portrait",
        "category": "Portraits",
        "alt": "Raj Mehra posing outdoors in a white buttoned overshirt layered over a black turtleneck with sunglasses",
        "caption": "Daytime outdoor portrait in a crisp white overshirt, black turtleneck, and wristwatch.",
        "featured": False,
        "focalY": 24,
    },
    "raaz-mehra-10.jpg": {
        "slug": "raaz-mehra-temple-courtyard-visit",
        "title": "Raaz Mehra Temple Courtyard Visit",
        "category": "Travel & Places",
        "alt": "Raj Mehra full-length portrait standing in a temple courtyard wearing an olive green shirt and grey jeans",
        "caption": "Full-length travel photograph in a temple courtyard beneath carved stone arches.",
        "featured": False,
        "focalY": 28,
    },
    "raaz-mehra-11.heic": {
        "slug": "raaz-mehra-marble-steps-visit",
        "title": "Raaz Mehra Standing on Marble Steps",
        "category": "Travel & Places",
        "alt": "Raaz Mehra standing barefoot on white marble steps in an olive shirt and denim beside golden latticework",
        "caption": "Full-length candid moment on marble steps inside a sunlit hall with golden lattice panels.",
        "featured": False,
        "focalY": 38,
    },
    "raaz-mehra-12.jpg": {
        "slug": "raaz-mehra-indoor-cafe-moment",
        "title": "Raaz Mehra Indoor Cafe Seating Moment",
        "category": "Personal Moments",
        "alt": "Raj Mehra seated casually at an indoor cafe table in a teal shirt, grey trousers, and tinted glasses",
        "caption": "Relaxed indoor seating moment beside floral wall decor at a cafe.",
        "featured": False,
        "focalY": 32,
    },
    "raaz-mehra-13.jpg": {
        "slug": "raaz-mehra-plaid-shirt-temple-visit",
        "title": "Raaz Mehra at Temple Entrance Archway",
        "category": "Travel & Places",
        "alt": "Raaz Mehra wearing a black-and-white plaid shirt with tilak before a carved sandstone temple gate",
        "caption": "Standing in front of a carved sandstone archway during a temple visit.",
        "featured": True,
        "focalY": 28,
    },
    "raaz-mehra-14.webp": {
        "slug": "raaz-mehra-warm-bokeh-portrait",
        "title": "Raaz Mehra Close-Up Bokeh Portrait",
        "category": "Portraits",
        "alt": "Close-up portrait of Raj Mehra smiling in a black jacket and striped shirt against warm bokeh lights",
        "caption": "Close-up evening portrait illuminated by soft warm background lights.",
        "featured": False,
        "focalY": 16,
    },
    "raaz-mehra-15.jpg": {
        "slug": "raaz-mehra-evening-blue-jacket-portrait",
        "title": "Raaz Mehra Evening Portrait in Blue Jacket",
        "category": "Portraits",
        "alt": "Evening portrait of Raaz Mehra wearing a blue sherpa denim jacket beneath warm red ambient lights",
        "caption": "Evening portrait in a blue shearling-lined denim jacket framed by dark festive lighting.",
        "featured": True,
        "focalY": 18,
    },
}


def compute_dhash(img: Image.Image) -> str:
    small = img.convert("L").resize((9, 8), Image.Resampling.LANCZOS)
    pixels = list(small.getdata())
    bits = []
    for row in range(8):
        for col in range(8):
            bits.append("1" if pixels[row * 9 + col] > pixels[row * 9 + col + 1] else "0")
    return hex(int("".join(bits), 2))[2:].zfill(16)


def detect_magic(data: bytes) -> str:
    if data[:3] == b"\xff\xd8\xff":
        return "JPEG"
    if data[:8] == b"\x89PNG\r\n\x1a\n":
        return "PNG"
    if data[:4] == b"RIFF" and data[8:12] == b"WEBP":
        return "WEBP"
    if data[:6] in (b"GIF87a", b"GIF89a"):
        return "GIF"
    if data[4:8] == b"ftyp":
        brand = data[8:12].decode("ascii", "ignore").lower()
        if "avif" in brand:
            return "AVIF"
        return "HEIF"
    return "UNKNOWN"


def main() -> None:
    os.makedirs(OPT_DIR, exist_ok=True)
    os.makedirs(os.path.dirname(MANIFEST_PATH), exist_ok=True)

    files = sorted(
        f
        for f in os.listdir(GALLERY_DIR)
        if os.path.isfile(os.path.join(GALLERY_DIR, f))
        and os.path.splitext(f)[1].lower() in SUPPORTED_EXTENSIONS
    )

    items: List[Dict[str, Any]] = []
    seen_sha: Dict[str, str] = {}
    dhash_map: Dict[str, str] = {}
    summary = {
        "totalFilesScanned": len(files),
        "uniqueImages": 0,
        "duplicateFilesDetected": [],
        "nearDuplicatesDetected": [],
        "formatsByExtension": {},
        "formatsByMagic": {},
        "orientations": {"portrait": 0, "landscape": 0, "square": 0},
    }

    for idx, filename in enumerate(files, start=1):
        filepath = os.path.join(GALLERY_DIR, filename)
        ext = os.path.splitext(filename)[1].lower()
        summary["formatsByExtension"][ext] = summary["formatsByExtension"].get(ext, 0) + 1

        with open(filepath, "rb") as fp:
            raw_bytes = fp.read()

        sha256 = hashlib.sha256(raw_bytes).hexdigest()
        magic = detect_magic(raw_bytes)
        summary["formatsByMagic"][magic] = summary["formatsByMagic"].get(magic, 0) + 1

        if sha256 in seen_sha:
            summary["duplicateFilesDetected"].append(
                {"file": filename, "duplicateOf": seen_sha[sha256], "sha256": sha256[:16]}
            )
            continue
        seen_sha[sha256] = filename

        with Image.open(filepath) as raw_img:
            img = ImageOps.exif_transpose(raw_img)
            if img.mode not in ("RGB", "RGBA"):
                img = img.convert("RGB")
            elif img.mode == "RGBA":
                # Preserve white/clean matte only for JPEG fallback, keep RGB clean for photos
                rgb_bg = Image.new("RGB", img.size, (10, 12, 16))
                rgb_bg.paste(img, mask=img.split()[3])
                img = rgb_bg

            width, height = img.size
            ratio = round(width / height, 4)
            divisor = gcd(width, height)
            aspect_label = f"{width // divisor}:{height // divisor}"

            if abs(ratio - 1.0) <= 0.08:
                orientation = "square"
            elif width > height:
                orientation = "landscape"
            else:
                orientation = "portrait"
            summary["orientations"][orientation] += 1

            dhash = compute_dhash(img)
            for other_file, other_hash in dhash_map.items():
                dist = bin(int(dhash, 16) ^ int(other_hash, 16)).count("1")
                if dist <= 6:
                    summary["nearDuplicatesDetected"].append(
                        {"fileA": other_file, "fileB": filename, "hammingDistance": dist}
                    )
            dhash_map[filename] = dhash

            curated = CURATED_METADATA.get(filename, {})
            slug = curated.get("slug", f"raaz-mehra-gallery-{idx:02d}")
            title = curated.get("title", f"Raaz Mehra Photograph {idx:02d}")
            category = curated.get("category", "Personal Moments")
            alt = curated.get("alt", "Raaz Mehra personal photograph")
            caption = curated.get("caption", "Personal photograph from the gallery of Raaz Mehra (Raj Mehra).")
            featured = bool(curated.get("featured", idx <= 6))
            focal_y = int(curated.get("focalY", 25))

            full_webp_name = f"{slug}.webp"
            thumb_webp_name = f"{slug}-thumb.webp"
            fallback_jpg_name = f"{slug}.jpg"

            full_webp_path = os.path.join(OPT_DIR, full_webp_name)
            thumb_webp_path = os.path.join(OPT_DIR, thumb_webp_name)
            fallback_jpg_path = os.path.join(OPT_DIR, fallback_jpg_name)

            # Strip all EXIF/metadata intentionally and save genuine encoded formats
            img.save(full_webp_path, format="WEBP", quality=88, method=6)
            img.save(fallback_jpg_path, format="JPEG", quality=88, optimize=True, progressive=True)

            thumb_width = min(720, width)
            thumb_height = max(1, round((thumb_width / width) * height))
            thumb_img = img.resize((thumb_width, thumb_height), Image.Resampling.LANCZOS)
            thumb_img.save(thumb_webp_path, format="WEBP", quality=84, method=6)

            items.append(
                {
                    "id": f"photo-{idx:02d}",
                    "slug": slug,
                    "originalFilename": filename,
                    "originalSrc": f"/images/gallery/{filename}",
                    "originalExtension": ext,
                    "declaredMime": MIME_BY_EXT.get(ext, "application/octet-stream"),
                    "actualMagicFormat": magic,
                    "webpSrc": f"/images/gallery-optimized/{full_webp_name}",
                    "thumbWebpSrc": f"/images/gallery-optimized/{thumb_webp_name}",
                    "jpegFallbackSrc": f"/images/gallery-optimized/{fallback_jpg_name}",
                    "width": width,
                    "height": height,
                    "thumbWidth": thumb_width,
                    "thumbHeight": thumb_height,
                    "aspectRatio": ratio,
                    "aspectLabel": aspect_label,
                    "orientation": orientation,
                    "focalY": focal_y,
                    "category": category,
                    "featured": featured,
                    "title": title,
                    "alt": alt,
                    "caption": caption,
                    "sha256Prefix": sha256[:16],
                    "dhash": dhash,
                }
            )

    summary["uniqueImages"] = len(items)

    manifest = {
        "generatedNote": "Auto-generated offline inventory from public/images/gallery/ (originals preserved untouched)",
        "summary": summary,
        "items": items,
    }

    with open(MANIFEST_PATH, "w", encoding="utf-8") as fp:
        json.dump(manifest, fp, indent=2, ensure_ascii=False)
        fp.write("\n")

    print(json.dumps(summary, indent=2))


if __name__ == "__main__":
    main()
