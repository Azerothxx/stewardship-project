"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import type { ImageMediaItem } from "@/app/types/content";

type LightboxContextValue = {
  open: (item: ImageMediaItem) => void;
  close: () => void;
};

const LightboxContext = createContext<LightboxContextValue | null>(null);

export function useLightbox(): LightboxContextValue {
  const ctx = useContext(LightboxContext);
  if (!ctx) throw new Error("useLightbox must be used within LightboxProvider");
  return ctx;
}

function LightboxModal({
  item,
  onClose,
}: {
  item: ImageMediaItem;
  onClose: () => void;
}) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeButtonRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose]);

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={item.alt}
      onClick={onClose}
    >
      <div
        className="relative max-w-5xl w-full max-h-[90vh] flex items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeButtonRef}
          onClick={onClose}
          aria-label="Close lightbox"
          className="absolute -top-10 right-0 text-white text-2xl font-bold hover:text-gray-300 focus:outline-none focus:ring-2 focus:ring-white rounded"
        >
          ✕
        </button>
        <div className="relative w-full" style={{ aspectRatio: `${item.width} / ${item.height}` }}>
          <Image
            src={item.src}
            alt={item.alt}
            fill
            className="object-contain rounded-lg"
          />
        </div>
        {item.caption && (
          <p className="absolute bottom-0 left-0 right-0 text-center text-white text-sm bg-black/50 py-2 rounded-b-lg">
            {item.caption}
          </p>
        )}
      </div>
    </div>,
    document.body
  );
}

export function LightboxProvider({ children }: { children: ReactNode }) {
  const [activeItem, setActiveItem] = useState<ImageMediaItem | null>(null);

  const open = useCallback((item: ImageMediaItem) => setActiveItem(item), []);
  const close = useCallback(() => setActiveItem(null), []);

  return (
    <LightboxContext.Provider value={{ open, close }}>
      {children}
      {activeItem && <LightboxModal item={activeItem} onClose={close} />}
    </LightboxContext.Provider>
  );
}
