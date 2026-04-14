import { Section } from "@/app/components/Section";

type HeroProps = {
  title: string;
  tagline: string;
};

export function Hero({ title, tagline }: HeroProps) {
  return (
    <Section
      id="hero"
      className="hero-full-height flex flex-col content-width"
      style={{
        background: `
          radial-gradient(ellipse 80% 60% at 20% 30%, rgba(24, 226, 153, 0.13) 0%, transparent 55%),
          radial-gradient(ellipse 60% 50% at 75% 70%, rgba(24, 226, 153, 0.08) 0%, transparent 50%),
          var(--color-white)
        `,
        // paddingInline handled by content-width className below for responsive desktop/mobile
      }}
    >
      {/* Main content — flex-1 so it expands and centers vertically */}
      <div
        className="flex-1 flex flex-col items-center justify-center text-center mx-auto w-full"
        style={{
          maxWidth: "var(--content-max-width)",
          paddingTop: "96px",
          paddingBottom: "64px",
        }}
      >
        {/* Eyebrow label */}
        <p
          className="anim-fade-in"
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "var(--type-mono-size)",
            fontWeight: "var(--type-mono-weight)" as React.CSSProperties["fontWeight"],
            letterSpacing: "var(--type-mono-ls)",
            textTransform: "uppercase",
            color: "var(--color-brand-green)",
            marginBottom: "var(--space-4)",
          }}
        >
          Weekly Progress Log
        </p>

        {/* Display hero title */}
        <h1
          className="anim-fade-in-slide-up anim-delay-1"
          style={{
            fontFamily: "var(--font-primary)",
            fontSize: "clamp(40px, 6vw, 64px)",
            fontWeight: 600,
            lineHeight: 1.15,
            letterSpacing: "-1.28px",
            color: "var(--color-near-black)",
            marginBottom: "var(--space-6)",
            maxWidth: "800px",
          }}
        >
          {title}
        </h1>

        {/* Subtitle */}
        <p
          className="anim-fade-in-slide-up anim-delay-2"
          style={{
            fontFamily: "var(--font-primary)",
            fontSize: "var(--type-body-large-size)",
            fontWeight: "var(--type-body-large-weight)" as React.CSSProperties["fontWeight"],
            lineHeight: "var(--type-body-large-lh)",
            color: "var(--color-gray-500)",
            marginBottom: "var(--space-8)",
            maxWidth: "560px",
          }}
        >
          {tagline}
        </p>

        {/* Dual CTA buttons */}
        <div
          className="anim-fade-in-slide-up anim-delay-3 flex flex-wrap items-center justify-center gap-3"
        >
          <a href="#week-1" className="btn-primary">
            View Progress
          </a>
          <a href="#members" className="btn-ghost">
            Meet the Team
          </a>
        </div>
      </div>

      {/* Scroll indicator — pinned to bottom of viewport-height section */}
      <div
        className="anim-fade-in anim-delay-4 flex flex-col items-center gap-2"
        style={{
          color: "var(--color-gray-400)",
          paddingBottom: "32px",
          alignSelf: "center",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-primary)",
            fontSize: "13px",
            fontWeight: 400,
          }}
        >
          Scroll to explore
        </span>
        <svg
          className="w-4 h-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden="true"
          style={{ animation: "chevron-bounce 2s ease-in-out infinite" }}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </Section>
  );
}
