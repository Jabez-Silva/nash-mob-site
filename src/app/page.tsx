import Link from "next/link";
import { LineupRadar } from "@/components/lineup-radar";
import { PlayerCard } from "@/components/player-card";
import { PostCard } from "@/components/post-card";
import { TutorialCard } from "@/components/tutorial-card";
import { getElenco, getNoticias, getPartidas, getSite, getTutoriais } from "@/lib/content";
import { formatDate, formatShort } from "@/lib/dates";
import { mapLabel } from "@/lib/maps";

export default function HomePage() {
  const site = getSite();
  const elenco = getElenco();
  const partidas = getPartidas();
  const noticias = getNoticias().slice(0, 3);
  const tutoriais = getTutoriais()
    .filter((t) => t.nivel === "iniciante")
    .slice(0, 3);
  const principal = elenco.times.find((t) => t.tipo === "principal")?.nome;
  const lineup = elenco.jogadores.filter((j) => j.time === principal).slice(0, 5);
  const proxima = [...partidas].reverse().find((p) => p.status !== "encerrada");
  const ultima = partidas.find(
    (p) => p.status === "encerrada" && p.placarNos != null && p.placarEles != null,
  );

  return (
    <>
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-[1.15fr_1fr] md:items-center md:py-24">
          <div className="flex flex-col gap-8">
            {proxima ? (
              <>
                <span className="label">
                  {proxima.status === "ao_vivo" ? "Ao vivo agora" : "Próxima partida"}
                </span>
                <h1 className="display text-[clamp(56px,9vw,128px)] uppercase">
                  {proxima.time ?? "Nash Mob"}
                  <span className="block text-fg-subtle">vs {proxima.adversario}</span>
                </h1>
                <p className="text-fg-muted">
                  {[proxima.competicao, formatDate(proxima.data, true)].filter(Boolean).join(", ")}
                </p>
              </>
            ) : ultima ? (
              <>
                <span className="label">Último resultado, {formatShort(ultima.data)}</span>
                <Link href="/partidas/" className="group flex flex-col gap-4">
                  <span className="display tabular text-[clamp(96px,16vw,200px)]">
                    <span
                      className={ultima.placarNos! > ultima.placarEles! ? "text-accent-fg" : ""}
                    >
                      {ultima.placarNos}
                    </span>
                    <span className="text-fg-subtle">:</span>
                    {ultima.placarEles}
                  </span>
                  <span className="text-xl text-fg-muted group-hover:text-fg">
                    {ultima.time ?? "NASH MOB"} contra {ultima.adversario}
                    {ultima.mapa ? ` em ${mapLabel(ultima.mapa)}` : ""}
                  </span>
                </Link>
              </>
            ) : (
              <h1 className="display text-[clamp(64px,10vw,140px)] uppercase">
                Cada round
                <span className="block text-fg-subtle">tem um plano.</span>
              </h1>
            )}
            {site.frase ? (
              <p className="max-w-md leading-relaxed text-fg-muted">{site.frase}</p>
            ) : null}
            <div className="flex flex-wrap gap-3">
              <Link
                href={lineup.length ? "/jogadores/" : "/sobre/"}
                className="inline-flex h-11 items-center rounded-md bg-accent px-5 text-sm font-medium text-accent-ink transition-colors hover:bg-accent-hover"
              >
                {lineup.length ? "Conhecer o elenco" : "Conhecer a NASH"}
              </Link>
              {site.redes.discord ? (
                <a
                  href={site.redes.discord}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex h-11 items-center rounded-md border border-line px-5 text-sm font-medium transition-colors hover:border-line-strong hover:bg-surface"
                >
                  Fazer parte da comunidade
                </a>
              ) : null}
            </div>
          </div>
          <div className="relative aspect-square overflow-hidden rounded-lg bg-plum">
            <div
              aria-hidden
              className="absolute inset-0 bg-[radial-gradient(circle_at_75%_35%,rgba(199,104,243,0.25),transparent_60%)]"
            />
            <LineupRadar className="relative" />
          </div>
        </div>
      </section>

      {lineup.length ? (
        <section className="mx-auto max-w-7xl px-6 pt-24">
          <div className="mb-8 flex items-end justify-between gap-6">
            <h2 className="display text-5xl uppercase">Line-up</h2>
            <Link href="/jogadores/" className="text-sm text-fg-muted hover:text-accent-fg">
              Elenco completo
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
            {lineup.map((j) => (
              <PlayerCard key={j.slug} j={j} />
            ))}
          </div>
        </section>
      ) : null}

      {noticias.length ? (
        <section className="mx-auto max-w-7xl px-6 pt-24">
          <div className="mb-8 flex items-end justify-between gap-6">
            <h2 className="display text-5xl uppercase">Notícias</h2>
            <Link href="/noticias/" className="text-sm text-fg-muted hover:text-accent-fg">
              Todas as notícias
            </Link>
          </div>
          <div className="grid gap-x-6 gap-y-12 md:grid-cols-3">
            {noticias.map((n) => (
              <PostCard key={n.slug} {...n} />
            ))}
          </div>
        </section>
      ) : null}

      {tutoriais.length ? (
        <section className="mx-auto max-w-7xl px-6 pt-24">
          <div className="mb-8 flex items-end justify-between gap-6">
            <div className="flex flex-col gap-2">
              <h2 className="display text-5xl uppercase">Tutoriais</h2>
              <p className="text-sm text-fg-muted">Por onde começar a evoluir no CS2.</p>
            </div>
            <Link href="/tutoriais/" className="text-sm text-fg-muted hover:text-accent-fg">
              Todos os guias
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {tutoriais.map((t) => (
              <TutorialCard key={t.slug} t={t} />
            ))}
          </div>
        </section>
      ) : null}

      <section className="mx-auto max-w-7xl px-6 py-24">
        <h2 className="display mb-10 text-5xl uppercase">A organização</h2>
        <dl className="grid gap-x-12 border-t border-line md:grid-cols-2">
          {[
            ["Time competitivo", "Elenco, partidas e conquistas da NASH em um só lugar."],
            ["Tactics", "Lineups de smoke, flash e molotov, com posição, mira e resultado."],
            ["Comunidade", "Um lugar para quem joga Counter-Strike 2 junto com a organização."],
            ["Tutoriais", "Guias de fundamentos, utilitárias, funções e jogo em equipe."],
          ].map(([t, d]) => (
            <div key={t} className="flex flex-col gap-2 border-b border-line py-6">
              <dt className="text-lg font-semibold">
                <span className="text-accent-fg">Nash</span> {t}
              </dt>
              <dd className="max-w-md text-sm leading-relaxed text-fg-muted">{d}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
