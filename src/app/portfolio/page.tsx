import { PORTFOLIO_PROJECTS } from "@/data/portfolio";
import { withBasePath } from "@/data/site";

export default function PortfolioPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-12">
      <div>
        <h1 className="text-3xl font-bold text-white md:text-4xl">Portfólio</h1>
        <p className="mt-2 text-sm text-zinc-400">
          Projetos técnicos, protótipos e iniciativas desenvolvidas pelos membros.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {PORTFOLIO_PROJECTS.map((project) => (
          <article
            key={project.slug}
            className="flex flex-col justify-between rounded-xl border border-zinc-800 bg-zinc-950 p-6"
          >
            <div>
              {project.coverImage ? (
                <img
                  src={withBasePath(project.coverImage)}
                  alt={project.title}
                  className="mb-4 h-44 w-full rounded-lg object-cover"
                />
              ) : (
                <div className="mb-4 flex h-44 items-center justify-center rounded-lg border border-dashed border-zinc-800 text-xs text-zinc-500">
                  Imagem do projeto pendente
                </div>
              )}
              <p className="text-xs font-medium text-blue-400">{project.area}</p>
              <h2 className="mt-1 text-xl font-semibold text-white">{project.title}</h2>
              <p className="mt-2 text-sm text-zinc-300">{project.summary}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-zinc-800 bg-zinc-900 px-2.5 py-1 text-xs text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-block text-sm font-medium text-blue-400 hover:underline"
              >
                Ver repositório →
              </a>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
