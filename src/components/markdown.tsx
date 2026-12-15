import GithubSlugger from "github-slugger";
import type { ReactNode } from "react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { asset } from "@/lib/asset";
import { plainHeading } from "@/lib/markdown";

function text(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(text).join("");
  if (node && typeof node === "object" && "props" in node)
    return text((node as { props: { children?: ReactNode } }).props.children);
  return "";
}

/**
 * Markdown do conteúdo: sem HTML bruto (seguro), tabelas GFM, títulos com âncora
 * (mesmos ids do sumário) e imagens relativas resolvidas para o subcaminho do Pages.
 */
export function Prose({ children }: { children: string }) {
  const slugger = new GithubSlugger();
  const heading = (Tag: "h2" | "h3") =>
    function H({ children: c }: { children?: ReactNode }) {
      const id = slugger.slug(plainHeading(text(c)));
      return (
        <Tag id={id} className="group scroll-mt-24">
          {c}
          <a
            href={`#${id}`}
            aria-label="Link para esta seção"
            className="ml-2 text-fg-subtle no-underline opacity-0 transition-opacity group-hover:opacity-100 focus:opacity-100"
          >
            #
          </a>
        </Tag>
      );
    };
  return (
    <div className="prose-nash">
      <Markdown
        skipHtml
        remarkPlugins={[remarkGfm]}
        urlTransform={(u) => (u.startsWith("imagens/") ? asset(u)! : u)}
        components={{
          h2: heading("h2"),
          h3: heading("h3"),
          a: ({ href, children: c }) => (
            <a
              href={href}
              {...(href && /^https?:/.test(href)
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
            >
              {c}
            </a>
          ),
          table: ({ children: c }) => (
            <div className="overflow-x-auto rounded-lg border border-line">
              <table>{c}</table>
            </div>
          ),
        }}
      >
        {children}
      </Markdown>
    </div>
  );
}
