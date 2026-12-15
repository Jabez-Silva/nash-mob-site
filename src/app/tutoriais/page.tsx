import type { Metadata } from "next";
import { Empty } from "@/components/empty";
import { PageTitle } from "@/components/page-title";
import { TutorialCard } from "@/components/tutorial-card";
import { TutorialFilter } from "@/components/tutorial-filter";
import { CATEGORIAS, getTutoriais } from "@/lib/content";

export const metadata: Metadata = {
  title: "Tutoriais",
  description:
    "Guias da NASH MOB para evoluir no Counter-Strike 2: fundamentos, utilitárias, mapas, funções e treino.",
};

export default function TutorialsPage() {
  const list = getTutoriais();
  const categories = (Object.keys(CATEGORIAS) as (keyof typeof CATEGORIAS)[])
    .map((id) => ({
      id,
      label: CATEGORIAS[id],
      count: list.filter((t) => t.categoria === id).length,
    }))
    .filter((c) => c.count > 0);
  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-12 px-6 py-20">
      <PageTitle sub="Guias para evoluir no Counter-Strike 2, do básico ao jogo em equipe. Para lineups com posição e mira, veja o Tactics.">
        Tutoriais
      </PageTitle>
      {list.length === 0 ? (
        <Empty title="Os primeiros guias chegam em breve" />
      ) : (
        <TutorialFilter categories={categories}>
          {categories.map((c) => (
            <section key={c.id} data-categoria={c.id} className="flex flex-col gap-5">
              <h2 className="text-lg font-semibold">{c.label}</h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {list
                  .filter((t) => t.categoria === c.id)
                  .map((t) => (
                    <TutorialCard key={t.slug} t={t} />
                  ))}
              </div>
            </section>
          ))}
        </TutorialFilter>
      )}
    </div>
  );
}
