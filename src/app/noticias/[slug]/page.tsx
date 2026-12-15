import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import { JsonLd } from "@/components/json-ld";
import { asset } from "@/lib/asset";
import { getNoticias, PLACEHOLDER, staticParams } from "@/lib/content";
import { formatDate } from "@/lib/dates";

export const dynamicParams = false;

export function generateStaticParams() {
  return staticParams(
    getNoticias().map((n) => ({ slug: n.slug })),
    { slug: PLACEHOLDER },
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const n = getNoticias().find((x) => x.slug === slug);
  if (!n) return {};
  const capa = asset(n.capa);
  return {
    title: n.titulo,
    description: n.resumo ?? undefined,
    openGraph: {
      title: n.titulo,
      description: n.resumo ?? undefined,
      images: capa ? [capa] : undefined,
      type: "article",
    },
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const n = getNoticias().find((x) => x.slug === slug);
  if (!n) notFound();
  const capa = asset(n.capa);
  return (
    <article className="mx-auto flex max-w-3xl flex-col gap-10 px-6 py-20">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "NewsArticle",
          headline: n.titulo,
          description: n.resumo ?? undefined,
          datePublished: n.data.slice(0, 10),
          inLanguage: "pt-BR",
          author: { "@type": "Organization", name: "NASH MOB" },
        }}
      />
      <header className="flex flex-col gap-4">
        <time className="label" dateTime={n.data}>
          {formatDate(n.data)}
        </time>
        <h1 className="text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
          {n.titulo}
        </h1>
        {n.resumo ? <p className="text-lg leading-relaxed text-fg-muted">{n.resumo}</p> : null}
      </header>
      {capa ? (
        <img
          src={capa}
          alt=""
          className="aspect-[16/9] w-full rounded-lg border border-line object-cover"
        />
      ) : null}
      <div className="prose-nash">
        <Markdown skipHtml urlTransform={(u) => (u.startsWith("imagens/") ? asset(u)! : u)}>
          {n.corpo}
        </Markdown>
      </div>
    </article>
  );
}
