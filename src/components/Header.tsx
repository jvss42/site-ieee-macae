"use client";

import { useState } from "react";
import { PRIMARY_NAV, SITE_CONFIG, withBasePath } from "@/data/site";
import { ThemeToggle } from "@/components/ThemeToggle";

export function Header() {
  const [lang, setLang] = useState<"pt" | "en">("pt");
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setMenuOpen(false);
    const clean = href.replace(/^.*#/, "#");
    if (href === "/" || href.endsWith("/")) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (clean.startsWith("#")) {
      e.preventDefault();
      document.getElementById(clean.slice(1))?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const navItems = PRIMARY_NAV.some((i) => i.href.includes("membros"))
    ? PRIMARY_NAV
    : [...PRIMARY_NAV, { label: "Membros", href: "#membros" }];

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--surface)]">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <a href={withBasePath("/")} onClick={(e) => handleNavClick(e, "/")} className="flex items-center gap-2.5 font-semibold text-[var(--text-main)]">
          <img src={withBasePath("/icon.png")} alt={SITE_CONFIG.name} className="h-8 w-8 rounded-full" />
          <span>{SITE_CONFIG.name}</span>
        </a>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => setLang((prev) => (prev === "pt" ? "en" : "pt"))} className="rounded-lg border border-[var(--border-subtle)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-main)]">
            {lang === "pt" ? "EN" : "PT"}
          </button>
          <ThemeToggle />
          <button type="button" aria-expanded={menuOpen} aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} onClick={() => setMenuOpen((prev) => !prev)} className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-main)] transition hover:bg-black/5 dark:hover:bg-white/10">
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav aria-label="Navegação principal" className="border-t border-[var(--border-subtle)] bg-[var(--surface)]">
          <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-[var(--border-subtle)] px-4 sm:grid-cols-2 sm:gap-x-8">
            {navItems.map((item) => (
              <a key={item.href} href={withBasePath(item.href)} onClick={(e) => handleNavClick(e, item.href)} className="py-3.5 text-sm font-medium text-[var(--text-main)] transition hover:text-[#00629b] dark:hover:text-sky-300">
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
