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
  return (
    <LightboxProvider>
      <Navbar sections={sections} />
      <main>
        <Hero
          title="Stewardship App"
          tagline="A weekly visual record of our team's progress, efforts, and milestones."
        />
        {weeks.map((week) => (
          <WeekSection key={week.id} week={week} />
        ))}
        <MembersSection members={members} />
      </main>
      <Footer />
    </LightboxProvider>
  );
}
