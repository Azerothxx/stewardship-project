"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "@/app/hooks/useReducedMotion";
import type { YouTubeMediaItem } from "@/app/types/content";

type YouTubeTileProps = {
  item: YouTubeMediaItem;
};

export function YouTubeTile({ item }: YouTubeTileProps) {
  const [playing, setPlaying] = useState(false);
  const reducedMotion = useReducedMotion();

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
    <div className="relative w-full overflow-hidden border-2 transition-all duration-250 hover:shadow-md" style={{ aspectRatio: "16 / 9", borderRadius: 'var(--radius-md)', borderColor: 'var(--color-border-subtle)' }}>
      <button
        type="button"
        onClick={() => setPlaying(true)}
        aria-label={`Play video: ${item.title}`}
        className="group relative h-full w-full focus-visible:outline-2 focus-visible:outline-offset-2 transition-all duration-250"
        style={{ outlineColor: 'var(--color-primary)', borderRadius: 'var(--radius-md)' } as React.CSSProperties}
        onMouseEnter={(e) => {
          if (!reducedMotion) {
            (e.currentTarget.parentElement as HTMLElement).style.borderColor = 'var(--color-primary)';
            (e.currentTarget.parentElement as HTMLElement).style.transform = 'scale(1.05)';
          }
        }}
        onMouseLeave={(e) => {
          if (!reducedMotion) {
            (e.currentTarget.parentElement as HTMLElement).style.borderColor = 'var(--color-border-subtle)';
            (e.currentTarget.parentElement as HTMLElement).style.transform = 'scale(1)';
          }
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`https://i.ytimg.com/vi/${item.videoId}/hqdefault.jpg`}
          alt={item.title}
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src = "/placeholders/yt-fallback.jpg";
          }}
          className="h-full w-full object-cover transition-transform"
          style={{
            transitionDuration: 'var(--duration-interaction)',
          }}
        />
        <div
          className="absolute inset-0 flex items-center justify-center transition-colors"
          style={{
            backgroundColor: 'rgba(0, 0, 0, 0.2)',
            transitionDuration: 'var(--duration-interaction)',
          }}
          onMouseEnter={(e) => {
            if (!reducedMotion) {
              (e.currentTarget as HTMLElement).style.backgroundColor = 'rgba(0, 0, 0, 0.3)';
              const playButton = e.currentTarget.querySelector('[data-play-button]') as HTMLElement;
              if (playButton) {
                playButton.style.transform = 'scale(1.1)';
              }
            }
          }}
          onMouseLeave={(e) => {
            if (!reducedMotion) {
              (e.currentTarget as HTMLElement).style.backgroundColor = 'rgba(0, 0, 0, 0.2)';
              const playButton = e.currentTarget.querySelector('[data-play-button]') as HTMLElement;
              if (playButton) {
                playButton.style.transform = 'scale(1)';
              }
            }
          }}
        >
          <div
            data-play-button="true"
            className="flex h-14 w-14 items-center justify-center rounded-full shadow-lg transition-transform"
            style={{
              backgroundColor: 'var(--color-primary)',
              transitionDuration: 'var(--duration-interaction)',
            }}
          >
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
          <div
            className="absolute inset-x-0 bottom-0 px-3 py-2 text-sm"
            style={{
              backgroundColor: 'rgba(0, 0, 0, 0.6)',
              color: 'var(--color-neutral-50)',
            }}
          >
            {item.caption}
          </div>
        )}
      </button>
    </div>
  );
}
