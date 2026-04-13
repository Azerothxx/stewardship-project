import Image from "next/image";
import type { Member } from "@/app/types/content";

type MemberCardProps = {
  member: Member;
  index?: number;
};

export function MemberCard({ member, index = 0 }: MemberCardProps) {
  return (
    <div
      className="member-card anim-on-scroll flex flex-col items-center text-center"
      style={{
        animationDelay: `calc(${index} * var(--stagger-delay))`,
        backgroundColor: "var(--color-card-bg)",
        border: "var(--depth-1)",
        borderRadius: "var(--radius-md)",
        padding: "var(--card-padding-sm)",
        boxShadow: "var(--depth-2)",
        transition: "border-color var(--duration-interaction) ease, box-shadow var(--duration-interaction) ease",
      }}
    >
      {/* Avatar */}
      <div
        className="relative overflow-hidden mb-4"
        style={{
          width: "72px",
          height: "72px",
          borderRadius: "var(--radius-full)",
          backgroundColor: "var(--color-gray-100)",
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
          <div
            className="w-full h-full flex items-center justify-center"
            style={{ backgroundColor: "var(--color-brand-green-light)" }}
          >
            <span
              style={{
                fontSize: "24px",
                fontWeight: 600,
                color: "var(--color-brand-green-deep)",
              }}
              aria-hidden="true"
            >
              {member.name.charAt(0).toUpperCase()}
            </span>
          </div>
        )}
      </div>

      {/* Name */}
      <h3
        style={{
          fontFamily: "var(--font-primary)",
          fontSize: "var(--type-card-title-size)",
          fontWeight: "var(--type-card-title-weight)" as React.CSSProperties["fontWeight"],
          letterSpacing: "var(--type-card-title-ls)",
          lineHeight: "var(--type-card-title-lh)",
          color: "var(--color-near-black)",
          margin: 0,
        }}
      >
        {member.name}
      </h3>

      {/* Role */}
      {member.role && (
        <p
          style={{
            fontFamily: "var(--font-primary)",
            fontSize: "var(--type-caption-size)",
            fontWeight: 500,
            color: "var(--color-gray-500)",
            margin: "4px 0 0",
          }}
        >
          {member.role}
        </p>
      )}
    </div>
  );
}
