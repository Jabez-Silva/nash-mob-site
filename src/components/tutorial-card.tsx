import Link from "next/link";
import { TutorialArt } from "@/components/tutorial-art";
import { asset } from "@/lib/asset";
import { CATEGORIAS, NIVEIS, type Tutorial } from "@/lib/content";

export function TutorialCard({ t }: { t: Tutorial }) {
  const capa = asset(t.capa);
  return (
    <Link
      href={`/tutoriais/${t.slug}/`}
      className="group flex flex-col overflow-hidden rounded-lg border border-line bg-surface transition-colors hover:border-line-strong"
    >
      <div className="relative aspect-[16/9] overflow-hidden bg-plum">
        {capa ? (
          <img
            src={capa}
            alt=""
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <TutorialArt categoria={t.categoria} />
        )}
        {t.video ? (
          <span className="absolute right-3 top-3 rounded-full bg-void/80 px-2.5 py-1 text-[11.5px] text-fg">
            Vídeo
          </span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <span className="text-[12.5px] text-accent-fg">{CATEGORIAS[t.categoria]}</span>
        <h3 className="text-lg font-semibold leading-snug transition-colors group-hover:text-accent-fg">
          {t.titulo}
        </h3>
        <p className="line-clamp-3 text-sm leading-relaxed text-fg-muted">{t.resumo}</p>
        <span className="mt-auto pt-3 text-[12.5px] text-fg-subtle">
          {NIVEIS[t.nivel]}, {t.minutos} min de leitura
        </span>
      </div>
    </Link>
  );
}
