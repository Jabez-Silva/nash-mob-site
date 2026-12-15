/** Mapas competitivos do CS2. Lista editável: o Active Duty muda ao longo das temporadas. */
export const CS2_MAPS: Record<string, string> = {
  de_ancient: "Ancient",
  de_anubis: "Anubis",
  de_dust2: "Dust II",
  de_inferno: "Inferno",
  de_mirage: "Mirage",
  de_nuke: "Nuke",
  de_overpass: "Overpass",
  de_train: "Train",
  de_vertigo: "Vertigo",
};

export function mapLabel(map: string | null | undefined) {
  if (!map) return "—";
  return CS2_MAPS[map] ?? map.replace(/^de_/, "").replace(/^\w/, (c) => c.toUpperCase());
}

/** Extrai o mapa do nome de arquivo da demo do MatchZy (formato padrão inclui {MAP}). */
export function mapFromDemoFilename(filename: string) {
  return /(de|cs|ar)_[a-z0-9]+/i.exec(filename)?.[0]?.toLowerCase() ?? null;
}
