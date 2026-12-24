import { CHAPTER_EVENTS } from "@/data/events";
import { withBasePath } from "@/data/site";

export default function EventosPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-12">
      <div>
        <h1 className="text-3xl font-bold text-white md:text-4xl">Eventos</h1>
        <p className="mt-2 text-sm text-zinc-400">
          Palestras, minicursos, hackathons e encontros abertos do capítulo.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {CHAPTER_EVENTS.map((ev) => (
          <article
            key={ev.slug}
            className="flex flex-col justify-between rounded-xl border border-zinc-800 bg-zinc-950 p-6"
          >
            <div>
              {ev.coverImage ? (
                <img
                  src={withBasePath(ev.coverImage)}
                  alt={ev.title}
                  className="mb-4 h-44 w-full rounded-lg object-cover"
                />
              ) : (
                <div className="mb-4 flex h-44 items-center justify-center rounded-lg border border-dashed border-zinc-800 text-xs text-zinc-500">
                  Banner do evento pendente
                </div>
              )}
              <div className="flex items-center justify-between gap-2 text-xs text-zinc-400">
                <span>{ev.dateLabel}</span>
                <span className="rounded-full border border-zinc-700 px-2 py-0.5">
                  {ev.status === "upcoming" ? "Próximo" : "Encerrado"}
                </span>
              </div>
              <h2 className="mt-2 text-xl font-semibold text-white">{ev.title}</h2>
              <p className="mt-1 text-xs text-zinc-500">{ev.location}</p>
              <p className="mt-3 text-sm text-zinc-300">{ev.summary}</p>
            </div>

            {ev.registrationUrl && (
              <a
                href={ev.registrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-block w-fit rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500"
              >
                Inscrever-se
              </a>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
