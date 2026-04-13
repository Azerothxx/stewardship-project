import { Section } from "@/app/components/Section";
import { MemberCard } from "@/app/components/MemberCard";
import type { Member } from "@/app/types/content";

type MembersSectionProps = {
  members: Member[];
};

export function MembersSection({ members }: MembersSectionProps) {
  return (
    <Section
      id="members"
      className="section-padding-responsive px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full"
      style={{ backgroundColor: 'var(--color-bg-warm-light)' }}
    >
      <div className="mb-12">
        <h2
          className="text-3xl font-bold"
          style={{ color: 'var(--color-text-primary)' }}
        >
          Group Members
        </h2>
        <p
          className="mt-2 text-lg"
          style={{ color: 'var(--color-text-secondary)' }}
        >
          The team behind the weekly efforts.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-max">
        {members.map((member) => (
          <div key={member.id} className="h-full">
            <MemberCard member={member} />
          </div>
        ))}
      </div>
    </Section>
  );
}
