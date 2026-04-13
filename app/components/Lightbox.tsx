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

const FOCUSABLE_SELECTOR =
  'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

function LightboxModal({
  item,
  onClose,
  triggerRef,
}: {
  item: ImageMediaItem;
  onClose: () => void;
  triggerRef: React.RefObject<HTMLElement | null>;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Scroll lock and initial focus
  useEffect(() => {
    closeButtonRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // Capture ref value for cleanup function
    const triggerEl = triggerRef.current;
    return () => {
      document.body.style.overflow = prev;
      // Restore focus to trigger element on close
      triggerEl?.focus();
    };
  }, [triggerRef]);

  // Escape key and focus trap
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }

      // Focus trap: keep Tab/Shift+Tab within the modal
      if (e.key === "Tab") {
        const dialog = dialogRef.current;
        if (!dialog) return;

        const focusableElements = Array.from(
          dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null); // visible only

        if (focusableElements.length === 0) return;

        const firstEl = focusableElements[0];
        const lastEl = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) {
          // Shift+Tab: if on first element, wrap to last
          if (document.activeElement === firstEl) {
            e.preventDefault();
            lastEl.focus();
          }
        } else {
          // Tab: if on last element, wrap to first
          if (document.activeElement === lastEl) {
            e.preventDefault();
            firstEl.focus();
          }
        }
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose]);

  return createPortal(
    <div
      ref={dialogRef}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={item.alt}
      onClick={onClose}
      style={{
        backgroundColor: "rgba(0,0,0,0.6)",
        animation: "fade-in var(--duration-entrance-fade) var(--ease-out) both",
      }}
    >
      <div
        className="relative max-w-5xl w-full max-h-[90vh] flex items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button — brand green, hover glow */}
        <button
          ref={closeButtonRef}
          onClick={onClose}
          aria-label="Close lightbox"
          className="lightbox-close absolute -top-10 right-0 text-2xl font-medium rounded"
          style={{
            color: "var(--color-brand-green)",
            background: "none",
            border: "none",
            cursor: "pointer",
            outline: "none",
            transition: "box-shadow var(--duration-interaction) ease",
          }}
        >
          ✕
        </button>
        {/* Image container */}
        <div
          className="relative w-full overflow-hidden"
          style={{
            aspectRatio: `${item.width} / ${item.height}`,
            borderRadius: "var(--radius-lg)",
            animation: "scale-in var(--duration-entrance-scale) var(--ease-out) both",
          }}
        >
          <Image
            src={item.src}
            alt={item.alt}
            fill
            className="object-contain"
          />
        </div>
        {item.caption && (
          <p
            className="absolute bottom-0 left-0 right-0 text-center py-2"
            style={{
              backgroundColor: "rgba(0,0,0,0.6)",
              color: "#fafafa",
              fontSize: "var(--type-caption-size)",
              borderRadius: "0 0 var(--radius-lg) var(--radius-lg)",
            }}
          >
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
  const triggerRef = useRef<HTMLElement | null>(null);

  const open = useCallback((item: ImageMediaItem) => {
    // Store the element that triggered the lightbox for focus restoration
    triggerRef.current = document.activeElement as HTMLElement | null;
    setActiveItem(item);
  }, []);

  const close = useCallback(() => setActiveItem(null), []);

  return (
    <LightboxContext.Provider value={{ open, close }}>
      {children}
      {activeItem && (
        <LightboxModal item={activeItem} onClose={close} triggerRef={triggerRef} />
      )}
    </LightboxContext.Provider>
  );
}
