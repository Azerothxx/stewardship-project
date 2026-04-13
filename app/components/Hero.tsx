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
        background: 'var(--color-bg-white)',
        backgroundImage: 'radial-gradient(circle at 20% 30%, rgba(45, 155, 107, 0.08) 0%, transparent 40%)',
      }}
    >
      <div className="max-w-3xl text-center">
        <p
          className="text-sm font-semibold uppercase tracking-widest mb-4"
          style={{ color: 'var(--color-primary)' }}
        >
          Weekly Progress Log
        </p>
        <h1
          className="text-5xl sm:text-6xl font-bold leading-tight mb-6"
          style={{ color: 'var(--color-text-primary)', letterSpacing: '-1.28px' }}
        >
          {title}
        </h1>
        <p
          className="text-xl mb-12"
          style={{ color: 'var(--color-text-secondary)' }}
        >
          {tagline}
        </p>
        <div
          className="flex items-center justify-center gap-2 text-sm transition-colors duration-200"
          style={{ color: 'var(--color-text-tertiary)' }}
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
