import { cn } from "@/lib/cn";

/**
 * Assinatura visual "Lineup": um radar abstrato (geometria própria, não um mapa da Valve)
 * com a trajetória de uma smoke: ponto de arremesso, arco e nuvem no ponto de impacto.
 * Anima uma vez ao carregar; respeita prefers-reduced-motion (regra global em styles.css).
 */
export function LineupRadar({
  className,
  animate = true,
}: {
  className?: string;
  animate?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 400 400"
      className={cn("h-full w-full", className)}
      role="img"
      aria-label="Trajetória de uma smoke sobre um radar"
    >
      <defs>
        <pattern id="nash-grid" width="25" height="25" patternUnits="userSpaceOnUse">
          <path d="M25 0H0V25" fill="none" stroke="rgba(241,241,244,0.06)" strokeWidth="1" />
        </pattern>
        <radialGradient id="nash-smoke" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#c768f3" stopOpacity="0.55" />
          <stop offset="70%" stopColor="#c768f3" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#c768f3" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="400" fill="url(#nash-grid)" />
      {/* Paredes: blocos de um bombsite fictício */}
      <g fill="rgba(241,241,244,0.07)" stroke="rgba(241,241,244,0.16)" strokeWidth="1">
        <path d="M40 60h120v40H80v90H40z" />
        <path d="M230 40h130v120h-40V80h-90z" />
        <path d="M60 270h90v90H60z" />
        <path d="M250 230h110v40h-70v90h-40z" />
        <rect x="180" y="180" width="34" height="34" />
      </g>
      {/* Trajetória */}
      <path
        d="M96 330 C 120 170, 230 110, 300 150"
        fill="none"
        stroke="#c768f3"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="4 7"
        className={animate ? "nash-arc" : undefined}
      />
      <circle cx="96" cy="330" r="5" fill="#f1f1f4" />
      <circle cx="96" cy="330" r="11" fill="none" stroke="rgba(241,241,244,0.4)" />
      <circle
        cx="300"
        cy="150"
        r="46"
        fill="url(#nash-smoke)"
        className={animate ? "nash-smoke" : undefined}
      />
      <circle cx="300" cy="150" r="4" fill="#c768f3" />
      <style>{`
        .nash-arc { stroke-dashoffset: 420; animation: nash-draw 1.6s var(--ease-out) 0.3s forwards; }
        .nash-smoke { transform-origin: 300px 150px; transform: scale(0.2); opacity: 0; animation: nash-bloom 1.2s var(--ease-out) 1.6s forwards; }
        @keyframes nash-draw { to { stroke-dashoffset: 0; } }
        @keyframes nash-bloom { to { transform: scale(1); opacity: 1; } }
      `}</style>
    </svg>
  );
}
