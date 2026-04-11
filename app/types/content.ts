export type ImageMediaItem = {
  kind: "image";
  src: string; // path under /public, e.g. "/placeholders/week-1-a.jpg"
  alt: string;
  width: number;
  height: number;
  caption?: string;
};

export type YouTubeMediaItem = {
  kind: "youtube";
  videoId: string; // e.g. "dQw4w9WgXcQ" — never a full URL
  title: string;
  caption?: string;
};

export type MediaItem = ImageMediaItem | YouTubeMediaItem;

export type Week = {
  id: string; // anchor id, e.g. "week-1"
  label: string; // navbar label, e.g. "Week 1"
  title: string; // section heading, e.g. "Kickoff & Site Survey"
  description: string;
  media: MediaItem[];
};

export type Member = {
  id: string;
  name: string;
  role?: string;
  avatar?: string; // optional path under /public
};
