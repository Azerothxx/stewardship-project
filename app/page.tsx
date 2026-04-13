import { weeks } from "@/app/data/weeks";
import { members } from "@/app/data/members";
import { LightboxProvider } from "@/app/components/Lightbox";
import { Navbar } from "@/app/components/Navbar";
import { Hero } from "@/app/components/Hero";
import { WeekSection } from "@/app/components/WeekSection";
import { MembersSection } from "@/app/components/MembersSection";
import { Footer } from "@/app/components/Footer";

const sections = [
  { id: "hero", label: "Home" },
  ...weeks.map((w) => ({ id: w.id, label: w.label })),
  { id: "members", label: "Members" },
];

export default function Page() {
  // Week accent colors for section dividers
  const weekAccentColors = ['#d4a574', '#c67c5c', '#8fa89d', '#b8956a', '#6b5442'];

  return (
    <LightboxProvider>
      <Navbar sections={sections} />
      <main>
        <Hero
          title="Stewardship in Action"
          tagline="A weekly visual record of our team's progress, efforts, and milestones."
        />
        {weeks.map((week, index) => (
          <div key={week.id}>
            <WeekSection week={week} index={index} />
            {/* Section divider with week-specific accent color */}
            {index < weeks.length - 1 && (
              <div
                className="h-1 w-full"
                style={{
                  backgroundColor: weekAccentColors[index % 5],
                  transition: 'background-color 200ms ease-out',
                }}
              />
            )}
          </div>
        ))}
        <MembersSection members={members} />
      </main>
      <Footer />
    </LightboxProvider>
  );
}
