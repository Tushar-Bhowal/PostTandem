"use client";

import { ArrowRight, BookOpen, Check, FileVideo, Lock } from "lucide-react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { cn } from "@/lib/utils";
import { InstagramIcon, YouTubeIcon } from "./brand-icons";
import { Chip } from "./chip";
import { Frame } from "./frame";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";
import { useReducedMotionSafe } from "./use-reduced-motion";

type StepId = "script" | "upload" | "approve" | "learn";

const steps: { id: StepId; n: string; title: string; body: string }[] = [
  {
    id: "script",
    n: "01",
    title: "Research & write the script",
    body: "Start from a topic or rough draft. Compare angles against your brief, keep factual claims tied to sources, and draft a filmable script.",
  },
  {
    id: "upload",
    n: "02",
    title: "Upload once, tailor per channel",
    body: "Attach the finished video to the same conversation. Keep your YouTube title verbatim while tailoring a tighter Instagram Reel caption.",
  },
  {
    id: "approve",
    n: "03",
    title: "Approve one locked schedule",
    body: "Review exact dates, times, and timezones. Nothing schedules until you confirm, and double-confirming still creates a single release.",
  },
  {
    id: "learn",
    n: "04",
    title: "Collect results & carry one lesson",
    body: "Native metrics land beside the script and cut automatically. Pinpoint what worked and save one concrete change into your next draft.",
  },
];

function ScriptStepVisual() {
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
        <span className="flex items-center gap-2 font-mono text-xs text-primary">
          <BookOpen className="size-3.5 shrink-0" aria-hidden="true" />
          Step 01 · Angle &amp; sourced script
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
          Sample
        </span>
      </div>
      <div className="rounded-md border border-primary/35 bg-background/80 p-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold text-foreground">
            Selected premise · Mutual goodbye illusion
          </span>
          <Chip tone="primary">Go to develop</Chip>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
          45-second solo script linked to 2 experiment citations. Ready to attach your filmed take
          when you wrap shooting.
        </p>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-border bg-background/55 px-3.5 py-2.5 font-mono text-[11px]">
        <span className="text-muted-foreground">Experiment · Non-relationship videos</span>
        <span className="text-foreground">0 / 3 until published</span>
      </div>
    </div>
  );
}

function UploadStepVisual({ reduce }: { reduce: boolean }) {
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
        <span className="font-mono text-xs text-primary">Step 02 · Single source upload</span>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
          Sample
        </span>
      </div>
      <div className="rounded-md border border-border bg-background/80 p-3.5">
        <div className="flex items-center gap-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-md border border-border bg-card text-primary">
            <FileVideo className="size-4" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold text-foreground">launch-reel.mp4</p>
            <p className="truncate font-mono text-[11px] text-muted-foreground">
              0:38 · 1080×1920 · Original preserved
            </p>
          </div>
          <Chip tone="success">
            <Check />
            Saved
          </Chip>
        </div>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-secondary">
          <motion.div
            initial={{ scaleX: reduce ? 1 : 0.15 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: reduce ? 0 : 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full origin-left rounded-full bg-primary"
          />
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          Usable copy stored—you can close your phone while both channel previews stay editable.
        </p>
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        <div className="rounded-md border border-border bg-background/55 px-3 py-2 text-xs">
          <span className="font-mono text-[11px] text-muted-foreground">YouTube Short</span>
          <p className="mt-0.5 font-medium text-foreground">Title kept verbatim</p>
        </div>
        <div className="rounded-md border border-primary/35 bg-background/55 px-3 py-2 text-xs">
          <span className="font-mono text-[11px] text-primary">Instagram Reel</span>
          <p className="mt-0.5 font-medium text-foreground">Shorter caption + question</p>
        </div>
      </div>
    </div>
  );
}

function ApproveStepVisual() {
  const destinations = [
    { icon: YouTubeIcon, name: "YouTube Short", time: "Fri 18:00 IST", state: "Scheduled · Private hold" },
    { icon: InstagramIcon, name: "Instagram Reel", time: "Fri 18:30 IST", state: "Queued · 24h container window" },
  ];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
        <span className="flex items-center gap-2 font-mono text-xs text-primary">
          <Lock className="size-3.5 shrink-0" aria-hidden="true" />
          Step 03 · Atomic schedule lock
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
          Revision v1
        </span>
      </div>
      <ul className="space-y-2">
        {destinations.map(({ icon: Icon, name, time, state }) => (
          <li
            key={name}
            className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-border bg-background/75 px-3.5 py-2.5"
          >
            <div className="flex items-center gap-2.5">
              <Icon className="size-4 shrink-0 text-foreground" />
              <div>
                <p className="text-xs font-semibold text-foreground">{name}</p>
                <p className="font-mono text-[11px] text-muted-foreground">{state}</p>
              </div>
            </div>
            <span className="font-mono text-xs text-primary">{time}</span>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-border bg-background/50 px-3.5 py-2 text-xs text-muted-foreground">
        <span>Runs even if AI providers are offline</span>
        <span className="font-mono text-[11px] text-foreground">0 duplicate posts</span>
      </div>
    </div>
  );
}

function LearnStepVisual({ reduce }: { reduce: boolean }) {
  const rows = [
    { label: "YouTube · Engaged views (48h)", reading: "14,820", width: "82%" },
    { label: "YouTube · Avg. view duration", reading: "0:24 / 0:38", width: "63%" },
    { label: "Instagram · Reel interactions", reading: "1,140", width: "48%" },
  ];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
        <span className="font-mono text-xs text-primary">
          Step 04 · Native reports &amp; next lesson
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
          Sample data
        </span>
      </div>
      <ul className="space-y-2.5 rounded-md border border-border bg-background/75 p-3.5">
        {rows.map((row) => (
          <li key={row.label}>
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="text-muted-foreground">{row.label}</span>
              <span className="font-mono text-[11px] font-medium tabular-nums text-foreground">
                {row.reading}
              </span>
            </div>
            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-secondary">
              <motion.div
                initial={{ scaleX: reduce ? 1 : 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: reduce ? 0 : 0.75, ease: [0.22, 1, 0.36, 1] }}
                style={{ width: row.width }}
                className="h-full origin-left rounded-full bg-primary"
              />
            </div>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-primary/35 bg-background/80 px-3.5 py-2.5 text-xs">
        <span className="font-medium text-foreground">
          Next draft: open with the 0:09 finished shot
        </span>
        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-primary">
          Carried forward
          <ArrowRight className="size-3" aria-hidden="true" />
        </span>
      </div>
    </div>
  );
}

export function HowItWorks() {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { amount: 0.25 });
  const reduce = useReducedMotionSafe();
  const [activeIdx, setActiveIdx] = useState(0);
  const [hold, setHold] = useState(false);
  const tabRefs = useRef<Record<StepId, HTMLButtonElement | null>>({
    script: null,
    upload: null,
    approve: null,
    learn: null,
  });

  useEffect(() => {
    if (reduce || !inView || hold) return;
    const id = window.setTimeout(() => {
      setActiveIdx((i) => (i + 1) % steps.length);
    }, 4500);
    return () => window.clearTimeout(id);
  }, [activeIdx, hold, inView, reduce]);

  function handleKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    let next: number | null = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (activeIdx + 1) % steps.length;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp")
      next = (activeIdx - 1 + steps.length) % steps.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = steps.length - 1;

    if (next !== null) {
      e.preventDefault();
      setActiveIdx(next);
      tabRefs.current[steps[next].id]?.focus();
    }
  }

  const active = steps[activeIdx];

  return (
    <section id="how-it-works" className="scroll-mt-16 border-b border-border">
      <Frame className="py-20 sm:py-28">
        <Reveal>
          <SectionHeading
            eyebrow="How it works"
            title="Four stages, one thread that never loses the plot."
            description="From the first topic hunch to the 48-hour retention review, every asset, edit, and result stays attached to the same creative."
          />
        </Reveal>

        <div
          ref={ref}
          onPointerEnter={() => setHold(true)}
          onPointerLeave={() => setHold(false)}
          onFocus={() => setHold(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) setHold(false);
          }}
          className="mt-14 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-10"
        >
          <div
            role="tablist"
            aria-label="Four-stage PostTandem workflow"
            aria-orientation="vertical"
            onKeyDown={handleKeyDown}
            className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1"
          >
            {steps.map((step, idx) => {
              const selected = idx === activeIdx;
              return (
                <button
                  key={step.id}
                  ref={(el) => {
                    tabRefs.current[step.id] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`how-tab-${step.id}`}
                  aria-selected={selected}
                  aria-controls="how-stage-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveIdx(idx)}
                  className={cn(
                    "relative cursor-pointer overflow-hidden rounded-md border p-5 text-left transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring/60",
                    selected
                      ? "border-primary/45 bg-card"
                      : "border-border bg-card/40 hover:border-white/20",
                  )}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-primary">{step.n}</span>
                    <h3 className="font-display text-lg font-semibold tracking-tight sm:text-xl">
                      {step.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
                  {selected && !reduce && !hold ? (
                    <motion.span
                      key={`${step.id}-timer`}
                      aria-hidden="true"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 4.5, ease: "linear" }}
                      className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-primary"
                    />
                  ) : null}
                </button>
              );
            })}
          </div>

          <div
            id="how-stage-panel"
            role="tabpanel"
            aria-labelledby={`how-tab-${active.id}`}
            className="rounded-md border border-border bg-dots p-3.5 sm:p-6 lg:sticky lg:top-24"
          >
            <div className="rounded-md border border-white/10 bg-card p-4 shadow-stack sm:p-6">
              <div className="grid items-start">
                <div
                  aria-hidden="true"
                  className="pointer-events-none invisible col-start-1 row-start-1 select-none"
                >
                  <ScriptStepVisual />
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none invisible col-start-1 row-start-1 select-none"
                >
                  <UploadStepVisual reduce />
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none invisible col-start-1 row-start-1 select-none"
                >
                  <ApproveStepVisual />
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none invisible col-start-1 row-start-1 select-none"
                >
                  <LearnStepVisual reduce />
                </div>

                <div className="col-start-1 row-start-1">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={active.id}
                      initial={{ opacity: reduce ? 1 : 0, y: reduce ? 0 : 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: reduce ? 1 : 0, y: reduce ? 0 : -8 }}
                      transition={
                        reduce ? { duration: 0 } : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }
                      }
                    >
                      {active.id === "script" ? <ScriptStepVisual /> : null}
                      {active.id === "upload" ? <UploadStepVisual reduce={reduce} /> : null}
                      {active.id === "approve" ? <ApproveStepVisual /> : null}
                      {active.id === "learn" ? <LearnStepVisual reduce={reduce} /> : null}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Frame>
    </section>
  );
}
