import { Section } from "@/app/components/Section";
import { MediaGrid } from "@/app/components/MediaGrid";
import type { Week } from "@/app/types/content";

type WeekSectionProps = {
  week: Week;
};

export function WeekSection({ week }: WeekSectionProps) {
  return (
    <Section id={week.id} className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600 mb-2">
          {week.label}
        </p>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">{week.title}</h2>
        <p className="text-lg text-gray-600 max-w-3xl">{week.description}</p>
      </div>
      {week.media.length > 0 && <MediaGrid items={week.media} />}
    </Section>
  );
}
