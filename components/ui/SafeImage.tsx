"use client";

import Image from "next/image";
import { useState } from "react";
import { images } from "@/lib/images";

type Props = {
  src: string;
  alt: string;
  /** Tells the browser how wide the image is on each screen size, so it loads the right file size. */
  sizes?: string;
  /** Set true only for the hero image (the first thing on the page). */
  priority?: boolean;
  className?: string;
};

/**
 * An image that fills its parent box.
 * If the photo file is missing, it shows the placeholder instead of a broken icon.
 * Next.js also converts the photo to WebP/AVIF and resizes it for each screen.
 */
export function SafeImage({ src, alt, sizes = "100vw", priority = false, className = "" }: Props) {
  const [current, setCurrent] = useState(src);
  const isPlaceholder = current === images.placeholder;

  return (
    <Image
      src={current}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      unoptimized={current.endsWith(".svg")}
      className={`object-cover ${className}`}
      onError={() => {
        if (!isPlaceholder) {
          setCurrent(images.placeholder);
        }
      }}
    />
  );
}
