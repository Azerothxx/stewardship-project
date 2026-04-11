"use client";

import { useEffect, useState } from "react";
import type { YouTubeMediaItem } from "@/app/types/content";

type YouTubeTileProps = {
  item: YouTubeMediaItem;
};

export function YouTubeTile({ item }: YouTubeTileProps) {
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPlaying(false);
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [playing]);

  if (playing) {
    return (
      <div className="relative w-full overflow-hidden rounded-lg bg-black" style={{ aspectRatio: "16 / 9" }}>
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${item.videoId}?autoplay=1`}
          title={item.title}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full rounded-lg"
        />
      </div>
    );
  }

  return (
    <div className="relative w-full overflow-hidden rounded-lg" style={{ aspectRatio: "16 / 9" }}>
      <button
        type="button"
        onClick={() => setPlaying(true)}
        aria-label={`Play video: ${item.title}`}
        className="group relative h-full w-full focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 rounded-lg"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`https://i.ytimg.com/vi/${item.videoId}/hqdefault.jpg`}
          alt={item.title}
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src = "/placeholders/yt-fallback.jpg";
          }}
          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 flex items-center justify-center bg-black/20 transition-colors duration-300 group-hover:bg-black/30">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-600 shadow-lg transition-transform duration-300 group-hover:scale-110">
            <svg
              className="ml-1 h-6 w-6 text-white"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
        {item.caption && (
          <div className="absolute inset-x-0 bottom-0 bg-black/60 px-3 py-2 text-sm text-white">
            {item.caption}
          </div>
        )}
      </button>
    </div>
  );
}
