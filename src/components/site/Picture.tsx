import { mediaSizes } from "@/content/media-sizes";

const urlFor = (file: string) => `/media/${file}`;

const sizeOf = (name: string) => {
  const size = mediaSizes[name];
  if (!size) throw new Error(`Unknown image: ${name}`);
  return size;
};

export const mediaUrl = (name: string, width?: number) => {
  const size = sizeOf(name);
  const w = width ?? Math.max(...size.widths);
  return urlFor(`${name}-${w}.webp`);
};

export const naturalWidth = (name: string) => sizeOf(name).w;

export const ratioOf = (name: string) => {
  const size = sizeOf(name);
  return size.w / size.h;
};

export function Picture({
  name,
  alt,
  sizes,
  priority = false,
  className,
}: {
  name: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const size = sizeOf(name);
  const srcSet = size.widths.map((w) => `${mediaUrl(name, w)} ${w}w`).join(", ");
  return (
    <img
      src={mediaUrl(name)}
      srcSet={srcSet}
      sizes={sizes}
      width={size.w}
      height={size.h}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={priority ? "high" : "auto"}
      className={className}
      style={{ aspectRatio: `${size.w} / ${size.h}` }}
    />
  );
}
