/** Utilitários do NASH TACTICS. */
export const UTILITY_LABEL = {
  smoke: "Smoke",
  flash: "Flash",
  molotov: "Molotov",
  he: "HE",
  decoy: "Decoy",
} as const;
export const SIDE_LABEL = { t: "TR", ct: "CT", any: "Ambos" } as const;
export const TECHNIQUE_LABEL = {
  stand: "Parado",
  jump_throw: "Jump-throw",
  run_throw: "Correndo",
  walk_throw: "Andando",
  crouch: "Agachado",
  right_click: "Botão direito",
  left_right_click: "Esquerdo + direito",
  run_jump_throw: "Correndo + pulo",
} as const;
export const DIFFICULTY_LABEL = { 1: "Fácil", 2: "Média", 3: "Difícil" } as const;

/** Cor por utilitária, usada só no radar (dado), nunca como decoração. */
export const UTILITY_COLOR = {
  smoke: "#c768f3",
  flash: "#f1f1f4",
  molotov: "#e8833a",
  he: "#4cc38a",
  decoy: "#6c6f7b",
} as const;

/** Arco de trajetória (Bézier quadrática) entre arremesso e impacto, curvado para "cima" do vetor. */
export function trajectoryPath(
  from: { x: number; y: number },
  to: { x: number; y: number },
  w = 1000,
  h = 1000,
) {
  const x1 = from.x * w,
    y1 = from.y * h,
    x2 = to.x * w,
    y2 = to.y * h;
  const mx = (x1 + x2) / 2,
    my = (y1 + y2) / 2;
  const dx = x2 - x1,
    dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const bend = Math.min(len * 0.28, 160);
  const cx = mx + (-dy / len) * bend,
    cy = my + (dx / len) * bend;
  return `M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
}
