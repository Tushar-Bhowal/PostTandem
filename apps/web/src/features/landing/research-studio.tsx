"use client";

import { BookOpen, Check, Database, ExternalLink, Search } from "lucide-react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { cn } from "@/lib/utils";
import { Chip } from "./chip";
import { Frame } from "./frame";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";
import { useReducedMotionSafe } from "./use-reduced-motion";

type ResearchTabId = "memory" | "competitors" | "script";

const tabs: { id: ResearchTabId; step: string; label: string; summary: string }[] = [
  {
    id: "memory",
    step: "01",
    label: "Recall your brief & past ideas",
    summary: "Reopen saved angles, rejected hooks, and your voice priorities in a new chat without re-explaining your channel.",
  },
  {
    id: "competitors",
    step: "02",
    label: "Scan 5–7 competitor posts & sources",
    summary: "Inspect recent public posts in your niche alongside real factual sources—keeping public counts and citations clearly dated.",
  },
  {
    id: "script",
    step: "03",
    label: "Develop a sourced solo script",
    summary: "Turn the winning angle into spoken beats and visual cues you can shoot alone, with claims linked directly to their evidence.",
  },
];

function MemoryStage() {
  const recalled = [
    {
      kind: "Brand brief",
      title: "Curiosity & dry humour ahead of viral tropes",
      meta: "Solo phone shoot · Avoid emotional monologues",
    },
    {
      kind: "Saved decision · Rework",
      title: "Nazar symbol concept — viewers already recognize it; needs a fresh discovery",
      meta: "Saved 12 days ago · Unresolved claim flagged",
    },
    {
      kind: "Active experiment",
      title: "Publish 3 non-relationship videos",
      meta: "Progress: 1 / 3 confirmed releases",
    },
  ];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
        <span className="flex items-center gap-2 font-mono text-xs text-primary">
          <Database className="size-3.5 shrink-0" aria-hidden="true" />
          Retrieved from your workspace
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
          Sample memory
        </span>
      </div>
      <div className="rounded-md border border-border bg-background/70 px-3.5 py-2.5 text-sm text-foreground">
        &ldquo;Rework my saved nazar idea in my usual style—give it an unexpected payoff.&rdquo;
      </div>
      <ul className="space-y-2">
        {recalled.map((item) => (
          <li
            key={item.kind}
            className="rounded-md border border-border bg-background/50 px-3.5 py-2.5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] text-primary">{item.kind}</span>
              <span className="font-mono text-[10px] text-muted-foreground">{item.meta}</span>
            </div>
            <p className="mt-1 text-xs font-medium text-foreground sm:text-[13px]">{item.title}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function CompetitorsStage() {
  const candidates = [
    {
      verdict: "Go to develop",
      tone: "primary" as const,
      title: "Why conversations almost never end when either person wants them to",
      evidence: "PNAS 2021 · Study 1 (932 dyads): only 2% ended when both wished",
      fit: "High shareability · Filmable solo with two camera framing beats",
    },
    {
      verdict: "Rework",
      tone: "warning" as const,
      title: "Why everyone uses the nazar emoji after good news",
      evidence: "6 recent public Reels scanned · High recognition, weak surprise",
      fit: "Needs an historical or psychological twist before scripting",
    },
  ];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
        <span className="flex items-center gap-2 font-mono text-xs text-primary">
          <Search className="size-3.5 shrink-0" aria-hidden="true" />
          Shortlist &amp; 6-post niche scan
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
          Sample research
        </span>
      </div>
      <div className="space-y-2.5">
        {candidates.map((c) => (
          <div
            key={c.title}
            className={cn(
              "rounded-md border p-3.5",
              c.tone === "primary"
                ? "border-primary/40 bg-background/80"
                : "border-border bg-background/45",
            )}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-foreground sm:text-[13px]">
                {c.title}
              </span>
              <Chip tone={c.tone}>{c.verdict}</Chip>
            </div>
            <p className="mt-2 font-mono text-[11px] text-muted-foreground">{c.evidence}</p>
            <p className="mt-1 text-xs text-muted-foreground">{c.fit}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ScriptStage() {
  const beats = [
    {
      time: "0:00",
      cue: "Tight frame · Mid-goodbye",
      line: "You stayed ten extra minutes in a conversation today that both of you wanted to end.",
      source: null,
    },
    {
      time: "0:09",
      cue: "Step back · Cut on beat",
      line: "Across 932 conversations in a 2021 study, almost nobody ended when they actually wanted—and guesses about the other person were off by 64%.",
      source: "Mastroianni et al., PNAS 2021 (Exp. 1)",
    },
    {
      time: "0:34",
      cue: "Direct to lens · Payoff",
      line: "We aren't being polite. We're both hostage to a guess neither of us checks.",
      source: null,
    },
  ];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
        <span className="flex items-center gap-2 font-mono text-xs text-primary">
          <BookOpen className="size-3.5 shrink-0" aria-hidden="true" />
          45s solo script · Revision v2
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
          Sources linked
        </span>
      </div>
      <ol className="space-y-2.5">
        {beats.map((b) => (
          <li key={b.time} className="rounded-md border border-border bg-background/70 p-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs font-semibold text-primary">{b.time}</span>
              <span className="font-mono text-[11px] text-muted-foreground">{b.cue}</span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-foreground sm:text-[13px]">
              &ldquo;{b.line}&rdquo;
            </p>
            {b.source ? (
              <p className="mt-1.5 inline-flex items-center gap-1 font-mono text-[10px] text-primary">
                <ExternalLink className="size-3 shrink-0" aria-hidden="true" />
                {b.source}
              </p>
            ) : null}
          </li>
        ))}
      </ol>
    </div>
  );
}

export function ResearchStudio() {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { amount: 0.25 });
  const reduce = useReducedMotionSafe();
  const [activeIdx, setActiveIdx] = useState(0);
  const [hold, setHold] = useState(false);
  const tabRefs = useRef<Record<ResearchTabId, HTMLButtonElement | null>>({
    memory: null,
    competitors: null,
    script: null,
  });

  useEffect(() => {
    if (reduce || !inView || hold) return;
    const id = window.setTimeout(() => {
      setActiveIdx((i) => (i + 1) % tabs.length);
    }, 4400);
    return () => window.clearTimeout(id);
  }, [activeIdx, hold, inView, reduce]);

  function handleKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    let next: number | null = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (activeIdx + 1) % tabs.length;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft")
      next = (activeIdx - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = tabs.length - 1;

    if (next !== null) {
      e.preventDefault();
      setActiveIdx(next);
      tabRefs.current[tabs[next].id]?.focus();
    }
  }

  const active = tabs[activeIdx];

  return (
    <section id="research" className="scroll-mt-16 border-b border-border">
      <Frame className="py-20 sm:py-28">
        <div
          ref={ref}
          onPointerEnter={() => setHold(true)}
          onPointerLeave={() => setHold(false)}
          onFocus={() => setHold(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) setHold(false);
          }}
          className="grid items-start gap-12 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-14"
        >
          <div>
            <Reveal>
              <SectionHeading
                eyebrow="Before you film"
                title="Research topics, check claims, and write scripts that remember your voice."
                description="Start before a camera ever turns on. PostTandem remembers your brand brief and past decisions, scans 5–7 relevant public posts, verifies factual claims, and links the chosen script directly to the video you film."
              />
            </Reveal>

            <div
              role="tablist"
              aria-label="Pre-filming research workflow"
              aria-orientation="vertical"
              onKeyDown={handleKeyDown}
              className="mt-9 space-y-2.5"
            >
              {tabs.map((t, idx) => {
                const selected = idx === activeIdx;
                return (
                  <button
                    key={t.id}
                    ref={(el) => {
                      tabRefs.current[t.id] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`research-tab-${t.id}`}
                    aria-selected={selected}
                    aria-controls="research-stage-panel"
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActiveIdx(idx)}
                    className={cn(
                      "relative w-full cursor-pointer overflow-hidden rounded-md border p-4 text-left transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring/60 sm:p-5",
                      selected
                        ? "border-primary/45 bg-card"
                        : "border-border bg-card/40 hover:border-white/20",
                    )}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex items-center gap-2.5">
                        <span className="font-mono text-xs text-primary">{t.step}</span>
                        <span className="font-display text-base font-semibold sm:text-lg">
                          {t.label}
                        </span>
                      </span>
                      {selected ? (
                        <Check className="size-4 shrink-0 text-primary" aria-hidden="true" />
                      ) : null}
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {t.summary}
                    </p>
                    {selected && !reduce && !hold ? (
                      <motion.span
                        key={`${t.id}-bar`}
                        aria-hidden="true"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 4.4, ease: "linear" }}
                        className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-primary"
                      />
                    ) : null}
                  </button>
                );
              })}
            </div>
          </div>

          <Reveal delay={0.1}>
            <div
              id="research-stage-panel"
              role="tabpanel"
              aria-labelledby={`research-tab-${active.id}`}
              className="rounded-md border border-border bg-dots p-3.5 sm:p-6"
            >
              <div className="rounded-md border border-white/10 bg-card p-4 shadow-stack sm:p-6">
                <div className="grid items-start">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none invisible col-start-1 row-start-1 select-none"
                  >
                    <MemoryStage />
                  </div>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none invisible col-start-1 row-start-1 select-none"
                  >
                    <CompetitorsStage />
                  </div>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none invisible col-start-1 row-start-1 select-none"
                  >
                    <ScriptStage />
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
                        {active.id === "memory" ? <MemoryStage /> : null}
                        {active.id === "competitors" ? <CompetitorsStage /> : null}
                        {active.id === "script" ? <ScriptStage /> : null}
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Frame>
    </section>
  );
}
