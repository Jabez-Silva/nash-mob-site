"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

/**
 * Filtro por categoria no próprio navegador (site estático). Os cards são renderizados
 * no servidor; aqui só se escolhe qual grupo aparece.
 */
export function TutorialFilter({
  categories,
  children,
}: {
  categories: { id: string; label: string; count: number }[];
  children: React.ReactNode;
}) {
  const [active, setActive] = useState<string>("todos");
  return (
    <div className="flex flex-col gap-8" data-filter={active}>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por categoria">
        {[
          { id: "todos", label: "Todos", count: categories.reduce((s, c) => s + c.count, 0) },
          ...categories,
        ].map((c) => (
          <button
            key={c.id}
            type="button"
            aria-pressed={active === c.id}
            onClick={() => setActive(c.id)}
            className={cn(
              "rounded-full border px-3 py-1 text-[13px] transition-colors",
              active === c.id
                ? "border-accent-fg text-accent-fg"
                : "border-line text-fg-muted hover:text-fg",
            )}
          >
            {c.label} <span className="tabular text-fg-subtle">{c.count}</span>
          </button>
        ))}
      </div>
      <style>
        {active === "todos"
          ? ""
          : `[data-categoria]:not([data-categoria="${active}"]){display:none}`}
      </style>
      {children}
    </div>
  );
}
