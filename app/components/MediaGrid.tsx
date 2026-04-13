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
        const Component = item.kind === "image" ? ImageTile : YouTubeTile;
        return (
          <div
            key={index}
            style={{
              animation: 'entrance-slide-up var(--duration-entrance-slide) var(--ease-out) forwards',
              opacity: 0,
              animationDelay: `calc(${index} * var(--stagger-delay))`,
            }}
          >
            <Component item={item} />
          </div>
        );
      })}
    </div>
  );
}
