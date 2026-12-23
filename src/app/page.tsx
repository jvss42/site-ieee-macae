import { MVP_ROUTES, SITE_CONFIG, withBasePath } from "@/data/site";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl space-y-16 px-4 py-12">
      {/* Hero / Destaque principal */}
      <section className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-8 md:p-12">
        <p className="text-xs font-semibold uppercase tracking-widest text-blue-400">
          {SITE_CONFIG.institution}
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-5xl">
          {SITE_CONFIG.name}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-300 md:text-lg">
          {SITE_CONFIG.tagline}. Conectando estudantes em projetos técnicos,
          eventos, pesquisa e formação prática em engenharia e tecnologia.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={withBasePath("/sobre/")}
            className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-500"
          >
            Conhecer o capítulo
          </a>
          <a
            href={withBasePath("/processo-seletivo/")}
            className="rounded-lg border border-zinc-700 px-5 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-zinc-500 hover:text-white"
          >
            Processo Seletivo
          </a>
        </div>
      </section>

      {/* Seções do MVP (geradas a partir de src/data/site.ts) */}
      <section className="space-y-6">
        <div>
          <h2 className="text-2xl font-semibold text-white">Explore o site</h2>
          <p className="mt-1 text-sm text-zinc-400">
            Estrutura inicial do MVP — cada área será preenchida com os dados
            reais do capítulo.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MVP_ROUTES.map((route) => (
            <a
              key={route.slug}
              href={withBasePath(route.slug)}
              className="group flex flex-col justify-between rounded-xl border border-zinc-800 bg-zinc-950 p-5 transition hover:border-zinc-600"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-semibold text-white group-hover:text-blue-400">
                    {route.title}
                  </h3>
                  <span className="rounded-full border border-zinc-700 px-2 py-0.5 text-[11px] text-zinc-400">
                    {route.status === "ativo" ? "Ativo" : "Em construção"}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {route.description}
                </p>
              </div>
              <span className="mt-4 text-xs font-medium text-zinc-500 group-hover:text-zinc-300">
                Acessar →
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* Contato rápido */}
      <section className="rounded-xl border border-zinc-800 bg-zinc-950 p-6 md:flex md:items-center md:justify-between md:gap-6">
        <div>
          <h2 className="text-lg font-semibold text-white">Fale com a equipe</h2>
          <p className="mt-1 text-sm text-zinc-400">
            Dúvidas sobre projetos, parcerias ou processo seletivo? Envie um
            e-mail para {SITE_CONFIG.contactEmail}.
          </p>
        </div>
        <a
          href={`mailto:${SITE_CONFIG.contactEmail}`}
          className="mt-4 inline-block rounded-lg border border-zinc-700 px-4 py-2 text-sm font-medium text-zinc-200 transition hover:border-zinc-500 hover:text-white md:mt-0"
        >
          Enviar e-mail
        </a>
      </section>
    </div>
  );
}
