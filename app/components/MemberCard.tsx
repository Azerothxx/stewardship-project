import Image from "next/image";
import type { Member } from "@/app/types/content";

type MemberCardProps = {
  member: Member;
};

export function MemberCard({ member }: MemberCardProps) {
  return (
    <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-white shadow-sm border border-gray-100">
      <div className="relative w-24 h-24 rounded-full overflow-hidden bg-gray-200 mb-4 ring-4 ring-indigo-50">
        {member.avatar ? (
          <Image
            src={member.avatar}
            alt={`Photo of ${member.name}`}
            fill
            className="object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-indigo-100">
            <span className="text-3xl font-bold text-indigo-400" aria-hidden="true">
              {member.name.charAt(0).toUpperCase()}
            </span>
          </div>
        )}
      </div>
      <h3 className="text-lg font-semibold text-gray-900">{member.name}</h3>
      {member.role && (
        <p className="mt-1 text-sm text-indigo-600 font-medium">{member.role}</p>
      )}
    </div>
  );
}
