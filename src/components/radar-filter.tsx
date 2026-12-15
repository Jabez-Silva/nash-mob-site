"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

type Item = { slug: string; lado: string; utilitaria: string };

/**
 * Filtros do Tactics (lado e utilitária) aplicados no navegador: o radar e a lista
 * são renderizados no build; aqui só se escondem os itens fora do filtro via CSS.
 */
export function RadarFilter({
  items,
  utilities,
  children,
}: {
  items: Item[];
  utilities: { id: string; label: string }[];
  children: React.ReactNode;
}) {
  const [lado, setLado] = useState<"todos" | "t" | "ct">("todos");
  const [tipo, setTipo] = useState<string>("todos");
  const visible = (i: Item) =>
    (lado === "todos" || i.lado === lado || i.lado === "any") &&
    (tipo === "todos" || i.utilitaria === tipo);
  const hidden = items.filter((i) => !visible(i)).map((i) => i.slug);
  const chip = (on: boolean) =>
    cn(
      "rounded-full border px-3 py-1 text-[13px] transition-colors",
      on ? "border-accent-fg text-accent-fg" : "border-line text-fg-muted hover:text-fg",
    );
  const presentTypes = utilities.filter((u) => items.some((i) => i.utilitaria === u.id));
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filtros">
        {(["todos", "t", "ct"] as const).map((l) => (
          <button
            key={l}
            type="button"
            aria-pressed={lado === l}
            onClick={() => setLado(l)}
            className={chip(lado === l)}
          >
            {{ todos: "Ambos os lados", t: "TR", ct: "CT" }[l]}
          </button>
        ))}
        {presentTypes.length > 1 ? (
          <>
            <span aria-hidden className="mx-1 w-px bg-line" />
            <button
              type="button"
              aria-pressed={tipo === "todos"}
              onClick={() => setTipo("todos")}
              className={chip(tipo === "todos")}
            >
              Todas
            </button>
            {presentTypes.map((u) => (
              <button
                key={u.id}
                type="button"
                aria-pressed={tipo === u.id}
                onClick={() => setTipo(u.id)}
                className={chip(tipo === u.id)}
              >
                {u.label}
              </button>
            ))}
          </>
        ) : null}
      </div>
      {hidden.length ? (
        <style>{hidden.map((s) => `[data-lineup="${s}"]`).join(",") + "{display:none}"}</style>
      ) : null}
      {hidden.length === items.length ? (
        <p className="text-sm text-fg-muted">Nenhum lineup com esses filtros.</p>
      ) : null}
      {children}
    </div>
  );
}
