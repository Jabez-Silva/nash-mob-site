import Link from "next/link";
import { LineupRadar } from "@/components/lineup-radar";

export default function NotFound() {
  return (
    <div className="mx-auto grid max-w-5xl items-center gap-12 px-6 py-20 md:grid-cols-[1fr_360px]">
      <div className="flex flex-col gap-6">
        <h1 className="display text-[clamp(72px,12vw,160px)] uppercase">
          404
          <span className="block text-[0.42em] text-fg-subtle">Fora do mapa.</span>
        </h1>
        <p className="max-w-md text-fg-muted">
          Essa página não existe. Volte para o início ou veja as partidas.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex h-11 items-center rounded-md bg-accent px-5 text-sm font-medium text-accent-ink hover:bg-accent-hover"
          >
            Voltar ao início
          </Link>
          <Link
            href="/partidas/"
            className="inline-flex h-11 items-center rounded-md border border-line px-5 text-sm font-medium hover:bg-surface"
          >
            Ver partidas
          </Link>
        </div>
      </div>
      <div className="hidden aspect-square overflow-hidden rounded-lg bg-plum md:block">
        <LineupRadar animate={false} />
      </div>
    </div>
  );
}
