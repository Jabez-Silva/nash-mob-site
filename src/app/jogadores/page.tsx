import type { Metadata } from "next";
import { Empty } from "@/components/empty";
import { PageTitle } from "@/components/page-title";
import { PlayerCard } from "@/components/player-card";
import { getElenco } from "@/lib/content";

export const metadata: Metadata = { title: "Jogadores", description: "Elenco da NASH MOB." };

export default function PlayersPage() {
  const { times, jogadores } = getElenco();
  const ordered = [...times].sort((a, b) =>
    a.tipo === b.tipo ? 0 : a.tipo === "principal" ? -1 : 1,
  );
  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-16 px-6 py-20">
      <PageTitle>Jogadores</PageTitle>
      {jogadores.length === 0 ? (
        <Empty title="Elenco em definição">O roster será anunciado em breve.</Empty>
      ) : (
        ordered.map((t) => {
          const list = jogadores.filter((j) => j.time === t.nome);
          return list.length ? (
            <section key={t.nome} className="flex flex-col gap-6">
              <h2 className="label">{t.nome}</h2>
              <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
                {list.map((j) => (
                  <PlayerCard key={j.slug} j={j} />
                ))}
              </div>
            </section>
          ) : null;
        })
      )}
    </div>
  );
}
