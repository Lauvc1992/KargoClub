"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";

type Props = {
  src: string;
  alt: string;
  /** Rendered width per breakpoint, so each device downloads the smallest file that stays sharp. */
  sizes: string;
  className?: string;
  fallback: ReactNode;
  priority?: boolean;
};

/**
 * Fills its (relative, sized) parent. Swaps to a styled fallback when the file is missing,
 * so photos can be dropped into /public/images later without touching code.
 */
export function SmartImage({ src, alt, sizes, className = "", fallback, priority }: Props) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  if (failedSrc === src) return <>{fallback}</>;

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      className={`object-cover ${className}`}
      preload={priority}
      fetchPriority={priority ? "high" : undefined}
      onError={() => setFailedSrc(src)}
    />
  );
}
