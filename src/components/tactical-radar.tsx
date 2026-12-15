import { cn } from "@/lib/cn";

export type RadarLineup = {
  id: string;
  href?: string;
  label: string;
  color: string;
  throw: { x: number; y: number };
  land: { x: number; y: number };
  path: string; // de trajectoryPath(), em espaço 1000x1000
  dim?: boolean;
};

/**
 * Radar tático: imagem do radar (quando enviada no CONTROL) ou grade abstrata,
 * com cada lineup desenhado como arremesso → arco → impacto. Renderizado no servidor.
 */
export function TacticalRadar({
  imageUrl,
  lineups,
  className,
  activeId,
}: {
  imageUrl?: string | null;
  lineups: RadarLineup[];
  className?: string;
  activeId?: string;
}) {
  return (
    <div
      className={cn(
        "relative aspect-square overflow-hidden rounded-lg border border-line bg-base",
        className,
      )}
    >
      {imageUrl ? (
        <img
          src={imageUrl}
          alt=""
          className="absolute inset-0 h-full w-full object-contain opacity-80"
        />
      ) : (
        <div
          aria-hidden
          className="absolute inset-0 [background-image:linear-gradient(rgba(241,241,244,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(241,241,244,0.05)_1px,transparent_1px)] [background-size:5%_5%]"
        />
      )}
      <svg
        viewBox="0 0 1000 1000"
        className="absolute inset-0 h-full w-full"
        role="img"
        aria-label="Lineups no radar"
      >
        {lineups.map((l) => {
          const active = activeId === l.id;
          const g = (
            <g
              key={l.id}
              data-lineup={l.href ? undefined : l.id}
              opacity={l.dim ? 0.25 : 1}
              className="transition-opacity"
            >
              <title>{l.label}</title>
              <path
                d={l.path}
                fill="none"
                stroke={l.color}
                strokeWidth={active ? 4 : 2.5}
                strokeDasharray="6 9"
                strokeLinecap="round"
              />
              <circle
                cx={l.throw.x * 1000}
                cy={l.throw.y * 1000}
                r={active ? 9 : 7}
                fill="#f1f1f4"
                stroke="#050507"
                strokeWidth="2"
              />
              <circle
                cx={l.land.x * 1000}
                cy={l.land.y * 1000}
                r={active ? 26 : 18}
                fill={l.color}
                fillOpacity={0.22}
                stroke={l.color}
                strokeWidth="2"
              />
              {/* Área de clique maior que o desenho */}
              <circle cx={l.land.x * 1000} cy={l.land.y * 1000} r="34" fill="transparent" />
            </g>
          );
          return l.href ? (
            <a
              key={l.id}
              data-lineup={l.id}
              href={l.href}
              aria-label={l.label}
              className="focus:outline-none [&:focus-visible_circle]:stroke-[#c768f3]"
            >
              {g}
            </a>
          ) : (
            g
          );
        })}
      </svg>
    </div>
  );
}
