"use client";

import Image from "next/image";
import { useLightbox } from "@/app/components/Lightbox";
import type { ImageMediaItem } from "@/app/types/content";

type ImageTileProps = {
  item: ImageMediaItem;
  weekAccentColor?: string;
};

export function ImageTile({ item, weekAccentColor }: ImageTileProps) {
  const { open } = useLightbox();

  return (
    <div className="image-tile-wrapper" style={{ "--week-accent": weekAccentColor ?? "var(--color-brand-green)" } as React.CSSProperties}>
      <button
        type="button"
        onClick={() => open(item)}
        aria-label={`View full size: ${item.alt}`}
        className="image-tile group relative w-full overflow-hidden"
        style={{
          aspectRatio: `${item.width} / ${item.height}`,
          borderRadius: "var(--radius-md)",
          border: "var(--depth-1)",
          boxShadow: "var(--depth-2)",
          backgroundColor: "var(--color-gray-100)",
          display: "block",
          cursor: "pointer",
        }}
      >
        <Image
          src={item.src}
          alt={item.alt}
          fill
          className="object-cover"
          style={{ transition: "transform var(--duration-interaction-lg) var(--ease-out)" }}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {item.caption && (
          <div
            className="image-tile-caption absolute inset-x-0 bottom-0 px-3 py-2"
            style={{
              backgroundColor: "rgba(0,0,0,0.6)",
              color: "#ffffff",
              fontSize: "var(--type-caption-size)",
              fontWeight: "var(--type-caption-weight)",
              transform: "translateY(100%)",
              transition: "transform var(--duration-interaction) ease",
            }}
          >
            {item.caption}
          </div>
        )}
      </button>
    </div>
  );
}
