"use client";

import { ImageTile } from "@/app/components/ImageTile";
import { YouTubeTile } from "@/app/components/YouTubeTile";
import type { MediaItem } from "@/app/types/content";

type MediaGridProps = {
  items: MediaItem[];
  weekAccentColor?: string;
};

export function MediaGrid({ items, weekAccentColor }: MediaGridProps) {
  if (items.length === 0) return null;

  return (
    <div
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
      style={{ gap: "var(--space-md)" }}
    >
      {items.map((item, index) => (
        <div
          key={index}
          className="anim-on-scroll"
          style={{ animationDelay: `calc(${index} * var(--stagger-delay))` }}
        >
          {item.kind === "image" ? (
            <ImageTile item={item} weekAccentColor={weekAccentColor} />
          ) : (
            <YouTubeTile item={item} weekAccentColor={weekAccentColor} />
          )}
        </div>
      ))}
    </div>
  );
}
