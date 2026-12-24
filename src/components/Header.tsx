import { META_NAV, PRIMARY_NAV, SITE_CONFIG, withBasePath } from "@/data/site";
import { ThemeToggle } from "@/components/ThemeToggle";

function isExternalUrl(href: string): boolean {
  return href.startsWith("http://") || href.startsWith("https://");
}

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--surface)]/95 backdrop-blur">
      <div className="border-b border-[var(--border-subtle)] bg-[#003b5c] text-slate-100">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 text-xs">
          <span>{SITE_CONFIG.institution}</span>
          <div className="flex flex-wrap items-center gap-4">
            <nav aria-label="Links institucionais" className="flex flex-wrap items-center gap-4">
              {META_NAV.map((item) => {
                const external = isExternalUrl(item.href);
                const href = external ? item.href : withBasePath(item.href);
                return (
                  <a
                    key={item.label}
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="transition hover:text-sky-200"
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>
            <ThemeToggle />
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3.5">
        <a href={withBasePath("/")} className="flex items-center gap-3">
          <img
            src={withBasePath(SITE_CONFIG.logo.src)}
            alt={SITE_CONFIG.logo.alt}
            className="h-6 w-auto dark:invert"
          />
          <span className="text-sm font-semibold tracking-wide text-[var(--text-main)]">
            {SITE_CONFIG.name}
          </span>
        </a>

        <nav aria-label="Navegação principal" className="flex flex-wrap items-center gap-5 text-sm">
          {PRIMARY_NAV.map((item) => (
            <a
              key={item.href}
              href={withBasePath(item.href)}
              className="text-[var(--text-muted)] transition hover:text-[#00629b] dark:hover:text-sky-300"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
