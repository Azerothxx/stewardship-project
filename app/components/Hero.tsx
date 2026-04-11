import { Section } from "@/app/components/Section";

type HeroProps = {
  title: string;
  tagline: string;
};

export function Hero({ title, tagline }: HeroProps) {
  return (
    <Section id="hero" className="min-h-[80vh] flex items-center px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600 mb-4">
          Weekly Progress Log
        </p>
        <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 leading-tight mb-6">
          {title}
        </h1>
        <p className="text-xl text-gray-600 mb-12">{tagline}</p>
        <div className="flex items-center gap-2 text-gray-400 text-sm">
          <svg
            className="w-4 h-4 animate-bounce"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
          <span>Scroll to explore</span>
        </div>
      </div>
    </Section>
  );
}
