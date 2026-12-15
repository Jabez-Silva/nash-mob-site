import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type Tone = "neutral" | "accent" | "ct" | "t" | "danger";

const tones: Record<Tone, string> = {
  neutral: "border-line text-fg-muted",
  accent: "border-accent-fg/40 text-accent-fg",
  ct: "border-team-ct/40 text-team-ct",
  t: "border-team-t/40 text-team-t",
  danger: "border-danger/40 text-danger",
};

export function Badge({
  tone = "neutral",
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement> & { tone?: Tone }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2 py-0.5 text-[11.5px] font-medium leading-4",
        tones[tone],
        className,
      )}
      {...props}
    />
  );
}
