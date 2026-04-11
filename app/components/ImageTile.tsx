"use client";

import Image from "next/image";
import { useLightbox } from "@/app/components/Lightbox";
import type { ImageMediaItem } from "@/app/types/content";

type ImageTileProps = {
  item: ImageMediaItem;
};

export function ImageTile({ item }: ImageTileProps) {
  const { open } = useLightbox();

  return (
    <button
      type="button"
      onClick={() => open(item)}
      aria-label={`View full size: ${item.alt}`}
      className="group relative w-full overflow-hidden rounded-lg bg-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
      style={{ aspectRatio: `${item.width} / ${item.height}` }}
    >
      <Image
        src={item.src}
        alt={item.alt}
        fill
        className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
      />
      <div className="absolute inset-0 rounded-lg shadow-md transition-shadow duration-300 group-hover:shadow-xl" />
      {item.caption && (
        <div className="absolute inset-x-0 bottom-0 translate-y-full bg-black/60 px-3 py-2 text-sm text-white transition-transform duration-300 group-hover:translate-y-0">
          {item.caption}
        </div>
      )}
    </button>
  );
}
