import { ABOUT_CONTENT } from "@/data/about";
import { MVP_ROUTES, SITE_CONFIG, withBasePath } from "@/data/site";

export default function HomePage() {
  return (
    <div className="space-y-16 pb-16">
      {/* Tempo 1: abertura limpa (logo + instituição + IEEE) */}
      <section className="relative flex min-h-[88vh] flex-col items-center justify-center bg-gradient-to-b from-[#003b5c] via-[#00629b] to-[#002840] px-4 text-center text-white">
        <div className="mx-auto max-w-3xl space-y-6">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sky-200">
            {SITE_CONFIG.institution}
          </p>
          <div className="flex items-center justify-center">
            <img
              src={withBasePath(SITE_CONFIG.logo.src)}
              alt={SITE_CONFIG.logo.alt}
              className="h-16 w-auto rounded-full"
            />
          </div>
          <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
            {SITE_CONFIG.name}
          </h1>
          <p className="mx-auto max-w-2xl text-base text-sky-100 md:text-lg">
            {SITE_CONFIG.tagline}
          </p>
          <div className="pt-4">
            <a
              href="#inicio-conteudo"
              className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-medium text-white backdrop-blur transition hover:bg-white/20"
            >
              Rolar para o portal ↓
            </a>
          </div>
        </div>
	<div id="hero-sentinel" className="pointer-events-none absolute bottom-0 h-px w-full" />
      </section>

      {/* Tempo 2: conteúdo institucional ao rolar */}
      <div id="inicio-conteudo" className="mx-auto max-w-6xl space-y-16 px-4">
        <section className="grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[#00629b] dark:text-sky-300">
              Missão
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
              {ABOUT_CONTENT.mission}
            </p>
          </div>
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[#00629b] dark:text-sky-300">
              Visão
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
              {ABOUT_CONTENT.vision}
            </p>
          </div>
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[#00629b] dark:text-sky-300">
              Valores
            </h2>
            <ul className="mt-2 space-y-1.5 text-sm text-[var(--text-muted)]">
              {ABOUT_CONTENT.pillars.map((pillar) => (
                <li key={pillar}>• {pillar}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold text-[var(--text-main)]">
                Explore o capítulo
              </h2>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                Rotas estáticas do MVP conectadas aos arquivos em src/data.
              </p>
            </div>
            <a
              href={withBasePath("/processo-seletivo/")}
              className="rounded-lg bg-[#00629b] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#004c78]"
            >
              Processo Seletivo
            </a>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {MVP_ROUTES.map((route) => (
              <a
                key={route.slug}
                href={withBasePath(route.slug)}
                className="group flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-5 transition hover:border-[#00629b]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-semibold text-[var(--text-main)] group-hover:text-[#00629b] dark:group-hover:text-sky-300">
                      {route.title}
                    </h3>
                    <span className="rounded-full border border-[var(--border-subtle)] px-2 py-0.5 text-[11px] text-[var(--text-muted)]">
                      {route.status === "ativo" ? "Ativo" : "Em construção"}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                    {route.description}
                  </p>
                </div>
                <span className="mt-4 text-xs font-medium text-[#00629b] dark:text-sky-300">
                  Acessar →
                </span>
              </a>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6 md:flex md:items-center md:justify-between md:gap-6">
          <div>
            <h2 className="text-lg font-semibold text-[var(--text-main)]">
              Contato institucional
            </h2>
            <p className="mt-1 text-sm text-[var(--text-muted)]">
              Fale com a equipe pelo e-mail {SITE_CONFIG.contactEmail}.
            </p>
          </div>
          <a
            href={`mailto:${SITE_CONFIG.contactEmail}`}
            className="mt-4 inline-block rounded-lg border border-[var(--border-subtle)] px-4 py-2 text-sm font-medium text-[var(--text-main)] transition hover:border-[#00629b] md:mt-0"
          >
            Enviar e-mail
          </a>
        </section>
      </div>
    </div>
  );
}
