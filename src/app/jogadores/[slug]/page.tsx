import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { asset, FUNCAO_LABEL } from "@/lib/asset";
import { getElenco, PLACEHOLDER, staticParams } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return staticParams(
    getElenco().jogadores.map((j) => ({ slug: j.slug })),
    { slug: PLACEHOLDER },
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const j = getElenco().jogadores.find((x) => x.slug === slug);
  return j ? { title: j.nick, description: j.bio?.slice(0, 160) } : {};
}

export default async function PlayerPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const j = getElenco().jogadores.find((x) => x.slug === slug);
  if (!j) notFound();
  const foto = asset(j.foto);
  return (
    <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-[minmax(0,420px)_1fr]">
      <div className="relative aspect-[3/4] overflow-hidden rounded-lg border border-line bg-surface">
        {foto ? <img src={foto} alt={j.nick} className="h-full w-full object-cover" /> : null}
      </div>
      <div className="flex min-w-0 flex-col gap-8">
        <Link href="/jogadores/" className="text-[13px] text-fg-subtle hover:text-fg">
          {j.time}
        </Link>
        <header className="flex flex-col gap-3">
          <span className="text-[13px] font-medium text-accent-fg">
            {j.funcao ? FUNCAO_LABEL[j.funcao] : "Jogador"}
            {j.pais ? `, ${j.pais}` : ""}
            {j.numero != null ? `, #${j.numero}` : ""}
          </span>
          <h1 className="display text-6xl uppercase [overflow-wrap:anywhere] sm:text-7xl md:text-8xl">
            {j.nick}
          </h1>
          {j.mostrarNome && j.nome ? <p className="text-fg-muted">{j.nome}</p> : null}
        </header>
        {j.bio ? (
          <p className="max-w-2xl whitespace-pre-line leading-relaxed text-fg-muted">{j.bio}</p>
        ) : null}
      </div>
    </div>
  );
}
