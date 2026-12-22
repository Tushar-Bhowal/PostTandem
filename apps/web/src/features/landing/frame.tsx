import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Frame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className="relative mx-auto flex w-full max-w-[94rem] flex-col border-x border-border">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-4 border-r border-border bg-hatch sm:w-6 lg:w-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-4 border-l border-border bg-hatch sm:w-6 lg:w-10"
      />
      <div className={cn("px-7 sm:px-11 lg:px-16", className)}>{children}</div>
    </div>
  );
}
