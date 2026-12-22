"use client";

import { Clapperboard } from "lucide-react";
import { motion } from "motion/react";
import type { ComponentType, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { InstagramIcon, YouTubeIcon } from "./brand-icons";
import { Chip } from "./chip";
import { Frame } from "./frame";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";
import { useReducedMotionSafe } from "./use-reduced-motion";

function Mark({ children }: { children: ReactNode }) {
  return <span className="font-display text-base font-bold leading-none">{children}</span>;
}

const platforms: {
  name: string;
  detail: string;
  status: string;
  tone: "primary" | "neutral";
  icon: ComponentType<{ className?: string }> | null;
  mark?: string;
}[] = [
  {
    name: "YouTube",
    detail: "Shorts first, then full-length videos & retention curves",
    status: "Pilot",
    tone: "primary",
    icon: YouTubeIcon,
  },
  {
    name: "Instagram",
    detail: "Reels first, then feed posts & media insights",
    status: "Pilot",
    tone: "primary",
    icon: InstagramIcon,
  },
  {
    name: "Facebook Reels",
    detail: "Separate Page cut, schedule, and Page insights",
    status: "Roadmap",
    tone: "neutral",
    icon: null,
    mark: "f",
  },
  {
    name: "LinkedIn",
    detail: "Standalone text-led posts drafted from your script",
    status: "Roadmap",
    tone: "neutral",
    icon: null,
    mark: "in",
  },
  {
    name: "X",
    detail: "Tight posts & eligible clips with length checks",
    status: "Roadmap",
    tone: "neutral",
    icon: null,
    mark: "X",
  },
];

export function Platforms() {
  const reduce = useReducedMotionSafe();

  return (
    <section id="platforms" className="scroll-mt-16 border-b border-border">
      <Frame className="py-20 sm:py-28">
        <Reveal>
          <SectionHeading
            eyebrow="Channels & studio"
            title="One creative core. Native everywhere it goes."
            description="Prove every release and metric on YouTube and Instagram first—then carry the exact same idea into text-led channels and per-destination timeline trims without exporting twice."
          />
        </Reveal>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {platforms.map(({ name, detail, status, tone, icon: Icon, mark }, i) => (
            <li key={name}>
              <Reveal delay={(i % 3) * 0.06} className="h-full">
                <div
                  className={cn(
                    "flex h-full items-start gap-4 rounded-md border p-5",
                    tone === "primary" ? "border-primary/35 bg-card" : "border-border bg-card/45",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "grid size-11 shrink-0 place-items-center rounded-md border",
                      tone === "primary"
                        ? "border-primary/30 bg-background text-primary"
                        : "border-border bg-secondary/70 text-muted-foreground",
                    )}
                  >
                    {Icon ? <Icon className="size-5" /> : <Mark>{mark}</Mark>}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-display text-lg font-semibold leading-tight">
                        {name}
                      </span>
                      <Chip tone={tone}>{status}</Chip>
                    </span>
                    <span className="mt-1.5 block text-sm leading-relaxed text-muted-foreground">
                      {detail}
                    </span>
                  </span>
                </div>
              </Reveal>
            </li>
          ))}

          <li>
            <Reveal delay={0.12} className="h-full">
              <div className="flex h-full items-start gap-4 rounded-md border border-border bg-card/45 p-5">
                <span
                  aria-hidden="true"
                  className="grid size-11 shrink-0 place-items-center rounded-md border border-border bg-secondary/70 text-primary"
                >
                  <Clapperboard className="size-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-display text-lg font-semibold leading-tight">
                      Built-in editor
                    </span>
                    <Chip tone="neutral">Roadmap</Chip>
                  </span>
                  <span className="mt-1.5 block text-sm leading-relaxed text-muted-foreground">
                    Trim per destination from one source—chat and timeline controls edit the same
                    revision.
                  </span>
                </span>
              </div>
            </Reveal>
          </li>
        </ul>

        <Reveal delay={0.1}>
          <div className="mt-6 rounded-md border border-border bg-card/70 p-5 sm:p-7">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-primary">
                  Upcoming studio milestone
                </p>
                <h3 className="mt-1 font-display text-lg font-semibold sm:text-xl">
                  &ldquo;Start the Reel at 0:09. Keep the full intro on YouTube.&rdquo;
                </h3>
              </div>
              <span className="font-mono text-[11px] text-muted-foreground">
                1 source file · 2 rendered cuts
              </span>
            </div>

            <div aria-hidden="true" className="mt-5 space-y-2.5 rounded-md border border-border bg-background/70 p-4 font-mono text-xs">
              <div className="flex justify-between text-[10px] text-muted-foreground">
                <span>0:00</span>
                <span className="text-primary">0:09 reveal</span>
                <span>0:24</span>
                <span>0:38</span>
              </div>
              <div className="grid items-center gap-2 sm:grid-cols-[8.5rem_1fr]">
                <span className="text-muted-foreground">YouTube Short</span>
                <div className="h-6 truncate rounded-sm border border-white/20 bg-card px-2.5 leading-6 text-foreground">
                  0:00 — Full introduction + reveal — 0:38
                </div>
              </div>
              <div className="grid items-center gap-2 sm:grid-cols-[8.5rem_1fr]">
                <span className="text-primary">Instagram Reel</span>
                <div className="relative h-6 rounded-sm bg-secondary/50">
                  <motion.div
                    initial={{ left: reduce ? "24%" : "0%" }}
                    whileInView={{ left: "24%" }}
                    viewport={{ once: true, margin: "0px 0px -40px 0px" }}
                    transition={{ duration: reduce ? 0 : 0.9, delay: reduce ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-y-0 right-0 truncate rounded-sm border border-primary/50 bg-card px-2.5 leading-6 text-foreground"
                  >
                    0:09 — Opens on reveal — 0:38
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Frame>
    </section>
  );
}
