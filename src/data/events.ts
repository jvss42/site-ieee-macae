export interface ChapterEvent {
  slug: string;
  title: string;
  dateLabel: string;
  location: string;
  summary: string;
  status: "upcoming" | "past";
  coverImage?: string;
  registrationUrl?: string;
}

export const CHAPTER_EVENTS: ChapterEvent[] = [
  {
    slug: "workshop-intro-git-cicd",
    title: "Workshop: Git, CI/CD e Deploy Estático",
    dateLabel: "Data a confirmar",
    location: "IFF Macaé / Online",
    summary: "Fluxo prático com branches, pipelines e publicação de sites.",
    status: "upcoming",
  },
];
