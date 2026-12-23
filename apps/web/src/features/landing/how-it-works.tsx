"use client";

import { ArrowRight, BookOpen, Check, FileVideo, MessageSquareText } from "lucide-react";
import { motion } from "motion/react";
import { Frame } from "./frame";
import { EASE_OUT } from "./motion-provider";
import { PlatformMark } from "./platform-mark";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";
import { useReducedMotionSafe } from "./use-reduced-motion";

const steps = [
  { label: "Find an angle", detail: "Turn a topic, credible sources, and a few public examples into a script.", href: "#research" },
  { label: "Bring your cut", detail: "Attach one video, then choose the channels in chat.", href: "#publish-demo" },
  { label: "Approve the plan", detail: "Preview each version and time before PostTandem handles the publishing.", href: "#features" },
  { label: "Read the results", detail: "See what held attention and what to change in the next cut.", href: "#review" },
];

const viewport = { once: true, amount: 0.55 } as const;

function WorkflowScene({ index, reduce }: { index: number; reduce: boolean }) {
  const transition = { duration: reduce ? 0 : 0.48, ease: EASE_OUT };

  return (
    <div aria-hidden="true" className="relative grid h-43 place-items-center overflow-hidden border-b border-border bg-background bg-dots px-4 sm:h-48">
      {index === 0 ? (
        <div className="relative mt-1 grid w-full max-w-52 gap-2">
          <motion.div initial={reduce ? false : { x: -10, y: 5 }} whileInView={{ x: 0, y: 0 }} transition={transition} viewport={viewport} className="flex items-center gap-3 rounded-md border border-input bg-card px-3 py-2.5 text-sm">
            <BookOpen className="size-4 shrink-0 text-primary" /> Creator brief
          </motion.div>
          <motion.div initial={reduce ? false : { x: 12, y: -8, opacity: 0.35 }} whileInView={{ x: 0, y: 0, opacity: 1 }} transition={{ ...transition, delay: reduce ? 0 : 0.16 }} viewport={viewport} className="ml-5 flex items-center gap-2 rounded-md border border-primary/40 bg-secondary px-3 py-2.5 text-sm">
            <Check className="size-4 shrink-0 text-primary" /> Script with sources
          </motion.div>
        </div>
      ) : index === 1 ? (
        <div className="grid w-full max-w-66 grid-cols-[auto_minmax(0,1fr)_auto] items-center">
          <div className="grid size-12 place-items-center rounded-md border border-input bg-secondary"><FileVideo className="size-6 text-primary" /></div>
          <div className="relative h-0.5 bg-input">
            <motion.span initial={reduce ? false : { scaleX: 0.12, opacity: 0.5 }} whileInView={{ scaleX: 1, opacity: 1 }} transition={{ ...transition, duration: reduce ? 0 : 0.85 }} viewport={viewport} className="absolute inset-0 origin-left bg-primary" />
          </div>
          <div className="grid gap-2">
            {(["youtube", "instagram"] as const).map((platform, offset) => (
              <motion.span key={platform} initial={reduce ? false : { x: -6, opacity: 0.5 }} whileInView={{ x: 0, opacity: 1 }} viewport={viewport} transition={{ ...transition, delay: reduce ? 0 : 0.35 + offset * 0.12 }} className="grid size-9 place-items-center rounded-md border border-input bg-card">
                <PlatformMark platform={platform} className="size-5" />
              </motion.span>
            ))}
          </div>
        </div>
      ) : index === 2 ? (
        <div className="grid w-full max-w-63 gap-2">
          <motion.div initial={reduce ? false : { y: 4, rotate: -2 }} whileInView={{ y: 0, rotate: 0 }} transition={transition} viewport={viewport} className="mr-4 flex items-center gap-2 rounded-md border border-input bg-card px-3 py-2.5 text-sm">
            <MessageSquareText className="size-4 shrink-0 text-muted-foreground" /> “Friday looks good.”
          </motion.div>
          <motion.div initial={reduce ? false : { y: -9, opacity: 0.35 }} whileInView={{ y: 0, opacity: 1 }} transition={{ ...transition, delay: reduce ? 0 : 0.2 }} viewport={viewport} className="ml-7 flex items-center gap-2 rounded-md border border-primary/42 bg-primary px-3 py-2.5 text-sm font-semibold text-primary-foreground">
            <Check className="size-4 shrink-0" /> Schedule confirmed
          </motion.div>
        </div>
      ) : (
        <div className="w-full max-w-66">
          <div className="mb-2 flex justify-between text-xs"><span className="text-muted-foreground">Audience retention</span><span className="font-mono text-primary">0:03</span></div>
          <div className="relative overflow-hidden rounded-md border border-input bg-card px-3 py-2">
            <svg viewBox="0 0 214 68" className="w-full">
              <path d="M0 20H214 M0 48H214" stroke="currentColor" strokeOpacity=".18" />
              <motion.path d="M2 8 C28 8 46 11 62 34 S116 52 139 53 S178 56 212 57" stroke="var(--primary)" strokeWidth="2" fill="none" initial={reduce ? false : { pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={viewport} transition={{ duration: reduce ? 0 : 0.9, ease: EASE_OUT }} />
              <motion.circle cx="63" cy="35" r="4" fill="var(--primary)" initial={reduce ? false : { opacity: 0 }} whileInView={{ opacity: 1 }} viewport={viewport} transition={{ duration: reduce ? 0 : 0.2, delay: reduce ? 0 : 0.45 }} />
            </svg>
          </div>
        </div>
      )}
    </div>
  );
}

export function HowItWorks() {
  const reduce = useReducedMotionSafe();

  return (
    <section id="how-it-works" className="border-b border-border">
      <Frame className="py-16 sm:py-22">
        <SectionHeading eyebrow="How it works" title="One thread from first idea to next cut." />
        <Reveal className="mt-8 sm:mt-10">
          <ol aria-label="Creator workflow" className="grid gap-3.5 sm:grid-cols-2">
            {steps.map(({ label, detail, href }, index) => (
              <li key={label} className="min-w-0">
                <a href={href} className="group flex h-full flex-col overflow-hidden rounded-md border border-input bg-card motion-safe:transition-colors hover:border-primary/50 focus-visible:outline-2">
                  <WorkflowScene index={index} reduce={reduce} />
                  <div className="p-4 sm:p-6">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-display text-2xl font-semibold tracking-tight">{label}</h3>
                      <ArrowRight className="size-4 shrink-0 text-primary motion-safe:transition-transform motion-safe:group-hover:translate-x-1" aria-hidden="true" />
                    </div>
                    <p className="mt-1.5 max-w-md text-sm leading-relaxed text-muted-foreground">{detail}</p>
                  </div>
                </a>
              </li>
            ))}
          </ol>
        </Reveal>
      </Frame>
    </section>
  );
}
