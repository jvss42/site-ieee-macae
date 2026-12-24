export interface PortfolioProject {
  slug: string;
  title: string;
  area: string;
  summary: string;
  stack: string[];
  coverImage?: string;
  repoUrl?: string;
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: "portal-ieee-iff-macae",
    title: "Portal Web IEEE IFF Macaé",
    area: "Web & DevOps",
    summary:
      "MVP em Next.js com exportação estática e deploy duplo em GitHub Pages e GitLab Pages.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS v4"],
  },
];
