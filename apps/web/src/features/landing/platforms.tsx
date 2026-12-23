"use client";

import { Scissors } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { Bento, BentoTile } from "./bento";
import { Logomark } from "./brand-icons";
import { demoClip } from "./demo-clip";
import { Frame } from "./frame";
import { EASE_OUT } from "./motion-provider";
import { PlatformMark, publishingPlatforms } from "./platform-mark";
import { SectionHeading } from "./section-heading";
import { useDemoSequence } from "./use-demo-sequence";

const trimHolds = [1350];

export function Platforms() {
  const { ref, inView, step, reduce, selectStep } = useDemoSequence(trimHolds);
  const trimmed = step === 1;
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const clip = video.current;
    if (!clip) return;

    clip.pause();
    clip.currentTime = trimmed ? 3 : 0;
    if (reduce || !inView) return;

    void clip.play().catch(() => {});
    const stop = window.setTimeout(() => clip.pause(), 925);
    return () => {
      window.clearTimeout(stop);
      clip.pause();
    };
  }, [trimmed, reduce, inView]);

  return (
    <section id="platforms" className="border-b border-border">
      <Frame className="py-16 sm:py-22">
        <SectionHeading eyebrow="Channels & editor" title="One project for the channels you publish to." />
        <Bento className="mt-8 sm:mt-10">
          <BentoTile className="bg-background bg-dots px-4 py-5 sm:col-span-6 sm:p-6 lg:col-span-12">
            <div className="mx-auto flex max-w-5xl flex-col items-center sm:flex-row">
              <div className="flex shrink-0 items-center gap-2.5 rounded-md border border-primary/40 bg-card px-3 py-2 text-sm font-semibold">
                <Logomark className="size-6" /> One upload
              </div>
              <div aria-hidden="true" className="relative h-5 w-0.5 shrink-0 bg-input sm:h-0.5 sm:w-8 sm:shrink lg:w-14">
                <motion.span initial={reduce ? false : { opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: reduce ? 0 : 0.5, ease: EASE_OUT }} className="absolute inset-0 bg-primary" />
              </div>
              <ul aria-label="Publishing roadmap destinations" className="flex min-w-0 flex-wrap justify-center gap-2 sm:justify-start lg:gap-3">
                {publishingPlatforms.map(({ id, name }, index) => (
                  <motion.li key={id} initial={reduce ? false : { opacity: 0.6, y: 4 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.65 }} transition={{ duration: reduce ? 0 : 0.32, delay: reduce ? 0 : 0.1 + index * 0.07, ease: EASE_OUT }} className="flex items-center gap-2 rounded-md border border-input bg-card px-2.5 py-2 text-sm">
                    <PlatformMark platform={id} className="size-5" />{name}
                  </motion.li>
                ))}
              </ul>
            </div>
          </BentoTile>
          <div className="grid min-w-0 gap-3.5 sm:col-span-6 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1 lg:grid-rows-2">
            <BentoTile className="p-5 sm:p-6">
              <p className="text-sm font-semibold text-primary">Private pilot scope</p>
              <ul className="mt-4 space-y-4 text-sm">
                {publishingPlatforms.filter(({ stage }) => stage === "pilot").map(({ id, name, detail }) => (
                  <li className="flex items-center gap-3" key={id}>
                    <PlatformMark platform={id} />
                    <div><p className="font-semibold">{name}</p><p className="mt-0.5 text-xs text-muted-foreground">{detail}</p></div>
                  </li>
                ))}
              </ul>
            </BentoTile>
            <BentoTile className="bg-background p-5 sm:p-6">
              <p className="text-sm font-semibold text-muted-foreground">Planned channels</p>
              <ul className="mt-4 space-y-4 text-sm">
                {publishingPlatforms.filter(({ stage }) => stage === "planned").map(({ id, name, detail }) => (
                  <li className="flex items-center gap-3" key={id}>
                    <PlatformMark platform={id} />
                    <div><p className="font-semibold">{name}</p><p className="mt-0.5 text-xs text-muted-foreground">{detail}</p></div>
                  </li>
                ))}
              </ul>
            </BentoTile>
          </div>

          <BentoTile className="bg-card sm:col-span-6 lg:col-span-8">
            <div className="p-5 sm:p-6">
              <p className="flex flex-wrap items-center gap-2 text-xs font-medium text-primary"><Scissors className="size-4" aria-hidden="true" /> Editor · Roadmap preview</p>
              <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight sm:text-3xl">Cut a Reel here and send it from the same project.</h3>
              <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-muted-foreground">Start the Reel on the close-up. The YouTube cut still opens on the full desk.</p>
              <div ref={ref} className="mt-5 overflow-hidden rounded-md border border-input bg-background">
                <video ref={video} src={demoClip.src} poster={demoClip.poster} aria-label="Desk mic Reel trim preview" className="h-44 w-full object-cover sm:h-54" muted playsInline preload="metadata" />
              </div>
              <dl className="mt-4 space-y-3 text-xs">
                <div className="grid items-center gap-1.5 sm:grid-cols-[7.5rem_1fr]">
                  <dt className="text-muted-foreground">YouTube Short</dt>
                  <dd className="flex justify-between rounded-md border border-input bg-secondary/70 px-2.5 py-1.5 tabular-nums"><span>0:00</span><span>0:11</span></dd>
                </div>
                <div className="grid items-center gap-1.5 sm:grid-cols-[7.5rem_1fr]">
                  <dt className="text-primary">Instagram Reel</dt>
                  <dd aria-live="polite" className="relative min-w-0">
                    <span className="absolute inset-x-0 top-1/2 h-px bg-input" aria-hidden="true" />
                    <span aria-hidden="true" className={cn("absolute inset-0 origin-right rounded-md border border-primary/45 bg-card motion-safe:transition-transform motion-safe:duration-[400ms] motion-safe:ease-(--ease-out)", trimmed && "scale-x-[0.7273]")} />
                    <span className={cn("relative flex w-auto justify-between px-2.5 py-1.5 tabular-nums", trimmed && "ml-[27.27%]")}><span>{trimmed ? "0:03" : "0:00"}</span><span>0:11</span></span>
                  </dd>
                </div>
              </dl>
              <button type="button" aria-pressed={trimmed} onClick={() => selectStep(trimmed ? 0 : 1)} className="mt-4 min-h-10 rounded-md border border-input px-3 text-sm font-medium hover:border-primary focus-visible:outline-2">Trim Reel to the 0:03 close-up</button>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">Trimming is the first editor milestone. Reframing, timed captions, and covers are planned to follow.</p>
            </div>
          </BentoTile>
        </Bento>
      </Frame>
    </section>
  );
}
