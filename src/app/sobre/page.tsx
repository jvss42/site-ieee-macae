import { ABOUT_CONTENT, TEAM_MEMBERS } from "@/data/about";
import { SITE_CONFIG, withBasePath } from "@/data/site";

export default function SobrePage() {
  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-12">
      <section className="space-y-4">
        <p className="text-xs font-semibold uppercase tracking-widest text-blue-400">
          {SITE_CONFIG.institution}
        </p>
        <h1 className="text-3xl font-bold text-white md:text-4xl">Sobre o IEEE IFF Macaé</h1>
        <p className="max-w-3xl text-zinc-300">{ABOUT_CONTENT.mission}</p>
        <p className="max-w-3xl text-sm text-zinc-400">{ABOUT_CONTENT.vision}</p>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {ABOUT_CONTENT.pillars.map((pillar) => (
          <div
            key={pillar}
            className="rounded-xl border border-zinc-800 bg-zinc-950 p-5 text-sm text-zinc-200"
          >
            {pillar}
          </div>
        ))}
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Equipe</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM_MEMBERS.map((member) => (
            <article
              key={member.id}
              className="rounded-xl border border-zinc-800 bg-zinc-950 p-5"
            >
              {member.image ? (
                <img
                  src={withBasePath(member.image)}
                  alt={member.name}
                  className="mb-4 h-40 w-full rounded-lg object-cover"
                />
              ) : (
                <div className="mb-4 flex h-40 items-center justify-center rounded-lg border border-dashed border-zinc-800 text-xs text-zinc-500">
                  Foto pendente (Mídia)
                </div>
              )}
              <h3 className="font-semibold text-white">{member.name}</h3>
              <p className="text-xs text-blue-400">{member.role}</p>
              <p className="mt-2 text-sm text-zinc-400">{member.bio}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
