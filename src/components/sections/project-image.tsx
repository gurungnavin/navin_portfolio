"use client";

import { useState } from "react";
import Image from "next/image";
import { ImageOff } from "lucide-react";

type ProjectImageProps = {
  src: string;
  title: string;
  sizes: string;
  // What the panel shows when the image fails.
  fallback?: "title" | "icon";
};

// Fills its positioned parent. The image stays hidden until it has loaded, and a panel
// replaces it if it fails, so the browser's broken-image icon never shows.
export function ProjectImage({ src, title, sizes, fallback = "title" }: ProjectImageProps) {
  const [status, setStatus] = useState<"loading" | "loaded" | "failed">("loading");

  if (status === "failed") {
    return (
      <div
        aria-hidden
        data-image-fallback
        className="absolute inset-0 flex items-center justify-center bg-muted p-8 text-center text-2xl font-bold tracking-tight text-muted-foreground sm:text-3xl"
      >
        {fallback === "icon" ? <ImageOff className="size-6" strokeWidth={1.5} /> : title}
      </div>
    );
  }

  return (
    <div className="absolute inset-0 bg-muted">
      {/* The title is always next to the image, so the alt text stays empty. */}
      <Image
        src={src}
        alt=""
        fill
        sizes={sizes}
        onLoad={() => setStatus("loaded")}
        onError={() => setStatus("failed")}
        className={`object-cover transition-opacity duration-200 ${
          status === "loaded" ? "opacity-100" : "opacity-0"
        }`}
      />
      <div className="photo-grid pointer-events-none absolute inset-0 opacity-50" />
    </div>
  );
}
