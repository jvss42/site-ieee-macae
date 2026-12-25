"use client";

import { ABOUT_CONTENT } from "@/data/about";
import { MVP_ROUTES, SITE_CONFIG, withBasePath } from "@/data/site";
import { HeaderVisibility } from "@/components/HeaderVisibility";
import { Header } from "@/components/Header";

export default function HomePage() {
  return (
    <div className="pb-16">
      <section className="relative flex min-h-svh flex-col items-center justify-center bg-[#0d2240] px-4 text-center text-white">
        <div className="mx-auto max-w-3xl space-y-4">
          <div className="flex items-center justify-center">
            <img
              src={withBasePath(SITE_CONFIG.logo.src)}
              alt={SITE_CONFIG.logo.alt}
	      className="h-28 w-28 rounded-full object-cover md:h-32 md:w-32"
            />
          </div>
          <h1 className="text-3xl font-bold tracking-tight md:text-5xl">
            Instituto Federal Fluminense
	    Campus Macaé
          </h1>
          <p className="text-xl font-medium text-slate-200 md:text-2xl">
            IEEE Student Branch
          </p>
        </div>

        <a
          href="#" onClick={(e) => { e.preventDefault(); document.getElementById("inicio-conteudo")?.scrollIntoView({ behavior: "smooth" }); }}
          aria-label="Rolar para o portal"
          className="absolute bottom-8 left-1/2 inline-flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full border border-white/40 text-lg text-white transition hover:bg-white/15"
        >
          ↓
        </a>

        <div id="hero-sentinel" className="pointer-events-none absolute bottom-0 h-px w-full" />
      </section>

      <HeaderVisibility>
 	<Header />
      </HeaderVisibility>

      <div 
	id="inicio-conteudo"
	className="mx-auto max-w-6xl scroll-mt-14 space-y-16 px-4 pt-6"
      >
	{/* Missão, Visão, Valores e rotas */}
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
                
              </p>
            </div>
            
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

        
      <section id="sobre" className="scroll-mt-14 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-6">
        <h2 className="text-2xl font-bold text-[var(--text-main)]">Sobre</h2>
        <p className="mt-2 text-sm text-[var(--text-muted)]">História, missão e organização do IEEE IFF Macaé.</p>
      </section>
      <section id="portfolio" className="scroll-mt-14 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-6">
        <h2 className="text-2xl font-bold text-[var(--text-main)]">Portfólio</h2>
        <p className="mt-2 text-sm text-[var(--text-muted)]">Projetos técnicos, equipes e entregas do capítulo.</p>
      </section>
      <section id="processo-seletivo" className="scroll-mt-14 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-6">
        <h2 className="text-2xl font-bold text-[var(--text-main)]">Processo Seletivo</h2>
        <p className="mt-2 text-sm text-[var(--text-muted)]">Etapas, requisitos e cronograma para novos membros.</p>
      </section>
      <section id="eventos" className="scroll-mt-14 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-6">
        <h2 className="text-2xl font-bold text-[var(--text-main)]">Eventos</h2>
        <p className="mt-2 text-sm text-[var(--text-muted)]">Palestras, workshops, hackathons e calendário.</p>
      </section>
      <section id="produtos" className="scroll-mt-14 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-6">
        <h2 className="text-2xl font-bold text-[var(--text-main)]">Produtos</h2>
        <p className="mt-2 text-sm text-[var(--text-muted)]">Materiais, kits e iniciativas institucionais.</p>
      </section>

            <section id="membros" className="scroll-mt-14 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-6">
        <h2 className="text-2xl font-bold text-[var(--text-main)]">Membros</h2>
        <p className="mt-2 text-sm text-[var(--text-muted)]">
          Diretoria, coordenadores e integrantes ativos do IEEE IFF Macaé.
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <article className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-4">
            <h3 className="font-semibold text-[var(--text-main)]">Nome do Membro</h3>
            <p className="mt-1 text-xs text-[var(--text-muted)]">Cargo / Equipe</p>
          </article>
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
