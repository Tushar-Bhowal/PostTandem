"use client";

import { ArrowRight, Check, Unlink } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Frame } from "./frame";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";
import { useReducedMotionSafe } from "./use-reduced-motion";

const scattered = [
  { tool: "Notes & tabs", pain: "Research topics and skim competitor posts across 12 open tabs" },
  { tool: "Separate doc", pain: "Draft a script disconnected from your past videos and sources" },
  { tool: "Each social app", pain: "Upload the same heavy video twice and rewrite copy from scratch" },
  { tool: "Memory", pain: "Check processing manually and try to remember what went live when" },
  { tool: "Camera roll", pain: "Days later, take analytics screenshots that eat up phone storage" },
  { tool: "Blank AI chat", pain: "Re-upload the script and screenshots to ask what went wrong" },
];

const connected = [
  {
    step: "01",
    stage: "Brief & research",
    carry: "Brand voice + dated sources",
    detail: "Explore angles, check 5–7 public competitor posts, and keep claims linked to sources.",
  },
  {
    step: "02",
    stage: "Sourced script",
    carry: "Script beats + citations",
    detail: "Draft a filmable script in your voice. Every factual line retains its source note.",
  },
  {
    step: "03",
    stage: "One upload, per-channel cuts",
    carry: "Original file + tailored copy",
    detail: "Attach the filmed cut once. Prepare YouTube and Instagram versions side by side.",
  },
  {
    step: "04",
    stage: "Single approval & release",
    carry: "Native post IDs + live links",
    detail: "Confirm once. Publishing runs independently and reports each channel's real state.",
  },
  {
    step: "05",
    stage: "Native results & review",
    carry: "Retention + 1 next experiment",
    detail: "Metrics attach automatically to the script so the next video starts smarter.",
  },
];

export function Problem() {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { amount: 0.25 });
  const reduce = useReducedMotionSafe();
  const [activeIdx, setActiveIdx] = useState(0);
  const [hold, setHold] = useState(false);

  useEffect(() => {
    if (reduce || !inView || hold) return;
    const id = window.setInterval(() => {
      setActiveIdx((i) => (i + 1) % connected.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, [hold, inView, reduce]);

  return (
    <section className="border-b border-border">
      <Frame className="py-20 sm:py-28">
        <Reveal>
          <SectionHeading
            eyebrow="The problem"
            title="Your creative energy leaks out between six disconnected tools."
            description="Shooting the video should be the hard part. Instead, creators lose hours stitching together research tabs, scripts, duplicate uploads, and analytics screenshots—and by the next shoot, the lesson from the last one is gone."
          />
        </Reveal>

        <div ref={ref} className="mt-14 grid gap-6 lg:grid-cols-2">
          <Reveal className="h-full">
            <div className="flex h-full flex-col rounded-md border border-border bg-card/50 p-6 sm:p-8">
              <div className="flex items-center justify-between gap-2 border-b border-border pb-4">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  The fragmented routine
                </p>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
                  <Unlink className="size-3.5" aria-hidden="true" />
                  Context lost at every hop
                </span>
              </div>

              <ul className="mt-5 space-y-3">
                {scattered.map((item) => (
                  <li
                    key={item.tool}
                    className="rounded-md border border-border/70 bg-background/40 px-4 py-3"
                  >
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground/80">
                      {item.tool}
                    </p>
                    <p className="mt-1 text-sm leading-snug text-muted-foreground">{item.pain}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="h-full">
            <div
              onPointerEnter={() => setHold(true)}
              onPointerLeave={() => setHold(false)}
              onFocus={() => setHold(true)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) setHold(false);
              }}
              className="flex h-full flex-col rounded-md border border-primary/35 bg-card p-6 shadow-stack sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">
                  One continuous thread in PostTandem
                </p>
                <span className="font-mono text-[11px] text-muted-foreground">
                  Context carries forward
                </span>
              </div>

              <ol className="mt-5 space-y-2.5">
                {connected.map((item, idx) => {
                  const active = reduce || idx === activeIdx;
                  return (
                    <li key={item.step}>
                      <button
                        type="button"
                        onClick={() => setActiveIdx(idx)}
                        className={cn(
                          "relative w-full cursor-pointer rounded-md border px-4 py-3 text-left transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring/60",
                          idx === activeIdx
                            ? "border-primary/45 bg-background"
                            : "border-border bg-background/45 hover:border-white/20",
                        )}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="flex items-center gap-2.5">
                            <span
                              className={cn(
                                "font-mono text-xs",
                                active ? "text-primary" : "text-muted-foreground",
                              )}
                            >
                              {item.step}
                            </span>
                            <span className="text-sm font-semibold text-foreground">
                              {item.stage}
                            </span>
                          </span>
                          <span className="inline-flex items-center gap-1 font-mono text-[11px] text-primary">
                            {idx === activeIdx && !reduce ? (
                              <motion.span
                                layoutId="relay-carry-tag"
                                transition={{ type: "spring", stiffness: 360, damping: 30 }}
                                className="inline-flex items-center gap-1"
                              >
                                <ArrowRight className="size-3" aria-hidden="true" />
                                {item.carry}
                              </motion.span>
                            ) : (
                              <>
                                <Check className="size-3 text-muted-foreground" aria-hidden="true" />
                                <span className="text-muted-foreground">{item.carry}</span>
                              </>
                            )}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground sm:text-[13px]">
                          {item.detail}
                        </p>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>
          </Reveal>
        </div>
      </Frame>
    </section>
  );
}
