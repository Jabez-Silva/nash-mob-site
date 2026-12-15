import type { MetadataRoute } from "next";
import { getElenco, getLineups, getNoticias } from "@/lib/content";

export const dynamic = "force-static";
const SITE = process.env.SITE_URL ?? "http://localhost:3200";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "",
    "/jogadores/",
    "/partidas/",
    "/tactics/",
    "/noticias/",
    "/conquistas/",
    "/sobre/",
    "/privacidade/",
  ];
  return [
    ...pages.map((p) => ({ url: `${SITE}${p || "/"}` })),
    ...getElenco().jogadores.map((j) => ({ url: `${SITE}/jogadores/${j.slug}/` })),
    ...getNoticias().map((n) => ({
      url: `${SITE}/noticias/${n.slug}/`,
      lastModified: n.data.slice(0, 10),
    })),
    ...getLineups().map((l) => ({ url: `${SITE}/tactics/${l.mapa}/${l.slug}/` })),
  ];
}
