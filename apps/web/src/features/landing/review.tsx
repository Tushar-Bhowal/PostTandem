"use client";

import { Bookmark, MessageSquare } from "lucide-react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { cn } from "@/lib/utils";
import { Frame } from "./frame";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";
import { useReducedMotionSafe } from "./use-reduced-motion";

const questions = [
  {
    n: "1",
    title: "What happened?",
    body: "Points directly to the native figure or retention curve, with its platform, post age, and reporting window.",
  },
  {
    n: "2",
    title: "What might explain it?",
    body: "Inspects the matching line or visual beat in your script—always labelled clearly as a hypothesis.",
  },
  {
    n: "3",
    title: "What should I try next?",
    body: "Proposes one concrete change, carries it into your next draft, and checks the outcome after the next release.",
  },
];

interface BeatMoment {
  id: "intro" | "drop" | "payoff";
  time: string;
  label: string;
  x: number;
  y: number;
  retention: string;
  tone: "neutral" | "warning" | "primary";
  scriptLine: string;
  takeaway: string;
}

const moments: BeatMoment[] = [
  {
    id: "intro",
    time: "0:00",
    label: "0:00 · Setup",
    x: 12,
    y: 10,
    retention: "98% watching",
    tone: "neutral",
    scriptLine: "“So this weekend I cleared out the spare corner to build a proper filming setup…”",
    takeaway: "Hook holds initial scroll, but viewers haven't seen what the finished corner looks like yet.",
  },
  {
    id: "drop",
    time: "0:09",
    label: "0:09 · Drop-off",
    x: 88,
    y: 40,
    retention: "58% watching (−40%)",
    tone: "warning",
    scriptLine: "“…before I show the lights, let me explain why I picked this desk depth—” [Finished room first appears at 0:09]",
    takeaway: "Hypothesis: setup ran 9 seconds before the visual reveal. Open the next Short with the 0:09 shot.",
  },
  {
    id: "payoff",
    time: "0:28",
    label: "0:28 · Payoff",
    x: 222,
    y: 86,
    retention: "36% watching (flat)",
    tone: "primary",
    scriptLine: "“Here is the before-and-after sound test on the exact same phone mic.”",
    takeaway: "Viewers who stayed past 0:09 held steady through the audio comparison. Keep the A/B test ending.",
  },
];

const curveLine =
  "M0 10 C30 11 50 14 70 20 C82 24 88 46 100 54 C130 70 170 74 220 86 C250 92 275 96 300 100";

function ScrubbableChart({
  activeMoment,
  reduce,
}: {
  activeMoment: BeatMoment;
  reduce: boolean;
}) {
  const gradientId = useId();
  const markerColor =
    activeMoment.tone === "warning"
      ? "var(--warning)"
      : activeMoment.tone === "primary"
        ? "var(--primary)"
        : "var(--foreground)";

  return (
    <svg
      viewBox="0 0 300 120"
      role="img"
      aria-label={`Sample YouTube retention curve highlighting ${activeMoment.time} (${activeMoment.retention})`}
      className="h-auto w-full overflow-visible text-foreground"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.26" />
          <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[20, 60, 100].map((y) => (
        <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="currentColor" strokeOpacity="0.1" />
      ))}
      <path d={`${curveLine} L300 120 L0 120 Z`} fill={`url(#${gradientId})`} />
      <motion.path
        d={curveLine}
        fill="none"
        stroke="var(--primary)"
        strokeWidth="2.5"
        strokeLinecap="round"
        initial={{ pathLength: reduce ? 1 : 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, margin: "0px 0px -60px 0px" }}
        transition={{ duration: reduce ? 0 : 1.2, ease: [0.22, 1, 0.36, 1] }}
      />

      {moments.map((m) => {
        const isCurrent = m.id === activeMoment.id;
        return (
          <g key={m.id}>
            <circle
              cx={m.x}
              cy={m.y}
              r={isCurrent ? 5.5 : 3.5}
              fill="var(--card)"
              stroke={isCurrent ? markerColor : "var(--muted-foreground)"}
              strokeWidth={isCurrent ? 2.5 : 1.5}
            />
          </g>
        );
      })}

      <line
        x1={activeMoment.x}
        x2={activeMoment.x}
        y1="0"
        y2="120"
        stroke={markerColor}
        strokeDasharray="3 4"
        strokeOpacity="0.85"
      />
      <text
        x={Math.min(activeMoment.x + 7, 245)}
        y="13"
        fill={markerColor}
        fontSize="10"
        fontFamily="var(--font-mono)"
        fontWeight="600"
      >
        {activeMoment.time}
      </text>
    </svg>
  );
}

export function Review() {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { amount: 0.25 });
  const reduce = useReducedMotionSafe();
  const [idx, setIdx] = useState(1);
  const [hold, setHold] = useState(false);
  const tabRefs = useRef<Record<BeatMoment["id"], HTMLButtonElement | null>>({
    intro: null,
    drop: null,
    payoff: null,
  });

  useEffect(() => {
    if (reduce || !inView || hold) return;
    const id = window.setInterval(() => {
      setIdx((i) => (i + 1) % moments.length);
    }, 3800);
    return () => window.clearInterval(id);
  }, [hold, inView, reduce]);

  function handleKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    let next: number | null = null;
    if (e.key === "ArrowRight") next = (idx + 1) % moments.length;
    else if (e.key === "ArrowLeft") next = (idx - 1 + moments.length) % moments.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = moments.length - 1;

    if (next !== null) {
      e.preventDefault();
      setIdx(next);
      tabRefs.current[moments[next].id]?.focus();
    }
  }

  const current = moments[idx];

  return (
    <section id="review" className="scroll-mt-16 border-b border-border">
      <Frame className="py-20 sm:py-28">
        <div ref={ref} className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
          <div>
            <Reveal>
              <SectionHeading
                eyebrow="Close the loop"
                title="Ask what happened. See the exact script line behind the curve."
                description="Because your published cut, spoken script, and native platform reports live together, PostTandem inspects specific timestamps instead of handing out generic advice."
              />
            </Reveal>
            <ol className="mt-10 space-y-6">
              {questions.map((q, i) => (
                <li key={q.n}>
                  <Reveal delay={i * 0.08} className="flex gap-4">
                    <span className="grid size-8 shrink-0 place-items-center rounded-md border border-primary/40 font-mono text-sm text-primary">
                      {q.n}
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold">{q.title}</h3>
                      <p className="mt-1 text-[15px] leading-relaxed text-muted-foreground">
                        {q.body}
                      </p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>

          <Reveal delay={0.1}>
            <div
              onPointerEnter={() => setHold(true)}
              onPointerLeave={() => setHold(false)}
              onFocus={() => setHold(true)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) setHold(false);
              }}
              className="relative rounded-md border border-border bg-dots p-3.5 sm:p-6"
            >
              <div className="rounded-md border border-white/10 bg-card p-4 shadow-stack sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
                    <MessageSquare className="size-3.5 shrink-0" aria-hidden="true" />
                    review · launch-reel
                  </p>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                    Illustrative · Click any timestamp
                  </span>
                </div>

                <div
                  role="tablist"
                  aria-label="Script timestamps along retention curve"
                  onKeyDown={handleKeyDown}
                  className="mt-4 flex max-w-full overflow-x-auto rounded-md border border-border bg-background/80 p-1"
                >
                  {moments.map((m, mIdx) => {
                    const selected = mIdx === idx;
                    return (
                      <button
                        key={m.id}
                        ref={(el) => {
                          tabRefs.current[m.id] = el;
                        }}
                        type="button"
                        role="tab"
                        id={`review-tab-${m.id}`}
                        aria-selected={selected}
                        aria-controls="review-moment-panel"
                        tabIndex={selected ? 0 : -1}
                        onClick={() => setIdx(mIdx)}
                        className={cn(
                          "relative flex-1 cursor-pointer rounded-sm px-3 py-1.5 font-mono text-xs font-medium whitespace-nowrap transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring/60",
                          selected ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                        )}
                      >
                        {selected ? (
                          <motion.span
                            layoutId="review-beat-pill"
                            transition={
                              reduce
                                ? { duration: 0 }
                                : { type: "spring", stiffness: 380, damping: 32 }
                            }
                            aria-hidden="true"
                            className="absolute inset-0 rounded-sm border border-white/15 bg-card"
                          />
                        ) : null}
                        <span className="relative z-10">{m.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-5">
                  <ScrubbableChart activeMoment={current} reduce={reduce} />
                </div>

                <div
                  id="review-moment-panel"
                  role="tabpanel"
                  aria-labelledby={`review-tab-${current.id}`}
                  className="mt-4 grid items-start"
                >
                  {moments.map((m) => (
                    <div
                      key={m.id}
                      aria-hidden="true"
                      className="pointer-events-none invisible col-start-1 row-start-1 space-y-2.5 rounded-md border border-border p-3.5 select-none"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span>Script at {m.time}</span>
                        <span>{m.retention}</span>
                      </div>
                      <p className="text-xs leading-relaxed">{m.scriptLine}</p>
                      <p className="text-xs leading-relaxed">{m.takeaway}</p>
                    </div>
                  ))}

                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={current.id}
                      initial={{ opacity: reduce ? 1 : 0, y: reduce ? 0 : 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: reduce ? 1 : 0, y: reduce ? 0 : -4 }}
                      transition={reduce ? { duration: 0 } : { duration: 0.22 }}
                      className="col-start-1 row-start-1 space-y-2.5 rounded-md border border-border bg-background/75 p-3.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                        <span className="text-muted-foreground">Script at {current.time}</span>
                        <span
                          className={cn(
                            current.tone === "warning"
                              ? "text-warning"
                              : current.tone === "primary"
                                ? "text-primary"
                                : "text-foreground",
                          )}
                        >
                          {current.retention}
                        </span>
                      </div>
                      <p className="text-xs leading-relaxed text-foreground sm:text-[13px]">
                        {current.scriptLine}
                      </p>
                      <p className="text-xs leading-relaxed text-muted-foreground">
                        {current.takeaway}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                  <p className="text-xs text-muted-foreground">
                    Instagram supplied total watch time only—no timestamp curve assumed.
                  </p>
                  <span className="inline-flex h-8 items-center gap-1.5 rounded-md bg-primary px-3 text-xs font-semibold text-primary-foreground">
                    <Bookmark className="size-3.5" aria-hidden="true" />
                    Saved to next draft
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Frame>
    </section>
  );
}
