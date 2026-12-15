"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { Wordmark } from "@/components/wordmark";

const NAV = [
  { href: "/jogadores/", label: "Jogadores" },
  { href: "/partidas/", label: "Partidas" },
  { href: "/tactics/", label: "Tactics" },
  { href: "/tutoriais/", label: "Tutoriais" },
  { href: "/noticias/", label: "Notícias" },
  { href: "/conquistas/", label: "Conquistas" },
  { href: "/sobre/", label: "Sobre" },
];

export function SiteHeader({ discord }: { discord: string | null }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  // Fecha o menu ao navegar e com Esc.
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const active = (href: string) =>
    path === href || path === href.replace(/\/$/, "") || path.startsWith(href);

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-void/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-6">
        <Link href="/" aria-label="NASH MOB, início">
          <Wordmark className="text-sm" />
        </Link>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Principal">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active(item.href) ? "page" : undefined}
              className={cn(
                "text-sm transition-colors",
                active(item.href) ? "text-fg" : "text-fg-muted hover:text-fg",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          {discord ? (
            <a
              href={discord}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex h-9 items-center rounded-md bg-accent px-4 text-[13px] font-medium text-accent-ink transition-colors hover:bg-accent-hover"
            >
              Entrar no Discord
            </a>
          ) : null}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line text-fg lg:hidden"
          >
            <span className="sr-only">{open ? "Fechar menu" : "Abrir menu"}</span>
            <svg
              aria-hidden
              viewBox="0 0 20 20"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            >
              {open ? <path d="M5 5l10 10M15 5L5 15" /> : <path d="M3 6h14M3 10h14M3 14h14" />}
            </svg>
          </button>
        </div>
      </div>
      {open ? (
        <nav
          id="menu-mobile"
          aria-label="Principal"
          className="border-t border-line bg-void lg:hidden"
        >
          <ul className="mx-auto flex max-w-7xl flex-col px-6 py-3">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active(item.href) ? "page" : undefined}
                  className={cn(
                    "display block py-3 text-3xl uppercase",
                    active(item.href) ? "text-accent-fg" : "text-fg",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
