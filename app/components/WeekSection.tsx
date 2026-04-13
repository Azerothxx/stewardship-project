import { Section } from "@/app/components/Section";
import { MediaGrid } from "@/app/components/MediaGrid";
import type { Week } from "@/app/types/content";

type WeekSectionProps = {
  week: Week;
  index?: number;
};

export function WeekSection({ week, index = 0 }: WeekSectionProps) {
  // Map week index (0-4) to week number (1-5) and accent colors
  const weekNumber = (index % 5) + 1;
  const weekAccentColors: Record<number, string> = {
    1: 'var(--color-week-1)',  // #d4a574 ochre
    2: 'var(--color-week-2)',  // #c67c5c rust
    3: 'var(--color-week-3)',  // #8fa89d sage
    4: 'var(--color-week-4)',  // #b8956a clay
    5: 'var(--color-week-5)',  // #6b5442 brown
  };
  const accentColor = weekAccentColors[weekNumber];

  // Alternate section backgrounds
  const bgColor = index % 2 === 0 ? 'var(--color-bg-white)' : 'var(--color-bg-warm-light)';

  return (
    <Section
      id={week.id}
      className="section-padding-responsive px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full transition-colors duration-200"
      style={{ backgroundColor: bgColor }}
    >
      <div
        className="rounded-md border border-solid overflow-hidden transition-all duration-250 hover:scale-105 hover:shadow-md mb-8"
        style={{
          backgroundColor: 'var(--color-bg-white)',
          borderColor: accentColor,
          borderTopWidth: 'var(--accent-stripe-thickness)',
        }}
      >
        <div className="p-6">
          <p
            className="text-sm font-semibold uppercase tracking-widest mb-2"
            style={{ color: accentColor }}
          >
            {week.label}
          </p>
          <h2
            className="text-3xl font-bold mb-4"
            style={{ color: 'var(--color-text-primary)' }}
          >
            {week.title}
          </h2>
          <p
            className="text-lg max-w-3xl"
            style={{ color: 'var(--color-text-secondary)' }}
          >
            {week.description}
          </p>
        </div>
      </div>
      {week.media.length > 0 && <MediaGrid items={week.media} />}
    </Section>
  );
}
