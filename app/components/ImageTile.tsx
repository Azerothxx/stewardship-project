"use client";

import Image from "next/image";
import { useLightbox } from "@/app/components/Lightbox";
import { useReducedMotion } from "@/app/hooks/useReducedMotion";
import type { ImageMediaItem } from "@/app/types/content";

type ImageTileProps = {
  item: ImageMediaItem;
};

export function ImageTile({ item }: ImageTileProps) {
  const { open } = useLightbox();
  const reducedMotion = useReducedMotion();

  return (
    <button
      type="button"
      onClick={() => open(item)}
      aria-label={`View full size: ${item.alt}`}
      className="group relative w-full overflow-hidden border-2 focus-visible:outline-2 focus-visible:outline-offset-2 transition-all duration-250 hover:shadow-md"
      style={{
        aspectRatio: `${item.width} / ${item.height}`,
        backgroundColor: 'var(--color-border-subtle)',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
        outlineColor: 'var(--color-primary)',
        borderRadius: 'var(--radius-md)',
        borderColor: 'var(--color-border-subtle)',
      } as React.CSSProperties}
      onMouseEnter={(e) => {
        if (!reducedMotion) {
          e.currentTarget.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.15)';
          e.currentTarget.style.borderColor = 'var(--color-primary)';
          e.currentTarget.style.transform = 'scale(1.05)';
        }
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.1)';
        e.currentTarget.style.borderColor = 'var(--color-border-subtle)';
        e.currentTarget.style.transform = 'scale(1)';
        const caption = e.currentTarget.querySelector('[data-caption]') as HTMLElement;
        if (caption && !reducedMotion) {
          caption.style.transform = 'translateY(100%)';
        }
      }}
      onMouseMove={(e) => {
        const caption = e.currentTarget.querySelector('[data-caption]') as HTMLElement;
        if (caption && !reducedMotion) {
          caption.style.transform = 'translateY(0)';
        }
      }}
    >
      <Image
        src={item.src}
        alt={item.alt}
        fill
        className="object-cover transition-transform group-hover:scale-[1.05]"
        style={{ transitionDuration: 'var(--duration-interaction)' }}
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
      />
      <div className="absolute inset-0 rounded-lg" />
      {item.caption && (
        <div
          data-caption="true"
          className="absolute inset-x-0 bottom-0 translate-y-full px-3 py-2 text-sm transition-transform"
          style={{
            backgroundColor: 'rgba(0, 0, 0, 0.6)',
            color: 'var(--color-neutral-50)',
            transitionDuration: 'var(--duration-interaction)',
          }}
        >
          {item.caption}
        </div>
      )}
    </button>
  );
}
