import type { Tutorial } from "@/lib/content";

const L = "#c768f3";
const W = "#f1f1f4";

/** Ilustração por categoria, no mesmo traço do radar: cada uma mostra o assunto do guia. */
const ART: Record<Tutorial["categoria"], React.ReactNode> = {
  // Linha da cabeça e mira no ponto onde o inimigo aparece
  fundamentos: (
    <>
      <path
        d="M40 124V36h70v88M210 124V36h70v88"
        fill="none"
        stroke={W}
        strokeOpacity=".18"
        strokeWidth="2"
      />
      <path d="M20 72H300" stroke={L} strokeWidth="2" strokeDasharray="5 8" />
      <circle cx="160" cy="72" r="15" fill="none" stroke={W} strokeWidth="2" />
      <path
        d="M160 49v13M160 82v13M137 72h13M170 72h13"
        stroke={W}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </>
  ),
  // Arremesso por cima da parede até a fumaça
  utilitarias: (
    <>
      <path d="M150 60h16v72h-16z" fill={W} fillOpacity=".14" />
      <path
        d="M64 120C104 16 204 12 246 100"
        fill="none"
        stroke={L}
        strokeWidth="2"
        strokeDasharray="5 8"
        strokeLinecap="round"
      />
      <circle cx="64" cy="120" r="5" fill={W} />
      <circle cx="246" cy="104" r="26" fill={L} fillOpacity=".22" stroke={L} strokeWidth="2" />
    </>
  ),
  // Planta com dois bombs e os caminhos até eles
  mapas: (
    <>
      <path
        d="M60 30h74v34h52V30h74v44h-40v56H100V74H60z"
        fill={W}
        fillOpacity=".06"
        stroke={W}
        strokeOpacity=".3"
        strokeWidth="2"
      />
      <path
        d="M160 122V96l-63-44M160 96l63-44"
        fill="none"
        stroke={L}
        strokeWidth="2"
        strokeDasharray="5 8"
      />
      <circle cx="97" cy="52" r="11" fill={L} fillOpacity=".25" stroke={L} strokeWidth="2" />
      <circle cx="223" cy="52" r="11" fill={L} fillOpacity=".25" stroke={L} strokeWidth="2" />
    </>
  ),
  // Cinco jogadores em formação, um à frente
  funcoes: (
    <>
      <path
        d="M160 36 110 78M160 36l50 42M110 78l-40 44M210 78l40 44"
        stroke={W}
        strokeOpacity=".22"
        strokeWidth="2"
      />
      <circle cx="160" cy="36" r="11" fill={L} />
      {[
        [110, 78],
        [210, 78],
        [70, 122],
        [250, 122],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="9" fill="none" stroke={W} strokeWidth="2" />
      ))}
    </>
  ),
  // Dois jogadores com ângulos que se cruzam no mesmo ponto
  equipe: (
    <>
      <path d="M78 112 226 40v34zM112 128 226 40v34z" fill={L} fillOpacity=".14" />
      <path d="M78 112 226 57M112 128 226 57" stroke={L} strokeWidth="2" strokeDasharray="5 8" />
      <circle cx="78" cy="112" r="8" fill={W} />
      <circle cx="112" cy="128" r="8" fill={W} />
      <circle cx="226" cy="57" r="12" fill="none" stroke={L} strokeWidth="2" />
    </>
  ),
  // Semana de treino: sete sessões, uma em destaque
  treino: (
    <>
      <path d="M56 126H264" stroke={W} strokeOpacity=".3" strokeWidth="2" />
      {[38, 56, 46, 72, 60, 84, 20].map((h, i) => (
        <rect
          key={i}
          x={62 + i * 29}
          y={126 - h}
          width="18"
          height={h}
          rx="3"
          fill={i === 5 ? L : W}
          fillOpacity={i === 5 ? 0.9 : 0.16}
        />
      ))}
    </>
  ),
};

export function TutorialArt({ categoria }: { categoria: Tutorial["categoria"] }) {
  return (
    <svg viewBox="0 0 320 160" aria-hidden className="h-full w-full">
      {ART[categoria]}
    </svg>
  );
}
