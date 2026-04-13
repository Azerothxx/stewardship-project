"use client";

import { ImageTile } from "@/app/components/ImageTile";
import { YouTubeTile } from "@/app/components/YouTubeTile";
import type { MediaItem } from "@/app/types/content";

type MediaGridProps = {
  items: MediaItem[];
};

export function MediaGrid({ items }: MediaGridProps) {
  if (items.length === 0) return null;

  return (
    <div
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
      style={{ gap: 'var(--space-lg)' }}
    >
      {items.map((item, index) => {
        if (item.kind === "image") {
          return <ImageTile key={index} item={item} />;
        }
        return <YouTubeTile key={index} item={item} />;
      })}
    </div>
  );
}
