import { Section } from "@/app/components/Section";
import { MediaGrid } from "@/app/components/MediaGrid";
import type { Week } from "@/app/types/content";

type WeekSectionProps = {
  week: Week;
  index?: number;
};

const WEEK_ACCENTS: Record<number, string> = {
  1: "var(--color-week-1)",  // Ochre
  2: "var(--color-week-2)",  // Rust
  3: "var(--color-week-3)",  // Sage
  4: "var(--color-week-4)",  // Clay
};

// ─── Layout 1: Hero-style ────────────────────────────────────────────────────
// Large full-width header, subtitle below, media grid underneath
function Week1Layout({ week, accent }: { week: Week; accent: string }) {
  return (
    <div>
      {/* Accent stripe card */}
      <div
        className="week-card"
        style={{ "--week-accent": accent } as React.CSSProperties}
      >
        <div style={{ paddingBottom: "var(--space-6)" }}>
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "var(--type-mono-size)",
              fontWeight: "var(--type-mono-weight)" as React.CSSProperties["fontWeight"],
              letterSpacing: "var(--type-mono-ls)",
              textTransform: "uppercase" as const,
              color: accent,
            }}
          >
            {week.label}
          </span>
          <h2
            style={{
              fontFamily: "var(--font-primary)",
              fontSize: "var(--type-display-hero-size)",
              fontWeight: "var(--type-display-hero-weight)" as React.CSSProperties["fontWeight"],
              letterSpacing: "var(--type-display-hero-ls)",
              lineHeight: "var(--type-display-hero-lh)",
              color: "var(--color-near-black)",
              margin: "var(--space-2) 0 var(--space-4)",
            }}
          >
            {week.title}
          </h2>
          <p
            style={{
              fontFamily: "var(--font-primary)",
              fontSize: "var(--type-body-large-size)",
              lineHeight: "var(--type-body-large-lh)",
              color: "var(--color-gray-500)",
              maxWidth: "640px",
              margin: 0,
            }}
          >
            {week.description}
          </p>
        </div>
      </div>
      {week.media.length > 0 && (
        <div style={{ marginTop: "var(--space-8)" }}>
          <MediaGrid items={week.media} weekAccentColor={accent} />
        </div>
      )}
    </div>
  );
}

// ─── Layout 2: Gallery-forward ───────────────────────────────────────────────
// Two-column: text on the left, media grid prominent on the right
function Week2Layout({ week, accent }: { week: Week; accent: string }) {
  return (
    <div
      className="week2-layout"
      style={{
        display: "grid",
        gridTemplateColumns: "1fr",
        gap: "var(--space-8)",
      }}
    >
      <div
        className="week-card"
        style={{ "--week-accent": accent } as React.CSSProperties}
      >
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "var(--type-mono-size)",
            fontWeight: "var(--type-mono-weight)" as React.CSSProperties["fontWeight"],
            letterSpacing: "var(--type-mono-ls)",
            textTransform: "uppercase" as const,
            color: accent,
          }}
        >
          {week.label}
        </span>
        <h2
          style={{
            fontFamily: "var(--font-primary)",
            fontSize: "var(--type-section-heading-size)",
            fontWeight: "var(--type-section-heading-weight)" as React.CSSProperties["fontWeight"],
            letterSpacing: "var(--type-section-heading-ls)",
            lineHeight: "var(--type-section-heading-lh)",
            color: "var(--color-near-black)",
            margin: "var(--space-2) 0 var(--space-4)",
          }}
        >
          {week.title}
        </h2>
        <p
          style={{
            fontFamily: "var(--font-primary)",
            fontSize: "var(--type-body-size)",
            lineHeight: "var(--type-body-lh)",
            color: "var(--color-gray-500)",
            margin: 0,
          }}
        >
          {week.description}
        </p>
      </div>
      {week.media.length > 0 && (
        <div>
          <MediaGrid items={week.media} weekAccentColor={accent} />
        </div>
      )}
    </div>
  );
}

// ─── Layout 3: Timeline / Journal ────────────────────────────────────────────
// Vertical journal-style: label + horizontal rule, title, description, then media
function Week3Layout({ week, accent }: { week: Week; accent: string }) {
  return (
    <div>
      {/* Journal header */}
      <div style={{ marginBottom: "var(--space-8)" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "var(--space-4)",
            marginBottom: "var(--space-6)",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "var(--type-mono-size)",
              fontWeight: "var(--type-mono-weight)" as React.CSSProperties["fontWeight"],
              letterSpacing: "var(--type-mono-ls)",
              textTransform: "uppercase" as const,
              color: accent,
              whiteSpace: "nowrap",
            }}
          >
            {week.label}
          </span>
          <div
            style={{
              flex: 1,
              height: "1px",
              backgroundColor: accent,
              opacity: 0.4,
            }}
          />
        </div>
        <h2
          style={{
            fontFamily: "var(--font-primary)",
            fontSize: "var(--type-section-heading-size)",
            fontWeight: "var(--type-section-heading-weight)" as React.CSSProperties["fontWeight"],
            letterSpacing: "var(--type-section-heading-ls)",
            lineHeight: "var(--type-section-heading-lh)",
            color: "var(--color-near-black)",
            margin: "0 0 var(--space-4)",
          }}
        >
          {week.title}
        </h2>
        <div
          style={{
            display: "flex",
            gap: "var(--space-4)",
            alignItems: "flex-start",
          }}
        >
          {/* Timeline dot */}
          <div
            style={{
              width: "10px",
              height: "10px",
              borderRadius: "50%",
              backgroundColor: accent,
              marginTop: "8px",
              flexShrink: 0,
            }}
          />
          <p
            style={{
              fontFamily: "var(--font-primary)",
              fontSize: "var(--type-body-size)",
              lineHeight: "var(--type-body-lh)",
              color: "var(--color-gray-500)",
              margin: 0,
            }}
          >
            {week.description}
          </p>
        </div>
      </div>
      {week.media.length > 0 && (
        <MediaGrid items={week.media} weekAccentColor={accent} />
      )}
    </div>
  );
}

// ─── Layout 4: Showcase / Finale ────────────────────────────────────────────
// Featured card (larger radius, more padding), centered content, big heading
function Week4Layout({ week, accent }: { week: Week; accent: string }) {
  return (
    <div>
      <div
        style={{
          backgroundColor: "var(--color-white)",
          border: "1px solid rgba(0,0,0,0.05)",
          borderTop: `4px solid ${accent}`,
          borderRadius: "var(--radius-lg)",
          padding: "var(--card-padding-lg)",
          marginBottom: "var(--space-8)",
          textAlign: "center" as const,
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "var(--type-mono-size)",
            fontWeight: "var(--type-mono-weight)" as React.CSSProperties["fontWeight"],
            letterSpacing: "var(--type-mono-ls)",
            textTransform: "uppercase" as const,
            color: accent,
            display: "block",
            marginBottom: "var(--space-4)",
          }}
        >
          {week.label} — Final Week
        </span>
        <h2
          style={{
            fontFamily: "var(--font-primary)",
            fontSize: "var(--type-section-heading-size)",
            fontWeight: "var(--type-section-heading-weight)" as React.CSSProperties["fontWeight"],
            letterSpacing: "var(--type-section-heading-ls)",
            lineHeight: "var(--type-section-heading-lh)",
            color: "var(--color-near-black)",
            margin: "0 0 var(--space-6)",
          }}
        >
          {week.title}
        </h2>
        <p
          style={{
            fontFamily: "var(--font-primary)",
            fontSize: "var(--type-body-large-size)",
            lineHeight: "var(--type-body-large-lh)",
            color: "var(--color-gray-500)",
            maxWidth: "600px",
            margin: "0 auto",
          }}
        >
          {week.description}
        </p>
      </div>
      {week.media.length > 0 && (
        <MediaGrid items={week.media} weekAccentColor={accent} />
      )}
    </div>
  );
}

// ─── Main Component ──────────────────────────────────────────────────────────

export function WeekSection({ week, index = 0 }: WeekSectionProps) {
  const weekNumber = ((index) % 4) + 1;
  const accent = WEEK_ACCENTS[weekNumber];

  const layoutProps = { week, accent };

  return (
    <Section
      id={week.id}
      className="section-padding-responsive"
      style={{
        backgroundColor: "var(--color-white)",
        paddingInline: "var(--h-padding-mobile)",
      }}
    >
      <div
        className="mx-auto"
        style={{ maxWidth: "var(--content-max-width)" }}
      >
        {weekNumber === 1 && <Week1Layout {...layoutProps} />}
        {weekNumber === 2 && <Week2Layout {...layoutProps} />}
        {weekNumber === 3 && <Week3Layout {...layoutProps} />}
        {weekNumber === 4 && <Week4Layout {...layoutProps} />}
      </div>
    </Section>
  );
}
