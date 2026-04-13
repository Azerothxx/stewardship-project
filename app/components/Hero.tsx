import { Section } from "@/app/components/Section";

type HeroProps = {
  title: string;
  tagline: string;
};

export function Hero({ title, tagline }: HeroProps) {
  return (
    <Section
      id="hero"
      className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 w-full"
      style={{
        backgroundImage: 'linear-gradient(135deg, var(--color-green-600) 0%, var(--color-green-700) 100%)',
      }}
    >
      <div className="max-w-3xl text-center">
        <p
          className="text-sm font-semibold uppercase tracking-widest mb-4"
          style={{ color: 'var(--color-amber-300)' }}
        >
          Weekly Progress Log
        </p>
        <h1
          className="text-5xl sm:text-6xl font-bold leading-tight mb-6"
          style={{ color: 'var(--color-neutral-50)' }}
        >
          {title}
        </h1>
        <p
          className="text-xl mb-12"
          style={{ color: 'var(--color-neutral-50)' }}
        >
          {tagline}
        </p>
        <div
          className="flex items-center justify-center gap-2 text-sm"
          style={{ color: 'var(--color-neutral-200)' }}
        >
          <svg
            className="w-4 h-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
            style={{
              animation: 'entrance-slide-up 2s ease-in-out infinite',
            }}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
          <span>Scroll to explore</span>
        </div>
      </div>
    </Section>
  );
}
