"use client";

import {
  FOOTER_NAV,
  SITE_CONFIG,
  SOCIAL_LINKS,
  getCopyrightText,
  withBasePath,
} from "@/data/site";

export function Footer() {
  
  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    const clean = href.replace(/^.*#/, "#");
    if (href === "/" || href.endsWith("/")) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (clean.startsWith("#")) {
      e.preventDefault();
      const id = clean.slice(1);
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="border-t border-zinc-800 bg-zinc-950 text-zinc-400">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-3">
        <div className="space-y-2">
          <p className="text-sm font-semibold text-white">{SITE_CONFIG.name}</p>
          <p className="text-sm leading-relaxed">{SITE_CONFIG.tagline}</p>
          <p className="text-xs text-zinc-500">{SITE_CONFIG.contactEmail}</p>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
            Navegação
          </p>
          <ul className="space-y-1.5 text-sm">
            {FOOTER_NAV.map((item) => (
              <li key={item.href}>
                <a
                  href={withBasePath(item.href)}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="transition hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
            Canais
          </p>
          <ul className="space-y-1.5 text-sm">
            {SOCIAL_LINKS.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-white"
                >
                  {item.name}
                  {item.handle ? ` (${item.handle})` : ""}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-zinc-900">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-4 text-xs text-zinc-500">
          <span>{getCopyrightText()}</span>
          <span>{SITE_CONFIG.institution}</span>
        </div>
      </div>
    </footer>
  );
}
