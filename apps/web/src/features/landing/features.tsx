"use client";

import {
  AlertTriangle,
  CalendarCheck,
  Check,
  Gauge,
  Lock,
  MessagesSquare,
  ShieldCheck,
  Waypoints,
} from "lucide-react";
import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState, type ComponentType, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Chip } from "./chip";
import { Frame } from "./frame";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";
import { useReducedMotionSafe } from "./use-reduced-motion";

function Tile({
  icon: Icon,
  title,
  body,
  className,
  children,
  delay,
}: {
  icon: ComponentType<{ className?: string }>;
  title: string;
  body: string;
  className?: string;
  children?: ReactNode;
  delay?: number;
}) {
  return (
    <Reveal delay={delay} className={className}>
      <article className="group relative flex h-full flex-col overflow-hidden rounded-md border border-border bg-card/70 p-6 transition-colors hover:border-primary/40 sm:p-8">
        <span
          aria-hidden="true"
          className="grid size-10 place-items-center rounded-md border border-border bg-background/80 text-primary"
        >
          <Icon className="size-5" />
        </span>
        <h3 className="mt-5 font-display text-xl font-semibold tracking-tight">{title}</h3>
        <p className="mt-2.5 text-[15px] leading-relaxed text-muted-foreground">{body}</p>
        {children ? <div className="mt-6 flex-1 content-end">{children}</div> : null}
      </article>
    </Reveal>
  );
}

function ApprovalStepper({ inView, reduce }: { inView: boolean; reduce: boolean }) {
  const stages = [
    { name: "Draft v3", note: "Chatting & edits stay unscheduled" },
    { name: "Approved · v3", note: "Confirmed once by creator" },
    { name: "Scheduled", note: "1 transaction · 0 duplicates" },
  ];
  const [step, setStep] = useState(2);

  useEffect(() => {
    if (reduce || !inView) return;
    const id = window.setInterval(() => {
      setStep((s) => (s + 1) % stages.length);
    }, 2200);
    return () => window.clearInterval(id);
  }, [inView, reduce, stages.length]);

  const activeStep = reduce ? 2 : step;

  return (
    <div aria-hidden="true" className="rounded-md border border-border bg-background/60 p-3.5">
      <div className="grid grid-cols-3 gap-1.5">
        {stages.map((s, idx) => {
          const active = idx === activeStep;
          const passed = idx <= activeStep;
          return (
            <div
              key={s.name}
              className={cn(
                "rounded-sm border px-2.5 py-2 transition-colors",
                active
                  ? "border-primary/45 bg-card text-foreground"
                  : passed
                    ? "border-border bg-card/50 text-foreground"
                    : "border-border/60 bg-transparent text-muted-foreground",
              )}
            >
              <span className="block truncate font-mono text-[11px] font-medium">{s.name}</span>
            </div>
          );
        })}
      </div>
      <p className="mt-2.5 flex items-center justify-between gap-2 font-mono text-[11px] text-muted-foreground">
        <span className="truncate">{stages[activeStep].note}</span>
        <span className="shrink-0 text-primary">Idempotent</span>
      </p>
    </div>
  );
}

export function Features() {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { amount: 0.2 });
  const reduce = useReducedMotionSafe();
  const [igEdited, setIgEdited] = useState(true);

  useEffect(() => {
    if (reduce || !inView) return;
    const id = window.setInterval(() => {
      setIgEdited((v) => !v);
    }, 2800);
    return () => window.clearInterval(id);
  }, [inView, reduce]);

  const showUpdatedIg = reduce || igEdited;

  return (
    <section id="features" className="scroll-mt-16 border-b border-border">
      <Frame className="py-20 sm:py-28">
        <Reveal>
          <SectionHeading
            eyebrow="Features"
            title="Control where it matters. Automation where it doesn't."
            description="You decide every creative choice. PostTandem handles the repeatable operational work—and reports every platform state honestly."
          />
        </Reveal>

        <div ref={ref} className="mt-14 grid gap-5 lg:grid-cols-6">
          <Tile
            className="lg:col-span-3"
            icon={MessagesSquare}
            title="Edit by chat or by hand"
            body="Say “change only the Instagram caption” and your YouTube title stays untouched. Direct edits and chat edits update the exact same draft."
          >
            <div aria-hidden="true" className="space-y-2 rounded-md border border-border bg-background/60 p-3.5 text-[13px]">
              <div className="flex items-center gap-2 rounded-sm border border-border/80 bg-card/60 px-2.5 py-2">
                <span className="shrink-0 font-mono text-xs text-muted-foreground">YT</span>
                <span className="min-w-0 truncate font-medium">I built a studio in a weekend</span>
                <span className="ml-auto inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-muted-foreground">
                  <Lock className="size-3" />
                  Kept
                </span>
              </div>
              <div
                className={cn(
                  "flex items-center gap-2 rounded-sm border px-2.5 py-2 transition-colors",
                  showUpdatedIg ? "border-primary/40 bg-card" : "border-border/80 bg-card/60",
                )}
              >
                <span className="shrink-0 font-mono text-xs text-primary">IG</span>
                <motion.span
                  key={showUpdatedIg ? "edited" : "raw"}
                  initial={{ opacity: reduce ? 1 : 0.4 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: reduce ? 0 : 0.25 }}
                  className="min-w-0 truncate font-medium text-foreground"
                >
                  {showUpdatedIg
                    ? "Weekend studio build — which shot wins?"
                    : "I built a studio in a weekend (full breakdown)"}
                </motion.span>
                <Chip tone={showUpdatedIg ? "primary" : "neutral"} className="ml-auto shrink-0">
                  {showUpdatedIg ? "Rewritten" : "Draft"}
                </Chip>
              </div>
            </div>
          </Tile>

          <Tile
            className="lg:col-span-3"
            delay={0.06}
            icon={CalendarCheck}
            title="One clear approval"
            body="Uploading a file or discussing a time never schedules anything. Approval locks the exact version you saw, so closing the chat or tapping confirm twice never creates duplicates."
          >
            <ApprovalStepper inView={inView} reduce={reduce} />
          </Tile>

          <Tile
            className="lg:col-span-2"
            icon={Waypoints}
            title="Independent channel recovery"
            body="Each destination tracks its own upload, container ID, and live link. Retrying Instagram never disturbs a YouTube post that is already live."
          >
            <div aria-hidden="true" className="space-y-2 rounded-md border border-border bg-background/60 p-3 font-mono text-xs">
              <div className="flex items-center justify-between gap-2 rounded-sm border border-border bg-card px-2.5 py-2">
                <span className="text-foreground">YouTube</span>
                <span className="inline-flex items-center gap-1 text-success">
                  <Check className="size-3.5" />
                  Live · untouched
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 rounded-sm border border-warning/35 bg-card px-2.5 py-2">
                <span className="text-foreground">Instagram</span>
                <span className="inline-flex items-center gap-1 text-warning">
                  <AlertTriangle className="size-3.5" />
                  Reconnect &amp; retry
                </span>
              </div>
            </div>
          </Tile>

          <Tile
            className="lg:col-span-2"
            delay={0.06}
            icon={ShieldCheck}
            title="Your original, protected"
            body="The file you uploaded goes out directly whenever the platform accepts it. If an aspect ratio or codec needs conversion, you preview it before approving."
          >
            <div aria-hidden="true" className="rounded-md border border-border bg-background/60 p-3 font-mono text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="text-muted-foreground">Source</span>
                <span className="text-foreground">1080×1920 · 60fps</span>
              </div>
              <div className="my-2.5 h-1 overflow-hidden rounded-full bg-secondary">
                <motion.div
                  initial={{ scaleX: reduce ? 1 : 0.2 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: reduce ? 0 : 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full origin-left bg-success"
                />
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-muted-foreground">Transfer</span>
                <span className="text-success">0 re-compression</span>
              </div>
            </div>
          </Tile>

          <Tile
            className="lg:col-span-2"
            delay={0.12}
            icon={Gauge}
            title="Metrics without screenshots"
            body="Fetched by native post ID with source, reporting window, and refresh age visible. A real zero is never confused with pending or unavailable data."
          >
            <dl aria-hidden="true" className="space-y-1.5 rounded-md border border-border bg-background/60 p-3 font-mono text-[11px] tabular-nums">
              <div className="flex items-center justify-between gap-2">
                <dt className="text-muted-foreground">YT engaged (48h)</dt>
                <dd className="text-foreground">14,820</dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-muted-foreground">YT shares</dt>
                <dd className="text-foreground">0 returned</dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-muted-foreground">IG reach</dt>
                <dd className="text-info">Pending window</dd>
              </div>
            </dl>
          </Tile>
        </div>
      </Frame>
    </section>
  );
}
