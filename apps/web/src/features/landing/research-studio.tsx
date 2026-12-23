"use client";

import { ArrowUpRight, BookOpen, Check, Search } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { AnimatedNumber } from "./animated-number";
import { Bento, BentoTile } from "./bento";
import { Frame } from "./frame";
import { EASE_OUT } from "./motion-provider";
import { SectionHeading } from "./section-heading";
import { StudioFrame } from "./studio-frame";
import { useDemoSequence } from "./use-demo-sequence";

const views = ["Topics", "Competitors", "Script"] as const;
const holds = [1550, 1700];
const chapters = [
  { time: "0:00", action: "Introduce the desk setup." },
  { time: "0:03", action: "Cut to the microphone and pop filter." },
  { time: "0:08", action: "Return to the full setup." },
];

export function ResearchStudio() {
  const { ref, inView, step, reduce, selectStep } = useDemoSequence(holds);

  return (
    <section id="research" className="border-b border-border">
      <Frame className="py-16 sm:py-22">
        <SectionHeading eyebrow="Before you film" title="Find a story worth filming." description="Research any topic, compare public posts in your niche, and write a script that sounds like you." />
        <Bento className="mt-8 sm:mt-10">
          <BentoTile className="flex items-center bg-background bg-dots p-3 sm:col-span-6 sm:p-6 lg:col-span-8 lg:p-7">
            <motion.div
              ref={ref}
              initial={false}
              animate={{ y: inView || reduce ? 0 : 9, opacity: inView || reduce ? 1 : 0.78 }}
              transition={{ duration: reduce ? 0 : 0.45, ease: EASE_OUT }}
              className="w-full min-w-0"
            >
              <div className="rounded-md border border-white/20 bg-card shadow-stack">
                <div className="flex min-h-10 flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-border px-3 py-2 sm:px-5">
                  <span className="flex items-center gap-2 text-sm font-semibold"><Search className="size-4 shrink-0 text-primary" aria-hidden="true" /> Research workspace</span>
                  <span className="text-xs text-muted-foreground">Sample project</span>
                </div>

                <div role="group" aria-label="Research preview" className="mx-3 mt-3 grid grid-cols-3 gap-1 rounded-md border border-input bg-background/60 p-1 sm:mx-5">
                  {views.map((view, index) => (
                    <button key={view} type="button" aria-pressed={step === index} onClick={() => selectStep(index)} className={cn("relative isolate min-h-10 rounded-md px-1 text-sm font-medium focus-visible:outline-2", step === index ? "text-primary" : "text-muted-foreground hover:text-foreground")}>
                      {step === index ? <motion.span aria-hidden="true" layoutId={reduce ? undefined : "research-current-tab"} transition={{ duration: reduce ? 0 : 0.28, ease: EASE_OUT }} className="absolute inset-0 -z-10 rounded-md border border-primary/35 bg-secondary" /> : null}
                      {view}
                    </button>
                  ))}
                </div>

                <div className="grid min-h-52 overflow-hidden">
                  {views.map((view, index) => (
                    <motion.div
                      key={view}
                      aria-hidden={step !== index}
                      inert={step !== index}
                      initial={false}
                      animate={{ x: reduce || step === index ? 0 : index < step ? -9 : 9, opacity: step === index ? 1 : 0 }}
                      transition={{ duration: reduce ? 0 : 0.26, ease: EASE_OUT }}
                      className="col-start-1 row-start-1 min-w-0 p-3 sm:p-5"
                    >
                      {view === "Topics" ? (
                        <>
                          <p className="text-sm text-muted-foreground">Brief · Show a simple desk recording setup</p>
                          <ul className="mt-3 divide-y divide-border border-y border-border">
                            <li className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 py-2.5 text-sm font-medium">Show the mic and what sits around it <span className="inline-flex items-center gap-1 text-xs text-primary"><Check className="size-3.5" aria-hidden="true" /> Develop</span></li>
                            <li className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 py-2.5 text-sm">Tour the gear on the desk <span className="text-xs text-muted-foreground">Needs a stronger hook</span></li>
                          </ul>
                        </>
                      ) : view === "Competitors" ? (
                        <>
                          <p className="text-sm text-muted-foreground">Example scan · Six relevant public posts</p>
                          <dl className="mt-3 divide-y divide-border border-y border-border">
                            <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1 py-2.5 text-sm"><dt>Opens on a close-up</dt><dd className="whitespace-nowrap font-medium text-primary">{step === 1 ? <AnimatedNumber value={4} countFromZero duration={0.65} /> : 4} of 6 examples</dd></div>
                            <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1 py-2.5 text-sm"><dt>Leads with a list of gear</dt><dd className="whitespace-nowrap text-muted-foreground">{step === 1 ? <AnimatedNumber value={2} countFromZero duration={0.6} /> : 2} of 6 examples</dd></div>
                          </dl>
                          <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground">Check each post’s link, date, and available public metrics.</p>
                        </>
                      ) : (
                        <>
                          <ol className="divide-y divide-border border-y border-border text-sm leading-relaxed">
                            {chapters.map(({ time, action }) => (
                              <li key={time} className="grid grid-cols-[3rem_minmax(0,1fr)] items-baseline py-2"><span className="font-mono text-xs text-primary">{time}</span>{action}</li>
                            ))}
                          </ol>
                          <a className="mt-2 inline-flex min-h-8 items-center gap-1.5 rounded-md text-xs font-medium text-primary hover:underline focus-visible:outline-2" href="https://help.shure.com/en-US/insights/how-to-record-and-mix-vocals">Microphone placement reference <ArrowUpRight className="size-3.5 shrink-0" aria-hidden="true" /></a>
                        </>
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>
              <div className="mx-auto h-2.5 w-[94%] rounded-b-md border-x border-b border-white/15 bg-secondary" aria-hidden="true" />
            </motion.div>
          </BentoTile>
          <div className="grid min-w-0 gap-3.5 sm:col-span-6 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1 lg:grid-rows-[minmax(0,1fr)_auto]">
            <BentoTile className="min-h-36">
              <StudioFrame frame="sound" sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 90vw" className="absolute inset-0 [&_img]:object-[50%_47%]" />
              <p className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/90 to-transparent px-4 pt-7 pb-3 text-sm font-semibold text-white">The detail worth showing</p>
            </BentoTile>
            <BentoTile className="flex items-center bg-background p-4 sm:p-5">
              <div><BookOpen className="size-5 text-primary" aria-hidden="true" /><p className="mt-2 font-display text-xl font-semibold tracking-tight">Pick up an old idea</p><p className="mt-1 text-sm leading-relaxed text-muted-foreground">Your saved voice, sources, and decisions are there when you reopen a draft.</p></div>
            </BentoTile>
          </div>
        </Bento>
      </Frame>
    </section>
  );
}
