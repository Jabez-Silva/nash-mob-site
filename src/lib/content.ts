/**
 * Conteúdo da vitrine: arquivos em /content, lidos e validados durante o build.
 * Um arquivo inválido interrompe o build com a mensagem do campo com problema,
 * para nunca publicar um site quebrado.
 */
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { parse as parseYaml } from "yaml";
import { z } from "zod";
import { CS2_MAPS } from "./maps";

// Mensagens de validação em português (quem edita o conteúdo lê os erros na aba Actions).
z.config(z.locales.ptBR());

// CONTENT_DIR troca a pasta de conteúdo (ex.: fixtures de teste de estresse). Padrão: content/.
const ROOT = join(process.cwd(), process.env.CONTENT_DIR ?? "content");
const slug = z
  .string()
  .regex(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    "use só letras minúsculas, números e hífens (ex.: meu-jogador)",
  );
const data = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}([T ]\d{2}:\d{2})?$/, "use AAAA-MM-DD ou AAAA-MM-DD HH:MM");
const opt = <T extends z.ZodTypeAny>(s: T) => s.optional().nullable();
const url = z.url().refine((u) => u.startsWith("https://"), "use um link https");
/** Imagem: link https ou arquivo que exista em public/ (ex.: imagens/foto.jpg). */
const imagem = z
  .string()
  .refine(
    (p) =>
      /^https:\/\//.test(p) || existsSync(join(process.cwd(), "public", p.replace(/^\/+/, ""))),
    "arquivo não encontrado em public/ (envie a imagem para public/imagens/ e confira o nome)",
  );
const mapa = z
  .string()
  .refine((m) => m in CS2_MAPS, `mapa inválido (use: ${Object.keys(CS2_MAPS).join(", ")})`);

export const siteSchema = z.object({
  frase: opt(z.string().max(200)),
  sobreTitulo: opt(z.string().max(100)),
  fundadaEm: opt(z.string().regex(/^(19|20)\d{2}$/)),
  cidade: opt(z.string().max(80)),
  email: opt(z.email()),
  redes: z
    .object({
      x: opt(url),
      instagram: opt(url),
      youtube: opt(url),
      twitch: opt(url),
      tiktok: opt(url),
      discord: opt(url),
    })
    .default({}),
});

const funcao = z.enum([
  "igl",
  "awper",
  "entry",
  "suporte",
  "lurker",
  "rifler",
  "coach",
  "analista",
]);
export const elencoSchema = z.object({
  times: z
    .array(
      z.object({
        nome: z.string().min(1),
        tipo: z.enum(["principal", "academy"]).default("principal"),
      }),
    )
    .default([]),
  jogadores: z
    .array(
      z.object({
        slug,
        nick: z.string().min(1).max(32),
        nome: opt(z.string().max(80)),
        mostrarNome: z.boolean().default(false),
        funcao: opt(funcao),
        pais: opt(z.string().regex(/^[A-Z]{2}$/, "use 2 letras maiúsculas (ex.: BR)")),
        numero: opt(z.number().int().min(0).max(99)),
        time: z.string().min(1),
        foto: opt(imagem),
        bio: opt(z.string().max(2000)),
      }),
    )
    .default([]),
});

export const partidaSchema = z.object({
  id: slug,
  data,
  adversario: z.string().min(1),
  competicao: opt(z.string()),
  mapa: opt(mapa),
  placarNos: opt(z.number().int().min(0)),
  placarEles: opt(z.number().int().min(0)),
  status: z.enum(["agendada", "ao_vivo", "encerrada"]).default("encerrada"),
  time: opt(z.string()),
});

export const conquistaSchema = z.object({
  titulo: z.string().min(1),
  evento: opt(z.string()),
  colocacao: opt(z.number().int().min(1)),
  data: opt(data),
  descricao: opt(z.string().max(1000)),
  imagem: opt(imagem),
});

const ponto = z.object({ x: z.number().min(0).max(1), y: z.number().min(0).max(1) });
export const lineupSchema = z.object({
  slug,
  mapa,
  titulo: z.string().min(3),
  lado: z.enum(["t", "ct", "any"]),
  utilitaria: z.enum(["smoke", "flash", "molotov", "he", "decoy"]),
  tecnica: z
    .enum([
      "stand",
      "jump_throw",
      "run_throw",
      "walk_throw",
      "crouch",
      "right_click",
      "left_right_click",
      "run_jump_throw",
    ])
    .default("stand"),
  dificuldade: z.union([z.literal(1), z.literal(2), z.literal(3)]).default(1),
  arremesso: ponto,
  impacto: ponto,
  descricao: opt(z.string()),
  imagens: z
    .object({ posicao: opt(imagem), mira: opt(imagem), resultado: opt(imagem) })
    .default({}),
  video: opt(
    url.refine((u) => /youtube\.com|youtu\.be/.test(u), "por enquanto, só vídeos do YouTube"),
  ),
});

export const noticiaSchema = z.object({
  titulo: z.string().min(3),
  data,
  resumo: opt(z.string().max(300)),
  capa: opt(imagem),
});

/** ["0","mapa"] → "item 1, campo mapa" (mais claro para quem edita pelo GitHub). */
function where(path: PropertyKey[]) {
  const parts = path.map((k) => (typeof k === "number" ? `item ${k + 1}` : `campo ${String(k)}`));
  return parts.length ? parts.join(", ") : "arquivo";
}

function readJson<T extends z.ZodTypeAny>(
  file: string,
  schema: T,
  fallback: z.input<T>,
): z.infer<T> {
  const path = join(ROOT, file);
  const raw = existsSync(path) ? JSON.parse(readFileSync(path, "utf8")) : fallback;
  const r = schema.safeParse(raw);
  if (!r.success) {
    const i = r.error.issues[0]!;
    throw new Error(`content/${file} (${where(i.path)}): ${i.message}`);
  }
  return r.data;
}

/** "---\nchave: valor\n---\ntexto" → { meta, corpo } */
function frontmatter(text: string) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(text);
  return m ? { meta: parseYaml(m[1]!) as unknown, corpo: m[2]! } : { meta: {}, corpo: text };
}

export function getSite() {
  return readJson("site.json", siteSchema, {});
}

export function getSobre() {
  const path = join(ROOT, "sobre.md");
  return existsSync(path) ? readFileSync(path, "utf8") : null;
}

export function getElenco() {
  const e = readJson("elenco.json", elencoSchema, {});
  for (const j of e.jogadores) {
    if (!e.times.some((t) => t.nome === j.time))
      throw new Error(
        `content/elenco.json: o jogador "${j.nick}" está no time "${j.time}", que não existe em "times"`,
      );
  }
  return e;
}

export function getPartidas() {
  return readJson("partidas.json", z.array(partidaSchema), []).sort((a, b) =>
    b.data.localeCompare(a.data),
  );
}

export function getConquistas() {
  return readJson("conquistas.json", z.array(conquistaSchema), []).sort((a, b) =>
    (b.data ?? "").localeCompare(a.data ?? ""),
  );
}

export function getLineups() {
  return readJson("tactics.json", z.array(lineupSchema), []);
}

export function getNoticias() {
  const dir = join(ROOT, "noticias");
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const { meta, corpo } = frontmatter(readFileSync(join(dir, f), "utf8"));
      const r = noticiaSchema.safeParse(meta);
      if (!r.success) {
        const i = r.error.issues[0]!;
        throw new Error(`content/noticias/${f} (${where(i.path)}): ${i.message}`);
      }
      return { slug: f.replace(/\.md$/, ""), ...r.data, corpo };
    })
    .sort((a, b) => b.data.localeCompare(a.data));
}

export type Jogador = ReturnType<typeof getElenco>["jogadores"][number];
export type Partida = ReturnType<typeof getPartidas>[number];

/**
 * Com `output: export`, toda rota dinâmica precisa gerar ao menos uma página. Enquanto uma
 * lista está vazia, gera uma página-reserva "em-breve" que mostra o 404 da marca.
 */
export const PLACEHOLDER = "em-breve";
export function staticParams<T extends Record<string, string>>(list: T[], placeholder: T): T[] {
  return list.length ? list : [placeholder];
}

// ---------------------------------------------------------------------------
// Tutoriais (guias em Markdown com frontmatter)
// ---------------------------------------------------------------------------
export const CATEGORIAS = {
  fundamentos: "Fundamentos",
  utilitarias: "Utilitárias",
  mapas: "Mapas",
  funcoes: "Funções",
  equipe: "Jogo em equipe",
  treino: "Treino",
} as const;

export const NIVEIS = {
  iniciante: "Iniciante",
  intermediario: "Intermediário",
  avancado: "Avançado",
} as const;

export const tutorialSchema = z.object({
  titulo: z.string().min(3).max(120),
  resumo: z.string().min(10).max(300),
  categoria: z.enum(
    Object.keys(CATEGORIAS) as [keyof typeof CATEGORIAS, ...(keyof typeof CATEGORIAS)[]],
  ),
  nivel: z.enum(["iniciante", "intermediario", "avancado"]).default("iniciante"),
  ordem: z.number().int().default(100),
  data: data,
  mapa: opt(mapa),
  capa: opt(imagem),
  video: opt(
    url.refine((u) => /youtube\.com|youtu\.be/.test(u), "por enquanto, só vídeos do YouTube"),
  ),
  lineups: z.array(z.string()).default([]),
  rascunho: z.boolean().default(false),
});

/** Palavras por minuto de leitura em português (estimativa conservadora). */
const WPM = 200;

export function getTutoriais() {
  const dir = join(ROOT, "tutoriais");
  if (!existsSync(dir)) return [];
  const lineupSlugs = new Set(getLineups().map((l) => l.slug));
  return readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const { meta, corpo } = frontmatter(readFileSync(join(dir, f), "utf8"));
      const r = tutorialSchema.safeParse(meta);
      if (!r.success) {
        const i = r.error.issues[0]!;
        throw new Error(`content/tutoriais/${f} (${where(i.path)}): ${i.message}`);
      }
      for (const s of r.data.lineups) {
        if (!lineupSlugs.has(s))
          throw new Error(
            `content/tutoriais/${f}: o lineup "${s}" não existe em content/tactics.json`,
          );
      }
      const palavras = corpo.split(/\s+/).filter(Boolean).length;
      return {
        slug: f.replace(/\.md$/, ""),
        ...r.data,
        corpo,
        minutos: Math.max(1, Math.round(palavras / WPM)),
      };
    })
    .filter((t) => !t.rascunho)
    .sort((a, b) => a.ordem - b.ordem || a.titulo.localeCompare(b.titulo, "pt-BR"));
}

export type Tutorial = ReturnType<typeof getTutoriais>[number];
