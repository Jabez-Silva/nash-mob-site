import Link from "next/link";
import { asset, FUNCAO_LABEL } from "@/lib/asset";
import type { Jogador } from "@/lib/content";

export function PlayerCard({ j }: { j: Jogador }) {
  const foto = asset(j.foto);
  return (
    <Link
      href={`/jogadores/${j.slug}/`}
      className="group relative flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-lg border border-line bg-surface"
    >
      {foto ? (
        <img
          src={foto}
          alt=""
          className="absolute inset-0 h-full w-full object-cover grayscale transition-[filter,transform] duration-500 ease-out group-hover:scale-[1.03] group-hover:grayscale-0"
        />
      ) : (
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,var(--color-raised),var(--color-surface))]"
        />
      )}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-void via-void/40 to-transparent"
      />
      {j.numero != null ? (
        <span className="tabular absolute right-4 top-4 text-sm text-fg-subtle">#{j.numero}</span>
      ) : null}
      <div className="relative flex flex-col gap-1 p-5">
        <span className="text-[12.5px] font-medium text-accent-fg">
          {j.funcao ? FUNCAO_LABEL[j.funcao] : "Jogador"}
          {j.pais ? `, ${j.pais}` : ""}
        </span>
        <span className="display text-4xl uppercase [overflow-wrap:anywhere]">{j.nick}</span>
      </div>
    </Link>
  );
}
