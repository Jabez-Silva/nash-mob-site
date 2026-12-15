import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { Prose } from "@/components/markdown";
import { TacticalRadar } from "@/components/tactical-radar";
import { asset, youtubeEmbed } from "@/lib/asset";
import {
  CATEGORIAS,
  getLineups,
  getSite,
  getTutoriais,
  NIVEIS,
  PLACEHOLDER,
  staticParams,
} from "@/lib/content";
import { formatDate } from "@/lib/dates";
import { mapLabel } from "@/lib/maps";
import { tableOfContents } from "@/lib/markdown";
import { trajectoryPath, UTILITY_COLOR, UTILITY_LABEL } from "@/lib/tactics";

export const dynamicParams = false;

export function generateStaticParams() {
  return staticParams(
    getTutoriais().map((t) => ({ slug: t.slug })),
    { slug: PLACEHOLDER },
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const t = getTutoriais().find((x) => x.slug === slug);
  if (!t) return {};
  const capa = asset(t.capa);
  return {
    title: t.titulo,
    description: t.resumo,
    openGraph: {
      title: t.titulo,
      description: t.resumo,
      type: "article",
      images: capa ? [capa] : undefined,
    },
  };
}

export default async function TutorialPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const all = getTutoriais();
  const t = all.find((x) => x.slug === slug);
  if (!t) notFound();
  const toc = tableOfContents(t.corpo);
  const video = youtubeEmbed(t.video);
  const lineups = getLineups().filter((l) => t.lineups.includes(l.slug));
  const sameCat = all.filter((x) => x.categoria === t.categoria);
  const i = sameCat.findIndex((x) => x.slug === t.slug);
  const prev = sameCat[i - 1];
  const next = sameCat[i + 1];
  const site = getSite();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: t.titulo,
    description: t.resumo,
    datePublished: t.data.slice(0, 10),
    inLanguage: "pt-BR",
    author: { "@type": "Organization", name: "NASH MOB" },
    publisher: {
      "@type": "Organization",
      name: "NASH MOB",
      ...(site.email ? { email: site.email } : {}),
    },
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-16">
      <JsonLd data={jsonLd} />
      <nav aria-label="Trilha" className="mb-8 flex flex-wrap gap-2 text-[13px] text-fg-subtle">
        <Link href="/tutoriais/" className="hover:text-fg">
          Tutoriais
        </Link>
        <span aria-hidden>/</span>
        <span>{CATEGORIAS[t.categoria]}</span>
      </nav>
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_260px]">
        <article className="flex min-w-0 max-w-3xl flex-col gap-8">
          <header className="flex flex-col gap-4">
            <h1 className="text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
              {t.titulo}
            </h1>
            <p className="text-lg leading-relaxed text-fg-muted">{t.resumo}</p>
            <dl className="flex flex-wrap gap-x-6 gap-y-1 text-[13px]">
              <div className="flex gap-1.5">
                <dt className="text-fg-subtle">Nível</dt>
                <dd>{NIVEIS[t.nivel]}</dd>
              </div>
              <div className="flex gap-1.5">
                <dt className="text-fg-subtle">Leitura</dt>
                <dd>{t.minutos} min</dd>
              </div>
              {t.mapa ? (
                <div className="flex gap-1.5">
                  <dt className="text-fg-subtle">Mapa</dt>
                  <dd>{mapLabel(t.mapa)}</dd>
                </div>
              ) : null}
              <div className="flex gap-1.5">
                <dt className="text-fg-subtle">Atualizado em</dt>
                <dd>{formatDate(t.data)}</dd>
              </div>
            </dl>
          </header>
          {video ? (
            <iframe
              src={video}
              title={`Vídeo: ${t.titulo}`}
              className="aspect-video w-full rounded-lg border border-line"
              allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
            />
          ) : t.capa ? (
            <img
              src={asset(t.capa)!}
              alt=""
              className="aspect-[16/9] w-full rounded-lg border border-line object-cover"
            />
          ) : null}
          <Prose>{t.corpo}</Prose>

          {lineups.length ? (
            <section className="flex flex-col gap-4 border-t border-line pt-8">
              <h2 className="text-xl font-semibold">Lineups deste guia</h2>
              <ul className="grid gap-4 sm:grid-cols-2">
                {lineups.map((l) => (
                  <li key={l.slug}>
                    <Link
                      href={`/tactics/${l.mapa}/${l.slug}/`}
                      className="group flex gap-4 rounded-lg border border-line p-3 hover:border-line-strong"
                    >
                      <TacticalRadar
                        className="w-24 shrink-0"
                        lineups={[
                          {
                            id: l.slug,
                            label: l.titulo,
                            color: UTILITY_COLOR[l.utilitaria],
                            throw: l.arremesso,
                            land: l.impacto,
                            path: trajectoryPath(l.arremesso, l.impacto),
                          },
                        ]}
                      />
                      <span className="flex flex-col gap-1">
                        <span className="text-sm font-medium group-hover:text-accent-fg">
                          {l.titulo}
                        </span>
                        <span className="text-[12.5px] text-fg-subtle">
                          {UTILITY_LABEL[l.utilitaria]}, {mapLabel(l.mapa)}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {prev || next ? (
            <nav
              aria-label="Outros guias da categoria"
              className="grid gap-3 border-t border-line pt-8 sm:grid-cols-2"
            >
              {prev ? (
                <Link
                  href={`/tutoriais/${prev.slug}/`}
                  className="flex flex-col gap-1 rounded-lg border border-line p-4 hover:border-line-strong"
                >
                  <span className="text-[12.5px] text-fg-subtle">Anterior</span>
                  <span className="text-sm font-medium">{prev.titulo}</span>
                </Link>
              ) : (
                <span />
              )}
              {next ? (
                <Link
                  href={`/tutoriais/${next.slug}/`}
                  className="flex flex-col gap-1 rounded-lg border border-line p-4 text-right hover:border-line-strong"
                >
                  <span className="text-[12.5px] text-fg-subtle">Próximo</span>
                  <span className="text-sm font-medium">{next.titulo}</span>
                </Link>
              ) : null}
            </nav>
          ) : null}
        </article>

        {toc.length > 1 ? (
          <aside className="hidden lg:block">
            <nav
              aria-label="Nesta página"
              className="sticky top-24 flex flex-col gap-2 border-l border-line pl-4 text-[13px]"
            >
              <span className="mb-1 font-semibold text-fg">Nesta página</span>
              {toc.map((h) => (
                <a
                  key={h.id}
                  href={`#${h.id}`}
                  className={`text-fg-muted transition-colors hover:text-accent-fg ${h.depth === 3 ? "pl-3" : ""}`}
                >
                  {h.text}
                </a>
              ))}
            </nav>
          </aside>
        ) : null}
      </div>
    </div>
  );
}
