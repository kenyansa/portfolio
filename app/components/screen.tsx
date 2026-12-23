export interface ScreenImage {
  /** AVIF for browsers that take it, WebP for the rest. */
  avif: string;
  webp: string;
  width: number;
  height: number;
  alt: string;
}

/** A real product screen, in a plain frame. */
export function Screen({
  image,
  first = false,
  className = "",
}: {
  image: ScreenImage;
  /** Loads at once. For the one screen seen before any scrolling. */
  first?: boolean;
  className?: string;
}) {
  return (
    <picture className={`block overflow-hidden rounded-xl border border-ink/15 shadow-xl ${className}`}>
      <source srcSet={image.avif} type="image/avif" />
      <img
        src={image.webp}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading={first ? "eager" : "lazy"}
        fetchPriority={first ? "high" : "auto"}
        decoding="async"
        className="block h-auto w-full"
      />
    </picture>
  );
}
