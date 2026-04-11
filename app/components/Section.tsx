"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "@/app/hooks/useReducedMotion";

type SectionProps = {
  id: string;
  className?: string;
  as?: "section" | "div";
  children: ReactNode;
};

export function Section({ id, className = "", as: Tag = "section", children }: SectionProps) {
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

  const animationClasses = reducedMotion
    ? ""
    : revealed
    ? "opacity-100 translate-y-0 transition-all duration-700 ease-out"
    : "opacity-0 translate-y-8";

  return (
    <Tag
      id={id}
      ref={ref as React.RefObject<HTMLElement & HTMLDivElement>}
      className={`${animationClasses} ${className}`.trim()}
    >
      {children}
    </Tag>
  );
}
