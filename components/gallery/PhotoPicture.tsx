// components/gallery/PhotoPicture.tsx
import React from "react";
import type { GalleryPhoto } from "@/data/galleryData";

interface PhotoPictureProps {
  photo: GalleryPhoto;
  variant?: "thumb" | "full";
  priority?: boolean;
  className?: string;
  imgClassName?: string;
  style?: React.CSSProperties;
  draggable?: boolean;
}

export default function PhotoPicture({
  photo,
  variant = "thumb",
  priority = false,
  className = "block w-full h-full",
  imgClassName = "w-full h-full object-contain",
  style,
  draggable = false,
}: PhotoPictureProps) {
  const isThumb = variant === "thumb";
  const webpSource = isThumb ? photo.thumbWebpSrc : photo.webpSrc;
  const fallbackSource = photo.jpegFallbackSrc;
  const width = isThumb ? photo.thumbWidth : photo.width;
  const height = isThumb ? photo.thumbHeight : photo.height;
  const hasDistinctWebp = webpSource !== fallbackSource;

  return (
    <picture className={className}>
      {hasDistinctWebp && <source srcSet={webpSource} type="image/webp" />}
      <img
        src={fallbackSource}
        alt={photo.alt}
        title={photo.title}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        draggable={draggable}
        style={style}
        className={imgClassName}
      />
    </picture>
  );
}
