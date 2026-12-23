import { META_NAV, PRIMARY_NAV, SITE_CONFIG, withBasePath } from "@/data/site";

function isExternalUrl(href: string): boolean {
  return href.startsWith("http://") || href.startsWith("https://");
}

export function Header() {
  return (
    <header className="border-b border-zinc-800 bg-zinc-950 text-zinc-100">
      {/* Meta nav fixa (inspirada no cabeçalho do template) */}
      <div className="border-b border-zinc-900 bg-zinc-900/70">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 text-xs text-zinc-400">
          <span>{SITE_CONFIG.institution}</span>
          <nav aria-label="Links institucionais" className="flex flex-wrap items-center gap-4">
            {META_NAV.map((item) => {
              const href = isExternalUrl(item.href) ? item.href : withBasePath(item.href);
              const external = isExternalUrl(item.href);

              return (
                <a
                  key={item.label}
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className="transition hover:text-white"
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Navegação principal */}
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4">
        <a href={withBasePath("/")} className="flex items-center gap-3">
          <img
            src={withBasePath(SITE_CONFIG.logo.src)}
            alt={SITE_CONFIG.logo.alt}
            className="h-6 w-auto invert"
          />
          <span className="text-sm font-semibold tracking-wide text-white">
            {SITE_CONFIG.name}
          </span>
        </a>

        <nav aria-label="Navegação principal" className="flex flex-wrap items-center gap-5 text-sm">
          {PRIMARY_NAV.map((item) => (
            <a
              key={item.href}
              href={withBasePath(item.href)}
              className="text-zinc-300 transition hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
