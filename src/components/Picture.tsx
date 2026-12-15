/**
 * Responsive <picture> for the optimised images in public/assets (see scripts/build-images.mjs).
 * AVIF → WebP → JPEG fallback, with intrinsic width/height to avoid layout shift.
 */
import type { CSSProperties } from "react";
import manifest from "./image-manifest.json";

type Entry = { widths: number[]; fallback: string; w: number; h: number };

export function Picture({
  name,
  alt,
  sizes = "100vw",
  priority = false,
  className,
  imgClassName,
  style,
}: {
  name: keyof typeof manifest | string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
  style?: CSSProperties;
}) {
  const m = (manifest as Record<string, Entry>)[name];
  if (!m) return null;
  const set = (ext: string) => m.widths.map((w) => `/assets/${name}-${w}.${ext} ${w}w`).join(", ");
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={set("webp")} sizes={sizes} />
      <img
        src={`/assets/${m.fallback}`}
        alt={alt}
        width={m.w}
        height={m.h}
        sizes={sizes}
        className={imgClassName}
        style={style}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
      />
    </picture>
  );
}
