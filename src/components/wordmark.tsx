import { cn } from "@/lib/cn";

export function Wordmark({ className, suffix }: { className?: string; suffix?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-baseline gap-1.5 font-extrabold uppercase tracking-[0.08em] [font-stretch:75%]",
        className,
      )}
    >
      <span className="text-fg">Nash</span>
      <span className="text-accent-fg">Mob</span>
      {suffix ? (
        <span className="ml-1 text-[12.5px] font-medium normal-case tracking-normal text-fg-subtle">
          {suffix}
        </span>
      ) : null}
    </span>
  );
}
