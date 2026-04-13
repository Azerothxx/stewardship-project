"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "@/app/hooks/useReducedMotion";

type SectionProps = {
  id: string;
  className?: string;
  as?: "section" | "div";
  style?: React.CSSProperties;
  children: ReactNode;
};

export function Section({ id, className = "", as: Tag = "section", style, children }: SectionProps) {
  const reducedMotion = useReducedMotion();
  const [intersected, setIntersected] = useState(false);
  const ref = useRef<HTMLElement | null>(null);

  // Derived: section is "revealed" if reduced motion is on (skip animation) or intersection fired
  const revealed = reducedMotion || intersected;

  useEffect(() => {
    if (reducedMotion) return;

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIntersected(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion]);

  const animationStyles = reducedMotion
    ? {}
    : revealed
    ? {
        animation: 'entrance-slide-up var(--duration-entrance-slide) var(--ease-out) forwards',
      }
    : {
        opacity: 0,
        transform: 'translateY(20px)',
      };

  return (
    <Tag
      id={id}
      ref={ref as React.RefObject<HTMLElement & HTMLDivElement>}
      className={className}
      style={{ ...style, ...animationStyles }}
    >
      {children}
    </Tag>
  );
}
