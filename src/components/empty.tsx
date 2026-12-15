import type { ReactNode } from "react";

export function Empty({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-lg border border-dashed border-line px-6 py-16 text-center">
      <span className="text-sm text-fg">{title}</span>
      {children ? <span className="max-w-sm text-sm text-fg-subtle">{children}</span> : null}
    </div>
  );
}
