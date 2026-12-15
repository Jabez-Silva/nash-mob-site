import type { Metadata } from "next";
import { Empty } from "@/components/empty";
import { PageTitle } from "@/components/page-title";
import { asset } from "@/lib/asset";
import { getConquistas } from "@/lib/content";
import { formatShort } from "@/lib/dates";

export const metadata: Metadata = { title: "Conquistas" };

export default function AchievementsPage() {
  const list = getConquistas();
  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-12 px-6 py-20">
      <PageTitle>Conquistas</PageTitle>
      {list.length === 0 ? (
        <Empty title="A história está começando" />
      ) : (
        <ol className="flex flex-col">
          {list.map((a, i) => (
            <li
              key={`${a.titulo}-${i}`}
              className="grid grid-cols-[80px_1fr] gap-6 border-t border-line py-8 md:grid-cols-[120px_1fr_200px]"
            >
              <span
                className={`display tabular text-5xl ${a.colocacao === 1 ? "text-accent-fg" : "text-fg-subtle"}`}
              >
                {a.colocacao ? `${a.colocacao}º` : "—"}
              </span>
              <div className="flex flex-col gap-2">
                <h2 className="text-xl font-medium">{a.titulo}</h2>
                {a.evento ? <span className="text-sm text-fg-muted">{a.evento}</span> : null}
                {a.descricao ? (
                  <p className="max-w-xl text-sm leading-relaxed text-fg-subtle">{a.descricao}</p>
                ) : null}
                {a.data ? <span className="label mt-1">{formatShort(a.data)}</span> : null}
              </div>
              {a.imagem ? (
                <img
                  src={asset(a.imagem)!}
                  alt=""
                  className="col-span-2 aspect-video w-full rounded-md border border-line object-cover md:col-span-1"
                />
              ) : null}
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
