export function PageTitle({ children, sub }: { children: React.ReactNode; sub?: React.ReactNode }) {
  return (
    <header className="flex max-w-3xl flex-col gap-4">
      <h1 className="display text-[clamp(56px,8vw,112px)] uppercase">{children}</h1>
      {sub ? <p className="text-lg leading-relaxed text-fg-muted">{sub}</p> : null}
    </header>
  );
}
