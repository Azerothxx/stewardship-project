"use client";

import { Section } from "@/app/components/Section";
import { MemberCard } from "@/app/components/MemberCard";
import { useScrollReveal } from "@/app/hooks/useScrollReveal";
import type { Member } from "@/app/types/content";

type MembersSectionProps = {
  members: Member[];
};

export function MembersSection({ members }: MembersSectionProps) {
  const gridRef = useScrollReveal<HTMLDivElement>();

  return (
    <Section
      id="members"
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
        <div style={{ marginBottom: "var(--space-12)" }}>
          <h2
            style={{
              fontFamily: "var(--font-primary)",
              fontSize: "var(--type-section-heading-size)",
              fontWeight: "var(--type-section-heading-weight)" as React.CSSProperties["fontWeight"],
              letterSpacing: "var(--type-section-heading-ls)",
              lineHeight: "var(--type-section-heading-lh)",
              color: "var(--color-near-black)",
              margin: 0,
            }}
          >
            Group Members
          </h2>
          <p
            style={{
              fontFamily: "var(--font-primary)",
              fontSize: "var(--type-body-large-size)",
              lineHeight: "var(--type-body-large-lh)",
              color: "var(--color-gray-500)",
              margin: "12px 0 0",
            }}
          >
            The team behind the weekly efforts.
          </p>
        </div>

        <div ref={gridRef} className="members-grid">
          {members.map((member, index) => (
            <MemberCard key={member.id} member={member} index={index} />
          ))}
        </div>
      </div>
    </Section>
  );
}
