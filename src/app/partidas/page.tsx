import type { Metadata } from "next";
import { Empty } from "@/components/empty";
import { PageTitle } from "@/components/page-title";
import { getPartidas } from "@/lib/content";
import { formatDate, formatShort } from "@/lib/dates";
import { mapLabel } from "@/lib/maps";

export const metadata: Metadata = { title: "Partidas" };

export default function MatchesPage() {
  const partidas = getPartidas();
  const proximas = partidas.filter((p) => p.status !== "encerrada").reverse();
  const resultados = partidas.filter((p) => p.status === "encerrada");
  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-14 px-6 py-20">
      <PageTitle>Partidas</PageTitle>
      {proximas.length ? (
        <section className="flex flex-col gap-4">
          <h2 className="text-lg font-semibold">Próximas</h2>
          <ul className="divide-y divide-line rounded-lg border border-line">
            {proximas.map((p) => (
              <li
                key={p.id}
                className="flex flex-wrap items-center justify-between gap-3 px-5 py-4"
              >
                <span className="min-w-0 [overflow-wrap:anywhere]">
                  {p.time ?? "NASH MOB"} <span className="text-fg-subtle">vs</span> {p.adversario}
                  {p.competicao ? (
                    <span className="block text-xs text-fg-subtle">{p.competicao}</span>
                  ) : null}
                </span>
                <span className="text-sm text-fg-muted">
                  {p.status === "ao_vivo" ? (
                    <span className="text-accent-fg">● Ao vivo</span>
                  ) : (
                    formatDate(p.data, true)
                  )}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      <section className="flex flex-col gap-4">
        <h2 className="text-lg font-semibold">Resultados</h2>
        {resultados.length === 0 ? (
          <Empty title="Nenhum resultado publicado ainda" />
        ) : (
          <ul className="divide-y divide-line rounded-lg border border-line">
            {resultados.map((p) => {
              const won = (p.placarNos ?? 0) > (p.placarEles ?? 0);
              return (
                <li
                  key={p.id}
                  className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-4 md:grid-cols-[130px_minmax(0,1fr)_110px_90px]"
                >
                  <span className="hidden text-xs text-fg-subtle md:block">
                    {formatShort(p.data)}
                  </span>
                  <span className="flex min-w-0 flex-col [overflow-wrap:anywhere]">
                    <span>
                      {p.time ?? "NASH MOB"} <span className="text-fg-subtle">vs</span>{" "}
                      {p.adversario}
                    </span>
                    {p.competicao ? (
                      <span className="text-xs text-fg-subtle">{p.competicao}</span>
                    ) : null}
                    <span className="text-xs text-fg-subtle md:hidden">
                      {formatShort(p.data)}
                      {p.mapa ? `, ${mapLabel(p.mapa)}` : ""}
                    </span>
                  </span>
                  <span className="hidden text-sm text-fg-muted md:block">
                    {p.mapa ? mapLabel(p.mapa) : ""}
                  </span>
                  <span
                    className={`display tabular text-right text-3xl ${won ? "text-accent-fg" : "text-fg-subtle"}`}
                  >
                    {p.placarNos ?? "-"}:{p.placarEles ?? "-"}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
