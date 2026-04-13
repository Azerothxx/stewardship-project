import Image from "next/image";
import type { Member } from "@/app/types/content";

type MemberCardProps = {
  member: Member;
};

export function MemberCard({ member }: MemberCardProps) {
  return (
    <div
      className="flex flex-col items-center text-center p-6 rounded-md border-solid border transition-all duration-250 hover:scale-105 hover:shadow-md overflow-hidden"
      style={{
        backgroundColor: 'var(--color-bg-white)',
        borderColor: 'var(--color-border-subtle)',
        borderWidth: '1px',
        borderTopWidth: 'var(--accent-stripe-thickness)',
        borderTopColor: 'var(--color-primary)',
      }}
    >
      <div
        className="relative w-24 h-24 rounded-full overflow-hidden mb-4"
        style={{
          backgroundColor: 'var(--color-border-subtle)',
        }}
      >
        {member.avatar ? (
          <Image
            src={member.avatar}
            alt={`Photo of ${member.name}`}
            fill
            className="object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center" style={{ backgroundColor: 'var(--color-primary)' }}>
            <span
              className="text-3xl font-bold"
              style={{ color: 'var(--color-bg-white)' }}
              aria-hidden="true"
            >
              {member.name.charAt(0).toUpperCase()}
            </span>
          </div>
        )}
      </div>
      <h3
        className="text-lg font-bold"
        style={{ color: 'var(--color-text-primary)' }}
      >
        {member.name}
      </h3>
      {member.role && (
        <p
          className="mt-1 text-sm font-medium"
          style={{ color: 'var(--color-text-secondary)' }}
        >
          {member.role}
        </p>
      )}
    </div>
  );
}
