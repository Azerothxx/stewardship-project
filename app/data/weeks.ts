import type { Week } from "@/app/types/content";

export const weeks: Week[] = [
  {
    id: "week-1",
    label: "Week 1",
    title: "Kickoff & Site Survey",
    description:
      "Our first week began with team introductions, project scoping, and an initial site survey to document the current state of the area.",
    media: [
      {
        kind: "image",
        src: "/placeholders/week-1-a.jpg",
        alt: "Team gathered for the project kickoff meeting",
        width: 800,
        height: 600,
        caption: "Project kickoff meeting",
      },
      {
        kind: "image",
        src: "/placeholders/week-1-b.jpg",
        alt: "Site survey in progress",
        width: 800,
        height: 600,
        caption: "Initial site survey",
      },
      {
        kind: "youtube",
        videoId: "dQw4w9WgXcQ",
        title: "Week 1 — Kickoff Recap",
        caption: "A short recap of our kickoff activities",
      },
    ],
  },
  {
    id: "week-2",
    label: "Week 2",
    title: "Planning & Design",
    description:
      "This week the team focused on drafting the project plan, creating design mockups, and aligning on the roadmap ahead.",
    media: [
      {
        kind: "image",
        src: "/placeholders/week-2-a.jpg",
        alt: "Whiteboard covered with planning notes and diagrams",
        width: 800,
        height: 600,
        caption: "Planning session on the whiteboard",
      },
      {
        kind: "youtube",
        videoId: "dQw4w9WgXcQ",
        title: "Week 2 — Design Walkthrough",
        caption: "Walkthrough of the initial design mockups",
      },
      {
        kind: "image",
        src: "/placeholders/week-2-b.jpg",
        alt: "Design mockup printouts spread on a table",
        width: 800,
        height: 600,
        caption: "Design mockup review",
      },
    ],
  },
  {
    id: "week-3",
    label: "Week 3",
    title: "Implementation Begins",
    description:
      "With the plan in hand, the team rolled up their sleeves and started implementation — first builds, first tests, first results.",
    media: [
      {
        kind: "image",
        src: "/placeholders/week-3-a.jpg",
        alt: "Team member working at a laptop",
        width: 800,
        height: 600,
        caption: "Early implementation work",
      },
      {
        kind: "image",
        src: "/placeholders/week-3-b.jpg",
        alt: "Close-up of code on a monitor",
        width: 800,
        height: 600,
        caption: "First lines of code",
      },
      {
        kind: "youtube",
        videoId: "dQw4w9WgXcQ",
        title: "Week 3 — Progress Demo",
        caption: "Live demo of the first working prototype",
      },
    ],
  },
  {
    id: "week-4",
    label: "Week 4",
    title: "Showcase & Reflection",
    description:
      "The final week brought everything together — a public showcase of the completed project, community feedback, and team reflections on the journey.",
    media: [
      {
        kind: "image",
        src: "/placeholders/week-4-a.jpg",
        alt: "Team presenting the completed project to stakeholders",
        width: 800,
        height: 600,
        caption: "Final project showcase",
      },
      {
        kind: "youtube",
        videoId: "dQw4w9WgXcQ",
        title: "Week 4 — Final Showcase",
        caption: "Full recording of the showcase presentation",
      },
      {
        kind: "image",
        src: "/placeholders/week-4-b.jpg",
        alt: "Team gathered for a group photo after the showcase",
        width: 800,
        height: 600,
        caption: "Team celebration after a successful showcase",
      },
    ],
  },
];
