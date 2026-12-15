import Link from "next/link";
import { LineupRadar } from "@/components/lineup-radar";
import { asset } from "@/lib/asset";
import { formatDate } from "@/lib/dates";

export function PostCard({
  slug,
  titulo,
  resumo,
  capa,
  data,
}: {
  slug: string;
  titulo: string;
  resumo?: string | null;
  capa?: string | null;
  data: string;
}) {
  const img = asset(capa);
  return (
    <Link href={`/noticias/${slug}/`} className="group flex flex-col gap-4">
      <div className="aspect-[16/9] overflow-hidden rounded-lg border border-line bg-surface">
        {img ? (
          <img
            src={img}
            alt=""
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div aria-hidden className="h-full w-full bg-plum p-6 opacity-80">
            <LineupRadar animate={false} />
          </div>
        )}
      </div>
      <div className="flex flex-col gap-2">
        <time className="label" dateTime={data}>
          {formatDate(data)}
        </time>
        <h3 className="text-lg font-medium leading-snug transition-colors group-hover:text-accent-fg">
          {titulo}
        </h3>
        {resumo ? <p className="line-clamp-2 text-sm text-fg-muted">{resumo}</p> : null}
      </div>
    </Link>
  );
}
