import { existsSync } from "node:fs";
import { join } from "node:path";
import { asset } from "./asset";

/** Imagem opcional do radar em public/imagens/radares/<mapa>.png|jpg|webp. */
export function radarImage(map: string) {
  for (const ext of ["png", "webp", "jpg"]) {
    const rel = `imagens/radares/${map}.${ext}`;
    if (existsSync(join(process.cwd(), "public", rel))) return asset(rel);
  }
  return null;
}
