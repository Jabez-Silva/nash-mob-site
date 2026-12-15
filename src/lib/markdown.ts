import GithubSlugger from "github-slugger";

export type TocItem = { depth: 2 | 3; text: string; id: string };

/** Remove marcações simples de um título (**negrito**, `código`, [link](url)). */
export function plainHeading(s: string) {
  return s
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[*_`]/g, "")
    .trim();
}

/** Sumário a partir dos títulos ## e ### (ignora blocos de código). Mesmo algoritmo de id usado na renderização. */
export function tableOfContents(markdown: string): TocItem[] {
  const slugger = new GithubSlugger();
  const toc: TocItem[] = [];
  let inFence = false;
  for (const line of markdown.split(/\r?\n/)) {
    if (/^\s*```/.test(line)) inFence = !inFence;
    if (inFence) continue;
    const m = /^(##|###)\s+(.+?)\s*#*\s*$/.exec(line);
    if (!m) continue;
    const text = plainHeading(m[2]!);
    toc.push({ depth: m[1] === "##" ? 2 : 3, text, id: slugger.slug(text) });
  }
  return toc;
}
