import type { Metadata } from "next";
import { getSite } from "@/lib/content";

export const metadata: Metadata = { title: "Privacidade" };

export default function PrivacyPage() {
  const site = getSite();
  return (
    <article className="mx-auto flex max-w-3xl flex-col gap-8 px-6 py-20">
      <h1 className="display text-7xl uppercase">Privacidade</h1>
      <p className="leading-relaxed text-fg-muted">
        Este é um site informativo. Ele não tem cadastro, não usa cookies próprios e não coleta
        dados pessoais de quem o visita.
      </p>
      <p className="leading-relaxed text-fg-muted">
        A hospedagem é feita pelo GitHub Pages, que pode registrar dados técnicos de acesso (como o
        endereço IP) para segurança e operação do serviço. Vídeos incorporados usam o modo de
        privacidade aprimorada do YouTube (youtube-nocookie.com).
      </p>
      <p className="text-sm text-fg-subtle">
        Dúvidas:{" "}
        {site.email ? (
          <a className="text-accent-fg hover:underline" href={`mailto:${site.email}`}>
            {site.email}
          </a>
        ) : (
          "fale com a organização pelos canais oficiais"
        )}
        .
      </p>
    </article>
  );
}
