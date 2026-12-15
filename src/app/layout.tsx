import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Wordmark } from "@/components/wordmark";
import { JsonLd } from "@/components/json-ld";
import { SiteHeader } from "@/components/site-header";
import { getSite } from "@/lib/content";
import { archivo } from "./fonts";
import "./globals.css";

const SITE_URL = process.env.SITE_URL ?? "http://localhost:3200";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "NASH MOB", template: "%s | NASH MOB" },
  description: "Organização de Counter-Strike 2.",
  openGraph: { siteName: "NASH MOB", locale: "pt_BR", type: "website" },
};

export const viewport: Viewport = { themeColor: "#050507", colorScheme: "dark" };

const SOCIAL_LABEL = {
  x: "X",
  instagram: "Instagram",
  youtube: "YouTube",
  twitch: "Twitch",
  tiktok: "TikTok",
  discord: "Discord",
} as const;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const site = getSite();
  const socials = Object.entries(site.redes).filter(([, v]) => v) as [
    keyof typeof SOCIAL_LABEL,
    string,
  ][];
  return (
    <html lang="pt-BR" className={archivo.variable}>
      <body className="flex min-h-dvh flex-col bg-void">
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-ink"
        >
          Pular para o conteúdo
        </a>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "SportsOrganization",
            name: "NASH MOB",
            sport: "Counter-Strike 2",
            url: SITE_URL,
            ...(site.email ? { email: site.email } : {}),
            ...(socials.length ? { sameAs: socials.map(([, href]) => href) } : {}),
          }}
        />
        <SiteHeader discord={site.redes.discord ?? null} />
        <main id="conteudo" className="flex-1">
          {children}
        </main>
        <footer className="border-t border-line/70">
          <div className="mx-auto grid max-w-7xl gap-8 px-6 py-12 md:grid-cols-[1fr_auto]">
            <div className="flex flex-col gap-3">
              <Wordmark className="text-sm" />
              {site.frase ? <p className="max-w-sm text-sm text-fg-muted">{site.frase}</p> : null}
              {site.email ? (
                <a
                  href={`mailto:${site.email}`}
                  className="w-fit text-sm text-fg-muted hover:text-accent-fg"
                >
                  {site.email}
                </a>
              ) : null}
            </div>
            {socials.length ? (
              <ul
                className="flex flex-wrap gap-x-6 gap-y-2 self-start text-sm"
                aria-label="Redes sociais"
              >
                {socials.map(([k, href]) => (
                  <li key={k}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="text-fg-muted transition-colors hover:text-accent-fg"
                    >
                      {SOCIAL_LABEL[k]}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
          <div className="mx-auto flex max-w-7xl flex-col gap-2 border-t border-line/50 px-6 py-6 text-xs text-fg-subtle md:flex-row md:justify-between">
            <span>© {new Date().getFullYear()} NASH MOB</span>
            <span>
              Counter-Strike 2 é marca da Valve Corporation. Este site não é afiliado à Valve.{" "}
              <Link
                href="/privacidade/"
                className="underline-offset-2 hover:text-fg hover:underline"
              >
                Privacidade
              </Link>
            </span>
          </div>
        </footer>
      </body>
    </html>
  );
}
