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
      className="sticky top-0 z-50 backdrop-blur transition-colors duration-200"
      style={{
        backgroundColor: 'var(--color-bg-white)',
        boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
        borderBottom: '2px solid var(--color-border-subtle)',
        height: 'var(--nav-height)',
      }}
    >
      <div className="h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <span
          className="font-bold text-sm sm:text-base shrink-0 transition-colors duration-200"
          style={{ color: 'var(--color-text-primary)' }}
        >
          Stewardship in Action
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
                    className="whitespace-nowrap px-3 py-1.5 rounded-md text-sm transition-all font-medium"
                    style={{
                      color: isActive ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                      borderBottom: isActive ? '2px solid var(--color-primary)' : 'none',
                      paddingBottom: isActive ? '6px' : '8px',
                      transitionDuration: 'var(--duration-interaction)',
                    }}
                    onMouseEnter={(e) => {
                      if (!isActive) {
                        (e.currentTarget as HTMLElement).style.color = 'var(--color-primary)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isActive) {
                        (e.currentTarget as HTMLElement).style.color = 'var(--color-text-secondary)';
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
