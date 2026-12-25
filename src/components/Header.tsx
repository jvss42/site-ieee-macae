"use client";

import { useState } from "react";
import { PRIMARY_NAV, SITE_CONFIG, withBasePath } from "@/data/site";
import { ThemeToggle } from "@/components/ThemeToggle";

export function Header() {
  const [lang, setLang] = useState<"pt" | "en">("pt");

  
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
    <header className="border-b border-[var(--border-subtle)] bg-[var(--surface)]">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3">
        <a href={withBasePath("/")} className="flex items-center gap-3 shrink-0">
          <img
            src={withBasePath(SITE_CONFIG.logo.src)}
            alt={SITE_CONFIG.logo.alt}
            className="h-7 w-7 rounded-full object-cover"
          />
          <span className="text-sm font-semibold tracking-wide text-[var(--text-main)]">
            {SITE_CONFIG.name}
          </span>
        </a>

        <div className="flex flex-wrap items-center gap-5">
          <nav aria-label="Navegação principal" className="flex flex-wrap items-center gap-5 text-sm">
            {PRIMARY_NAV.map((item) => (
              <a
                key={item.href}
                href={withBasePath(item.href)}
                  onClick={(e) => handleNavClick(e, item.href)}
                className="text-[var(--text-muted)] transition hover:text-[#00629b] dark:hover:text-sky-300"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setLang((prev) => (prev === "pt" ? "en" : "pt"))}
              className="rounded-md border border-[var(--border-subtle)] px-2.5 py-1 text-xs font-semibold uppercase text-[var(--text-main)] transition hover:bg-white/10"
              aria-label="Alternar idioma"
            >
              {lang === "pt" ? "EN" : "PT"}
            </button>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}
