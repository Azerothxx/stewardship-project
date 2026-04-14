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

// ─── Layout 1: Image-left / Text-right ──────────────────────────────────────
// T-041: Featured first image on left, text block on right; stacks on mobile
function Week1Layout({ week, accent }: { week: Week; accent: string }) {
  const featuredImage = week.media.find((m) => m.kind === "image");
  const remainingMedia = week.media.filter((m) => m !== featuredImage);

  return (
    <div>
      {/* Side-by-side: image left, text right (stacks below md) */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr",
          gap: "var(--space-8)",
          alignItems: "center",
        }}
        className="week1-layout"
      >
        {/* Featured image — left column on desktop */}
        {featuredImage && featuredImage.kind === "image" && (
          <div style={{ borderRadius: "var(--radius-md)", overflow: "hidden", lineHeight: 0 }}>
            <img
              src={featuredImage.src}
              alt={featuredImage.alt}
              style={{
                width: "100%",
                height: "auto",
                display: "block",
                borderRadius: "var(--radius-md)",
              }}
            />
          </div>
        )}

        {/* Text block — right column on desktop */}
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
                margin: 0,
              }}
            >
              {week.description}
            </p>
          </div>
        </div>
      </div>

      {/* Remaining media below */}
      {remainingMedia.length > 0 && (
        <div style={{ marginTop: "var(--space-8)" }}>
          <MediaGrid items={remainingMedia} weekAccentColor={accent} />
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

// ─── Layout 4: Full-width image with overlay text ───────────────────────────
// T-042: First image is full-width with centered text overlaid on a dark gradient
function Week4Layout({ week, accent }: { week: Week; accent: string }) {
  const featuredImage = week.media.find((m) => m.kind === "image");
  const remainingMedia = week.media.filter((m) => m !== featuredImage);

  return (
    <div>
      {/* Full-width hero image with overlay text */}
      <div
        style={{
          position: "relative",
          borderRadius: "var(--radius-lg)",
          overflow: "hidden",
          marginBottom: "var(--space-8)",
          minHeight: "320px",
        }}
      >
        {featuredImage && featuredImage.kind === "image" && (
          <img
            src={featuredImage.src}
            alt={featuredImage.alt}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
              minHeight: "320px",
            }}
          />
        )}

        {/* Dark gradient overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to top, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.20) 60%, transparent 100%)",
          }}
        />

        {/* Centered overlay text */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            padding: "var(--card-padding-lg)",
            textAlign: "center",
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
              marginBottom: "var(--space-3)",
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
              color: "var(--color-white)",
              margin: "0 0 var(--space-4)",
            }}
          >
            {week.title}
          </h2>
          <p
            style={{
              fontFamily: "var(--font-primary)",
              fontSize: "var(--type-body-large-size)",
              lineHeight: "var(--type-body-large-lh)",
              color: "rgba(255,255,255,0.80)",
              maxWidth: "600px",
              margin: "0 auto",
            }}
          >
            {week.description}
          </p>
        </div>
      </div>

      {remainingMedia.length > 0 && (
        <MediaGrid items={remainingMedia} weekAccentColor={accent} />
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
