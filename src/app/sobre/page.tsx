import type { Metadata } from "next";
import Link from "next/link";
import Markdown from "react-markdown";
import { LineupRadar } from "@/components/lineup-radar";
import { asset } from "@/lib/asset";
import { getElenco, getSite, getSobre } from "@/lib/content";

export const metadata: Metadata = { title: "Sobre", description: "Quem é a NASH MOB." };

export default function AboutPage() {
  const site = getSite();
  const sobre = getSobre();
  const elenco = getElenco();
  const facts = [
    site.fundadaEm ? ["Fundada em", site.fundadaEm] : null,
    site.cidade ? ["Base", site.cidade] : null,
    elenco.jogadores.length ? ["No elenco", String(elenco.jogadores.length)] : null,
  ].filter(Boolean) as [string, string][];
  return (
    <div className="mx-auto grid max-w-7xl gap-16 px-6 py-20 lg:grid-cols-[1fr_minmax(0,420px)]">
      <article className="flex max-w-2xl flex-col gap-10">
        <h1 className="display text-[clamp(56px,8vw,112px)] uppercase">
          {site.sobreTitulo ?? "Sobre a NASH MOB"}
        </h1>
        {sobre ? (
          <div className="prose-nash">
            <Markdown skipHtml urlTransform={(u) => (u.startsWith("imagens/") ? asset(u)! : u)}>
              {sobre}
            </Markdown>
          </div>
        ) : (
          <p className="text-lg leading-relaxed text-fg-muted">
            A NASH MOB é uma organização de Counter-Strike 2 com time competitivo, biblioteca tática
            própria e uma comunidade que joga junto.
          </p>
        )}
        {facts.length ? (
          <dl className="grid grid-cols-2 gap-6 border-t border-line pt-8 sm:grid-cols-3">
            {facts.map(([l, v]) => (
              <div key={l} className="flex flex-col gap-1">
                <dt className="label">{l}</dt>
                <dd className="display tabular text-4xl uppercase">{v}</dd>
              </div>
            ))}
          </dl>
        ) : null}
        <div className="flex flex-wrap gap-3">
          <Link
            href="/jogadores/"
            className="inline-flex h-11 items-center rounded-md bg-accent px-5 text-sm font-medium text-accent-ink hover:bg-accent-hover"
          >
            Conhecer o elenco
          </Link>
          {site.redes.discord ? (
            <a
              href={site.redes.discord}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex h-11 items-center rounded-md border border-line px-5 text-sm font-medium hover:bg-surface"
            >
              Fazer parte da comunidade
            </a>
          ) : null}
        </div>
      </article>
      <div className="relative hidden aspect-square self-start overflow-hidden rounded-lg bg-plum lg:block">
        <LineupRadar animate={false} />
      </div>
    </div>
  );
}
