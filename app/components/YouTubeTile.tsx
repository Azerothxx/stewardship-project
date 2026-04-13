"use client";

import { useEffect, useState } from "react";
import type { YouTubeMediaItem } from "@/app/types/content";

type YouTubeTileProps = {
  item: YouTubeMediaItem;
  weekAccentColor?: string;
};

export function YouTubeTile({ item, weekAccentColor }: YouTubeTileProps) {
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
      <div
        className="relative w-full overflow-hidden bg-black"
        style={{ aspectRatio: "16 / 9", borderRadius: "var(--radius-md)" }}
      >
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${item.videoId}?autoplay=1`}
          title={item.title}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
          style={{ borderRadius: "var(--radius-md)" }}
        />
      </div>
    );
  }

  return (
    <div
      className="youtube-tile"
      style={{ "--week-accent": weekAccentColor ?? "var(--color-brand-green)" } as React.CSSProperties}
    >
      <button
        type="button"
        onClick={() => setPlaying(true)}
        aria-label={`Play video: ${item.title}`}
        className="youtube-tile-btn group relative w-full overflow-hidden"
        style={{
          aspectRatio: "16 / 9",
          borderRadius: "var(--radius-md)",
          border: "var(--depth-1)",
          boxShadow: "var(--depth-2)",
          display: "block",
          cursor: "pointer",
          outline: "none",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`https://i.ytimg.com/vi/${item.videoId}/hqdefault.jpg`}
          alt={item.title}
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src = "/placeholders/yt-fallback.jpg";
          }}
          className="h-full w-full object-cover"
          style={{ transition: "transform var(--duration-interaction-lg) var(--ease-out)" }}
        />
        {/* Dark overlay */}
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{ backgroundColor: "rgba(0,0,0,0.2)" }}
        />
        {/* Brand green play button */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="youtube-play-btn flex h-14 w-14 items-center justify-center rounded-full"
            style={{
              backgroundColor: "var(--color-brand-green)",
              boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
              transition: "transform var(--duration-interaction) ease, box-shadow var(--duration-interaction) ease",
            }}
          >
            <svg
              className="ml-1 h-6 w-6"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
              style={{ color: "var(--color-near-black)" }}
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
        {item.caption && (
          <div
            className="absolute inset-x-0 bottom-0 px-3 py-2"
            style={{
              backgroundColor: "rgba(0,0,0,0.6)",
              color: "#ffffff",
              fontSize: "var(--type-caption-size)",
            }}
          >
            {item.caption}
          </div>
        )}
      </button>
    </div>
  );
}
