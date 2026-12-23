"use client";

import { Check, CircleAlert, FileVideo, LockKeyhole, RefreshCw } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { Bento, BentoTile } from "./bento";
import { Frame } from "./frame";
import { EASE_OUT } from "./motion-provider";
import { PlatformMark } from "./platform-mark";
import { SectionHeading } from "./section-heading";
import { useDemoSequence } from "./use-demo-sequence";

const holds = [1000, 1450];

export function Features() {
  const { ref, step, reduce } = useDemoSequence(holds);
  const status = ["Upload failed", "Retrying Instagram", "Live after retry"][step];
  const StatusIcon = step === 0 ? CircleAlert : step === 1 ? RefreshCw : Check;

  return (
    <section id="features" className="border-b border-border">
      <Frame className="py-16 sm:py-22">
        <SectionHeading eyebrow="Publishing controls" title="You make the call. Each post keeps its own status." />
        <Bento className="mt-8 sm:mt-10">
          <BentoTile className="p-5 sm:col-span-6 sm:p-6 lg:col-span-6">
            <div ref={ref} className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-2xl font-semibold tracking-tight">Retry a single channel</h3>
              <span className="text-xs text-muted-foreground">Example release</span>
            </div>
            <ul className="mt-4 divide-y divide-border border-y border-border text-sm">
              <li className="flex min-h-13 flex-wrap items-center justify-between gap-x-2 gap-y-1 py-2.5">
                <span className="inline-flex items-center gap-2.5"><PlatformMark platform="youtube" className="size-5" /> YouTube</span>
                <span className="inline-flex items-center gap-1.5 text-success"><Check className="size-4" aria-hidden="true" /> Live</span>
              </li>
              <li className="relative flex min-h-13 flex-wrap items-center justify-between gap-x-2 gap-y-1 py-2.5">
                <span className="inline-flex items-center gap-2.5"><PlatformMark platform="instagram" className="size-5" /> Instagram</span>
                <motion.span key={status} initial={reduce ? false : { opacity: 0.4, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduce ? 0 : 0.24, ease: EASE_OUT }} className={cn("inline-flex items-center gap-1.5", step === 0 ? "text-warning" : step === 1 ? "text-primary" : "text-success")}>
                  <StatusIcon className="size-4" aria-hidden="true" />{status}
                </motion.span>
                <motion.span aria-hidden="true" initial={false} animate={{ scaleX: step === 0 ? 0 : step === 1 ? 0.88 : 1, opacity: step === 1 ? 1 : 0 }} transition={{ duration: reduce ? 0 : step === 1 ? 0.95 : 0.25, ease: EASE_OUT }} className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-primary" />
              </li>
            </ul>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">The Instagram retry runs on its own. The live YouTube post stays in place.</p>
          </BentoTile>
          <BentoTile className="bg-primary/7 p-5 sm:col-span-3 sm:p-6 lg:col-span-3">
            <LockKeyhole className="size-6 text-primary" aria-hidden="true" />
            <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight">One approval</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">See each title, caption, cover, and time before confirming. Then the schedule runs independently of the AI chat.</p>
          </BentoTile>
          <BentoTile className="bg-background p-5 sm:col-span-3 sm:p-6 lg:col-span-3">
            <FileVideo className="size-6 text-primary" aria-hidden="true" />
            <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight">Keep the original</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Your source stays intact. If a platform needs a conversion, preview it before it goes live.</p>
          </BentoTile>
        </Bento>
      </Frame>
    </section>
  );
}
