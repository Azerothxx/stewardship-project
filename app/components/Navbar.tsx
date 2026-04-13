"use client";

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

  return (
    <header
      className="sticky top-0 z-50 h-[var(--nav-height)] backdrop-blur"
      style={{
        backgroundColor: 'var(--color-green-600)',
        boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
        borderBottom: '1px solid var(--color-neutral-200)',
      }}
    >
      <div className="h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <span
          className="font-bold text-sm sm:text-base shrink-0"
          style={{ color: 'var(--color-neutral-50)' }}
        >
          Stewardship App
        </span>
        <nav className="overflow-x-auto scrollbar-hide">
          <ul className="flex items-center gap-1 sm:gap-2">
            {sections.map((section) => {
              const isActive = activeId === section.id;
              return (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    aria-current={isActive ? "page" : undefined}
                    className="whitespace-nowrap px-3 py-1.5 rounded-md text-sm transition-colors font-medium"
                    style={{
                      color: isActive ? 'var(--color-amber-300)' : 'var(--color-neutral-50)',
                      borderBottom: isActive ? '2px solid var(--color-amber-300)' : 'none',
                      paddingBottom: isActive ? '6px' : '8px',
                      transitionDuration: 'var(--duration-interaction)',
                    }}
                    onMouseEnter={(e) => {
                      if (!isActive) {
                        (e.currentTarget as HTMLElement).style.color = 'var(--color-amber-300)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isActive) {
                        (e.currentTarget as HTMLElement).style.color = 'var(--color-neutral-50)';
                      }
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
    </header>
  );
}
