export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  name: string;
  href: string;
  handle?: string;
}

export interface RouteSummary {
  slug: string;
  title: string;
  description: string;
  status: "em-construcao" | "ativo";
}

export const RAW_BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(
  /\/+$/,
  ""
);

/**
 * Garante que caminhos locais (como `/images/logo.svg` ou `/sobre/`)
 * respeitem o `basePath` quando o site roda em subcaminho (ex.: GitHub Pages).
 */
export function withBasePath(path: string): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return RAW_BASE_PATH ? `${RAW_BASE_PATH}${normalizedPath}` : normalizedPath;
}

export const SITE_CONFIG = {
  name: "IEEE IFF Macaé",
  shortName: "IEEE IFF Macaé",
  tagline: "Capítulo estudantil e iniciativas tecnológicas — IFF Macaé",
  institution: "Instituto Federal Fluminense — Campus Macaé",
  contactEmail: "contato@ieee-iff-macae.example",
  copyrightHolder: "IEEE IFF Macaé",
  copyrightStartYear: 2026,
  logo: {
    src: "ieee-logo.png",
    alt: "Logo IEEE IFF Macaé",
  },
  deployments: {
    githubPages: "https://jvss42.github.io/site-ieee-macae/",
    gitlabPages: "https://project-site-a0dd9c.gitlab.io/",
  },
} as const;

export const META_NAV: NavItem[] = [
  { label: "IFF Macaé", href: "/sobre/" },
  { label: "GitHub Pages", href: SITE_CONFIG.deployments.githubPages },
  { label: "GitLab Pages", href: SITE_CONFIG.deployments.gitlabPages },
];

export const PRIMARY_NAV: NavItem[] = [
  { label: "Início", href: "/" },
  { label: "Sobre", href: "/sobre/" },
  { label: "Portfólio", href: "/portfolio/" },
  { label: "Processo Seletivo", href: "/processo-seletivo/" },
  { label: "Eventos", href: "/eventos/" },
  { label: "Produtos", href: "/produtos/" },
];

export const FOOTER_NAV: NavItem[] = [
  { label: "Sobre", href: "/sobre/" },
  { label: "Portfólio", href: "/portfolio/" },
  { label: "Processo Seletivo", href: "/processo-seletivo/" },
  { label: "Eventos", href: "/eventos/" },
  { label: "Produtos", href: "/produtos/" },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { name: "Instagram", href: "https://instagram.com/", handle: "@ieeeiffmacae" },
  { name: "LinkedIn", href: "https://linkedin.com/", handle: "IEEE IFF Macaé" },
  { name: "GitHub", href: "https://github.com/jvss42/site-ieee-macae", handle: "jvss42" },
];

export const MVP_ROUTES: RouteSummary[] = [
  {
    slug: "/sobre/",
    title: "Sobre",
    description: "História, missão e organização do IEEE IFF Macaé.",
    status: "em-construcao",
  },
  {
    slug: "/portfolio/",
    title: "Portfólio",
    description: "Projetos técnicos, equipes e entregas do capítulo.",
    status: "em-construcao",
  },
  {
    slug: "/processo-seletivo/",
    title: "Processo Seletivo",
    description: "Etapas, requisitos e cronograma para novos membros.",
    status: "em-construcao",
  },
  {
    slug: "/eventos/",
    title: "Eventos",
    description: "Palestras, workshops, hackathons e calendário.",
    status: "em-construcao",
  },
  {
    slug: "/produtos/",
    title: "Produtos",
    description: "Materiais, kits e iniciativas institucionais.",
    status: "em-construcao",
  },
];

export function getCopyrightText(currentYear = new Date().getFullYear()): string {
  const start = SITE_CONFIG.copyrightStartYear;
  const yearRange = currentYear > start ? `${start}–${currentYear}` : `${start}`;
  return `© ${yearRange} ${SITE_CONFIG.copyrightHolder}. Todos os direitos reservados.`;
}
