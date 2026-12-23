import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

export function Bento({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <Reveal className={cn("grid auto-rows-min gap-3.5 sm:grid-cols-6 lg:grid-cols-12", className)}>
      {children}
    </Reveal>
  );
}

export function BentoTile({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("relative isolate min-w-0 overflow-hidden rounded-md border border-white/12 bg-card shadow-[inset_0_1px_0_oklch(1_0_0/6%)] motion-safe:transition-[border-color,background-color] motion-safe:duration-200 focus-within:border-primary/45 hover:border-white/25", className)}>
      {children}
    </div>
  );
}
