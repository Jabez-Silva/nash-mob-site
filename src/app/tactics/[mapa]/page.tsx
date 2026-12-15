import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RadarFilter } from "@/components/radar-filter";
import { TacticalRadar } from "@/components/tactical-radar";
import { getLineups, PLACEHOLDER, staticParams } from "@/lib/content";
import { CS2_MAPS } from "@/lib/maps";
import { radarImage } from "@/lib/radar";
import { SIDE_LABEL, trajectoryPath, UTILITY_COLOR, UTILITY_LABEL } from "@/lib/tactics";

export const dynamicParams = false;

export function generateStaticParams() {
  return staticParams(
    [...new Set(getLineups().map((l) => l.mapa))].map((mapa) => ({ mapa })),
    { mapa: PLACEHOLDER },
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ mapa: string }>;
}): Promise<Metadata> {
  const { mapa } = await params;
  return { title: `Lineups de ${CS2_MAPS[mapa] ?? mapa}` };
}

export default async function MapPage({ params }: { params: Promise<{ mapa: string }> }) {
  const { mapa } = await params;
  const list = getLineups().filter((l) => l.mapa === mapa);
  if (!list.length) notFound();
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 py-16">
      <header className="flex flex-col gap-1">
        <Link href="/tactics/" className="text-[13px] text-fg-subtle hover:text-fg">
          Tactics
        </Link>
        <h1 className="display text-7xl uppercase">{CS2_MAPS[mapa]}</h1>
      </header>
      <RadarFilter
        items={list.map((l) => ({ slug: l.slug, lado: l.lado, utilitaria: l.utilitaria }))}
        utilities={Object.entries(UTILITY_LABEL).map(([id, label]) => ({ id, label }))}
      >
        <div className="grid gap-8 lg:grid-cols-[minmax(0,620px)_1fr]">
          <TacticalRadar
            imageUrl={radarImage(mapa)}
            lineups={list.map((l) => ({
              id: l.slug,
              href: `${base}/tactics/${mapa}/${l.slug}/`,
              label: `${UTILITY_LABEL[l.utilitaria]}: ${l.titulo}`,
              color: UTILITY_COLOR[l.utilitaria],
              throw: l.arremesso,
              land: l.impacto,
              path: trajectoryPath(l.arremesso, l.impacto),
            }))}
          />
          <ul className="flex flex-col divide-y divide-line self-start overflow-hidden rounded-lg border border-line">
            {list.map((l) => (
              <li key={l.slug} data-lineup={l.slug}>
                <Link
                  href={`/tactics/${mapa}/${l.slug}/`}
                  className="flex items-center gap-3 px-4 py-3 hover:bg-surface"
                >
                  <span
                    aria-hidden
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ background: UTILITY_COLOR[l.utilitaria] }}
                  />
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="truncate text-sm">{l.titulo}</span>
                    <span className="text-[12.5px] text-fg-subtle">
                      {UTILITY_LABEL[l.utilitaria]}, {SIDE_LABEL[l.lado]}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </RadarFilter>
    </div>
  );
}
