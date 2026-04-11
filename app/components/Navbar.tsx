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
    <header className="sticky top-0 z-50 h-[var(--nav-height)] backdrop-blur bg-white/70 border-b border-gray-200">
      <div className="h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <span className="font-bold text-gray-900 text-sm sm:text-base shrink-0">
          Stewardship App
        </span>
        <nav className="overflow-x-auto">
          <ul className="flex items-center gap-1 sm:gap-2">
            {sections.map((section) => {
              const isActive = activeId === section.id;
              return (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    aria-current={isActive ? "true" : undefined}
                    className={`whitespace-nowrap px-3 py-1.5 rounded-md text-sm transition-colors duration-150 ${
                      isActive
                        ? "font-medium text-indigo-600 underline underline-offset-4"
                        : "text-gray-600 hover:text-gray-900"
                    }`}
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
