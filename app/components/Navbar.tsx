"use client";

import { useState } from "react";
import { useScrollSpy } from "@/app/hooks/useScrollSpy";

type NavSection = {
  id: string;
  label: string;
};

type NavbarProps = {
  sections: NavSection[];
};

export function Navbar({ sections }: NavbarProps) {
  const activeId = useScrollSpy(sections.map((s) => s.id));
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50"
      style={{
        backgroundColor: "var(--color-white)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(0,0,0,0.05)",
        height: "var(--nav-height)",
      }}
    >
      <div
        className="h-full mx-auto flex items-center justify-between"
        style={{
          maxWidth: "var(--content-max-width)",
          paddingInline: "var(--h-padding-mobile)",
        }}
      >
        {/* Brand title */}
        <span
          className="shrink-0"
          style={{
            fontFamily: "var(--font-primary)",
            fontSize: "16px",
            fontWeight: 500,
            color: "var(--color-near-black)",
          }}
        >
          Stewardship in Action
        </span>

        {/* Desktop nav links */}
        <nav
          aria-label="Main navigation"
          className="hidden md:block"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" } as React.CSSProperties}
        >
          <ul className="flex items-center gap-1">
            {sections.map((section) => {
              const isActive = activeId === section.id;
              return (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    aria-current={isActive ? "page" : undefined}
                    className="nav-link whitespace-nowrap px-3 py-1.5"
                    data-active={isActive ? "true" : undefined}
                    style={{
                      fontFamily: "var(--font-primary)",
                      fontSize: "14px",
                      fontWeight: 500,
                      color: isActive ? "var(--color-brand-green)" : "var(--color-near-black)",
                      borderBottom: isActive
                        ? "2px solid var(--color-brand-green)"
                        : "2px solid transparent",
                      paddingBottom: "6px",
                      transition: "color 200ms ease, border-color 200ms ease",
                      textDecoration: "none",
                      display: "inline-block",
                    }}
                  >
                    {section.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Mobile hamburger button */}
        <button
          className="md:hidden flex flex-col justify-center items-center gap-1.5 p-2"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          style={{ color: "var(--color-near-black)", background: "none", border: "none", cursor: "pointer" }}
        >
          <span
            className="block w-5 h-0.5 transition-all duration-200"
            style={{
              backgroundColor: "currentcolor",
              transform: menuOpen ? "translateY(6px) rotate(45deg)" : "none",
            }}
          />
          <span
            className="block w-5 h-0.5 transition-all duration-200"
            style={{
              backgroundColor: "currentcolor",
              opacity: menuOpen ? 0 : 1,
            }}
          />
          <span
            className="block w-5 h-0.5 transition-all duration-200"
            style={{
              backgroundColor: "currentcolor",
              transform: menuOpen ? "translateY(-6px) rotate(-45deg)" : "none",
            }}
          />
        </button>
      </div>

      {/* Mobile menu dropdown */}
      {menuOpen && (
        <div
          className="md:hidden"
          style={{
            backgroundColor: "var(--color-white)",
            borderBottom: "1px solid rgba(0,0,0,0.05)",
          }}
        >
          <nav aria-label="Mobile navigation">
            <ul className="flex flex-col">
              {sections.map((section) => {
                const isActive = activeId === section.id;
                return (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      onClick={() => setMenuOpen(false)}
                      aria-current={isActive ? "page" : undefined}
                      style={{
                        display: "block",
                        padding: "16px 24px",
                        fontFamily: "var(--font-primary)",
                        fontSize: "16px",
                        fontWeight: 500,
                        color: isActive ? "var(--color-brand-green)" : "var(--color-near-black)",
                        borderLeft: isActive ? "2px solid var(--color-brand-green)" : "2px solid transparent",
                        textDecoration: "none",
                        transition: "color 200ms ease",
                      }}
                    >
                      {section.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}
