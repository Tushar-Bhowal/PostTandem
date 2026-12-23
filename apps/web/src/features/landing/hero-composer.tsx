"use client";

import { Check, Clock3, FileVideo, Send } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { Bento, BentoTile } from "./bento";
import { Logomark } from "./brand-icons";
import { demoClip } from "./demo-clip";
import { EASE_OUT } from "./motion-provider";
import { PlatformMark } from "./platform-mark";
import { useDemoSequence } from "./use-demo-sequence";

const request = "Post this reel Friday. Give each channel its own title or caption.";
const words = request.split(" ");
const holds = [500, 1050, 1150, 1250];

const states = [
  { title: "Original attached", detail: "One video in this conversation." },
  { title: "Original attached", detail: "One video in this conversation." },
  { title: "Two previews ready", detail: "Each platform has its own copy and time." },
  { title: "Approval received", detail: "Scheduling both versions for Friday." },
  { title: "Both posts scheduled", detail: "Your original stays with the project." },
];

const destinations = [
  { id: "youtube", name: "YouTube Shorts", copy: demoClip.title, time: "Fri · 6:00 PM IST" },
  { id: "instagram", name: "Instagram Reels", copy: "A quick look at the mic on my desk.", time: "Fri · 6:30 PM IST" },
] as const;

export function HeroComposer() {
  const { ref, step, reduce } = useDemoSequence(holds);
  const video = useRef<HTMLVideoElement>(null);
  const videoInView = useInView(video, { amount: 0.5, once: true });
  const done = step === 4;
  const state = states[step];
  const progress = [1 / 3, 1 / 3, 2 / 3, 0.9, 1][step];

  useEffect(() => {
    const clip = video.current;
    if (!clip || !videoInView || reduce) return;

    void clip.play().catch(() => {});
    const stop = window.setTimeout(() => clip.pause(), 3800);
    return () => {
      window.clearTimeout(stop);
      clip.pause();
    };
  }, [videoInView, reduce]);

  return (
    <div id="publish-demo" aria-label="Automatic publishing demo" className="mt-9 sm:mt-12">
      <Bento className="lg:items-stretch">
        <BentoTile className="flex flex-col sm:col-span-6 lg:col-span-7">
          <div ref={ref} className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-3.5 sm:px-6">
            <span className="flex items-center gap-2 text-sm font-semibold"><Logomark className="size-5" /> Publishing chat</span>
            <span className="text-xs text-muted-foreground">Sample workspace</span>
          </div>

          <div className="flex flex-1 flex-col justify-between gap-5 bg-dots p-4 sm:p-6">
            <div className="ml-auto w-full max-w-lg rounded-md border border-input bg-background px-3.5 py-3 sm:px-4">
              <div className="flex items-center gap-2 pb-2.5 text-xs font-medium text-primary">
                <FileVideo className="size-4 shrink-0" aria-hidden="true" />
                <span className="min-w-0 truncate">{demoClip.name}</span>
                <span className="shrink-0 font-mono text-muted-foreground">0:11</span>
              </div>
              <div className="flex items-end gap-2 border-t border-border pt-2.5">
                <div className="grid flex-1 text-sm leading-relaxed">
                  <span className="invisible col-start-1 row-start-1" aria-hidden="true">{request}</span>
                  <span className="sr-only">{request}</span>
                  <p className="col-start-1 row-start-1" aria-hidden="true">
                    {step === 0 ? <span aria-hidden="true" className="text-muted-foreground">Write a request…</span> : words.map((word, index) => (
                      <motion.span aria-hidden="true" key={index} initial={step === 1 && !reduce ? { opacity: 0 } : false} animate={{ opacity: 1 }} transition={{ duration: reduce ? 0 : 0.12, delay: step === 1 && !reduce ? index * 0.045 : 0 }}>
                        {word}{" "}
                      </motion.span>
                    ))}
                  </p>
                </div>
                <motion.span aria-hidden="true" animate={step === 2 && !reduce ? { scale: [1, 0.9, 1] } : { scale: 1 }} transition={{ duration: 0.22 }} className="grid size-8 shrink-0 place-items-center rounded-md bg-primary text-primary-foreground">
                  <Send className="size-3.5" />
                </motion.span>
              </div>
            </div>

            <div className="grid grid-cols-[2rem_minmax(0,1fr)] items-start gap-2.5">
              <span className="grid size-8 place-items-center rounded-md border border-input bg-card"><Logomark className="size-5" /></span>
              <div className="grid rounded-md border border-input bg-card px-3.5 py-3 sm:px-4">
                <div className="invisible col-start-1 row-start-1" aria-hidden="true">
                  <p className="text-sm font-semibold">Two previews ready</p>
                  <p className="mt-1 text-sm leading-relaxed">Each platform has its own copy and time.</p>
                </div>
                <motion.div key={state.title} initial={reduce ? false : { opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduce ? 0 : 0.26, ease: EASE_OUT }} className="col-start-1 row-start-1">
                  <p className={cn("text-sm font-semibold", done && "text-primary")}>{state.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{state.detail}</p>
                </motion.div>
                <div className="mt-2 flex items-center gap-2 lg:hidden" aria-label="Sample channels">
                  <PlatformMark platform="youtube" className="size-4" />
                  <PlatformMark platform="instagram" className="size-4" />
                  <span className="text-xs text-muted-foreground">YouTube and Instagram</span>
                </div>
              </div>
            </div>

            <div className="grid">
              <span className="invisible col-start-1 row-start-1 px-3 py-2 text-xs" aria-hidden="true">“Both look good. Confirm the schedule.”</span>
              {step >= 3 ? (
                <motion.p initial={reduce ? false : { opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduce ? 0 : 0.22, ease: EASE_OUT }} className="col-start-1 row-start-1 ml-auto w-fit rounded-md border border-primary/30 bg-primary/10 px-3 py-2 text-xs">
                  “Both look good. Confirm the schedule.”
                </motion.p>
              ) : null}
            </div>
          </div>

          <div className="border-t border-border px-4 py-3 sm:px-6">
            <div aria-hidden="true" className="h-1 overflow-hidden rounded-md bg-input">
              <motion.div initial={false} animate={{ scaleX: progress }} transition={{ duration: reduce ? 0 : 0.55, ease: EASE_OUT }} className="h-full origin-left bg-primary" />
            </div>
            <ol aria-label="Publishing progress" className="grid grid-cols-3 gap-2 pt-2">
              {["Upload", "Review", "Scheduled"].map((label, index) => {
                const current = done ? 2 : step >= 2 ? 1 : 0;
                return <li key={label} aria-current={current === index ? "step" : undefined} className={cn("text-xs font-medium", current >= index ? "text-foreground" : "text-muted-foreground")}>{label}</li>;
              })}
            </ol>
          </div>
        </BentoTile>

        <div className="grid min-w-0 gap-3.5 sm:col-span-6 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 lg:grid-rows-[minmax(0,1fr)_auto]">
          <BentoTile className="flex flex-col bg-background">
            <div className="relative min-h-40 flex-1">
              <video ref={video} src={demoClip.src} poster={demoClip.poster} aria-label="Sample desk microphone video" className="absolute inset-0 size-full object-cover" muted playsInline preload="metadata" />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-border px-4 py-2 text-xs">
              <span className="font-medium">One original video</span>
              <a href={demoClip.credit} className="rounded-md text-muted-foreground underline-offset-4 hover:underline">Footage source</a>
            </div>
          </BentoTile>

          <BentoTile>
            <ul aria-label="Example destinations" className="divide-y divide-border">
              {destinations.map(({ id, name, copy, time }, index) => (
                <li key={id} className={cn("grid grid-cols-[2rem_minmax(0,1fr)] items-start gap-3 px-4 py-3 sm:px-5", done && "bg-primary/6")}>
                  <span className="mt-0.5 grid size-8 place-items-center rounded-md border border-input bg-secondary"><PlatformMark platform={id} className="size-[18px]" /></span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5 text-sm font-semibold">
                      <span>{name}</span>
                      <motion.span key={step} initial={reduce ? false : { opacity: 0.45 }} animate={{ opacity: 1 }} transition={{ delay: reduce ? 0 : index * 0.1, duration: reduce ? 0 : 0.22 }} className={cn("inline-flex items-center gap-1 text-xs font-medium", done ? "text-primary" : "text-muted-foreground")}>
                        {done ? <Check className="size-3" aria-hidden="true" /> : step === 3 ? <Clock3 className="size-3" aria-hidden="true" /> : null}
                        {done ? "Scheduled" : step === 3 ? "Scheduling…" : step === 2 ? "Ready to review" : "Selected"}
                      </motion.span>
                    </div>
                    <div className="mt-1 grid text-xs leading-relaxed text-muted-foreground">
                      <p aria-hidden="true" className="invisible col-start-1 row-start-1">{copy}</p>
                      {step >= 2 ? <p className="col-start-1 row-start-1">{copy}</p> : <p className="col-start-1 row-start-1">Based on the original upload</p>}
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">{time}</p>
                  </div>
                </li>
              ))}
            </ul>
          </BentoTile>
        </div>
      </Bento>
    </div>
  );
}
