import type { Metadata } from "next";
import Link from "next/link";
import { Empty } from "@/components/empty";
import { PageTitle } from "@/components/page-title";
import { getLineups } from "@/lib/content";
import { CS2_MAPS } from "@/lib/maps";

export const metadata: Metadata = {
  title: "Tactics",
  description: "Lineups de smoke, flash e molotov para CS2, da NASH MOB.",
};

export default function TacticsPage() {
  const lineups = getLineups();
  const maps = Object.entries(CS2_MAPS)
    .map(([m, label]) => ({ m, label, n: lineups.filter((l) => l.mapa === m).length }))
    .filter((x) => x.n > 0);
  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-12 px-6 py-20">
      <PageTitle sub="Lineups com posição, mira e resultado, organizados por mapa.">
        Tactics
      </PageTitle>
      {maps.length === 0 ? (
        <Empty title="Os primeiros lineups chegam em breve" />
      ) : (
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
          {maps.map(({ m, label, n }) => (
            <li key={m}>
              <Link
                href={`/tactics/${m}/`}
                className="group flex aspect-[4/3] flex-col justify-between rounded-lg border border-line bg-surface p-4 transition-colors hover:border-accent-fg/50 hover:bg-plum"
              >
                <span className="text-[12.5px] text-fg-subtle group-hover:text-fg-muted">
                  {n === 1 ? "1 lineup" : `${n} lineups`}
                </span>
                <span className="display text-4xl uppercase">{label}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
