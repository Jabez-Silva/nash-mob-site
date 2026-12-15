/** Caminho de arquivo em /public considerando o subcaminho do GitHub Pages. */
export function asset(path: string | null | undefined) {
  if (!path) return null;
  if (/^https?:\/\//.test(path)) return path;
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/${path.replace(/^\/+/, "")}`;
}

/** Converte um link do YouTube em endereço de incorporação sem cookies. */
export function youtubeEmbed(url: string | null | undefined) {
  if (!url) return null;
  const m = /(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/.exec(url);
  return m ? `https://www.youtube-nocookie.com/embed/${m[1]}?rel=0` : null;
}

export const FUNCAO_LABEL: Record<string, string> = {
  igl: "IGL",
  awper: "AWPer",
  entry: "Entry",
  suporte: "Suporte",
  lurker: "Lurker",
  rifler: "Rifler",
  coach: "Coach",
  analista: "Analista",
};
