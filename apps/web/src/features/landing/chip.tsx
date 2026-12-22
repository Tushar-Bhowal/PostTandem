import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const tones = {
  neutral: "border-border bg-secondary/70 text-secondary-foreground",
  primary: "border-primary/35 bg-background text-primary",
  success: "border-success/35 bg-background text-success",
  warning: "border-warning/35 bg-background text-warning",
  info: "border-info/35 bg-background text-info",
} as const;

export function Chip({
  tone = "neutral",
  children,
  className,
}: {
  tone?: keyof typeof tones;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-sm border px-2 py-0.5 font-mono text-[11px] font-medium whitespace-nowrap [&_svg]:size-3",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
