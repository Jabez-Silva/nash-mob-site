import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TacticalRadar } from "@/components/tactical-radar";
import { asset, youtubeEmbed } from "@/lib/asset";
import { getLineups, PLACEHOLDER, staticParams } from "@/lib/content";
import { CS2_MAPS } from "@/lib/maps";
import { radarImage } from "@/lib/radar";
import {
  DIFFICULTY_LABEL,
  SIDE_LABEL,
  TECHNIQUE_LABEL,
  trajectoryPath,
  UTILITY_COLOR,
  UTILITY_LABEL,
} from "@/lib/tactics";

export const dynamicParams = false;

export function generateStaticParams() {
  return staticParams(
    getLineups().map((l) => ({ mapa: l.mapa, slug: l.slug })),
    { mapa: PLACEHOLDER, slug: PLACEHOLDER },
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const l = getLineups().find((x) => x.slug === slug);
  return l
    ? { title: `${l.titulo} (${CS2_MAPS[l.mapa]})`, description: l.descricao?.slice(0, 160) }
    : {};
}

export default async function LineupPage({
  params,
}: {
  params: Promise<{ mapa: string; slug: string }>;
}) {
  const { mapa, slug } = await params;
  const l = getLineups().find((x) => x.slug === slug && x.mapa === mapa);
  if (!l) notFound();
  const video = youtubeEmbed(l.video);
  const steps = [
    ["Posição", "Onde ficar", asset(l.imagens.posicao)],
    ["Mira", "O ponto exato", asset(l.imagens.mira)],
    ["Resultado", "Onde cai", asset(l.imagens.resultado)],
  ] as const;
  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-16">
      <header className="flex flex-col gap-2">
        <Link href={`/tactics/${mapa}/`} className="text-[13px] text-fg-subtle hover:text-fg">
          {CS2_MAPS[mapa]}
        </Link>
        <h1 className="text-4xl font-semibold tracking-tight">{l.titulo}</h1>
        <dl className="flex flex-wrap gap-x-6 gap-y-1 text-[13px]">
          <div className="flex gap-1.5">
            <dt className="text-fg-subtle">Utilitária</dt>
            <dd style={{ color: UTILITY_COLOR[l.utilitaria] }}>{UTILITY_LABEL[l.utilitaria]}</dd>
          </div>
          <div className="flex gap-1.5">
            <dt className="text-fg-subtle">Lado</dt>
            <dd>{SIDE_LABEL[l.lado]}</dd>
          </div>
          <div className="flex gap-1.5">
            <dt className="text-fg-subtle">Técnica</dt>
            <dd>{TECHNIQUE_LABEL[l.tecnica]}</dd>
          </div>
          <div className="flex gap-1.5">
            <dt className="text-fg-subtle">Dificuldade</dt>
            <dd>{DIFFICULTY_LABEL[l.dificuldade]}</dd>
          </div>
        </dl>
      </header>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
        <div className="flex flex-col gap-6">
          {video ? (
            <iframe
              src={video}
              title={`Vídeo: ${l.titulo}`}
              className="aspect-video w-full rounded-lg border border-line"
              allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
            />
          ) : null}
          {steps.some(([, , img]) => img) ? (
            <ol className="grid gap-3 md:grid-cols-3">
              {steps.map(([title, text, img], i) => (
                <li key={title} className="flex flex-col gap-2">
                  <div className="aspect-video overflow-hidden rounded-lg border border-line bg-surface">
                    {img ? (
                      <img
                        src={img}
                        alt={`${title}: ${l.titulo}`}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="flex h-full items-center justify-center text-[12.5px] text-fg-subtle">
                        Sem imagem
                      </span>
                    )}
                  </div>
                  <span className="text-sm font-medium">
                    {i + 1}. {title} <span className="font-normal text-fg-subtle">{text}</span>
                  </span>
                </li>
              ))}
            </ol>
          ) : null}
          {l.descricao ? (
            <p className="max-w-2xl whitespace-pre-line leading-relaxed text-fg-muted">
              {l.descricao}
            </p>
          ) : null}
        </div>
        <TacticalRadar
          className="self-start"
          imageUrl={radarImage(mapa)}
          activeId={l.slug}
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
      </div>
    </div>
  );
}
