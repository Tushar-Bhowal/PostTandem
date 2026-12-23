"use client";

import { motion } from "motion/react";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { cn } from "@/lib/utils";
import { AnimatedNumber } from "./animated-number";
import { Bento, BentoTile } from "./bento";
import { demoClip } from "./demo-clip";
import { Frame } from "./frame";
import { SectionHeading } from "./section-heading";
import { EASE_OUT } from "./motion-provider";
import { useDemoSequence } from "./use-demo-sequence";

const moments = [
  { time: 0, name: "Desk setup", line: "Introduce the desk and the recording setup." },
  { time: 3, name: "Close-up", line: "Cut closer so the viewer can see the microphone and pop filter." },
  { time: 8, name: "Wide shot", line: "Return to the full setup." },
] as const;

const samples = [
  { time: 0, retention: 98 },
  { time: 1, retention: 91 },
  { time: 2, retention: 76 },
  { time: 3, retention: 58 },
  { time: 4, retention: 52 },
  { time: 6, retention: 44 },
  { time: 8, retention: 36 },
  { time: 10, retention: 36 },
  { time: 11, retention: 35 },
];

const duration = demoClip.duration;
const holds = [1250, 1750];
const chart = { width: 420, left: 36, right: 400, top: 14, bottom: 136 };
const toX = (time: number) => chart.left + (time / duration) * (chart.right - chart.left);
const toY = (percent: number) => chart.bottom - (percent / 100) * (chart.bottom - chart.top);
const timestamp = (time: number) => `0:${String(time).padStart(2, "0")}`;

function retentionAt(time: number) {
  const end = samples.findIndex((point) => point.time >= time);
  if (end <= 0) return samples[0].retention;
  const [before, after] = [samples[end - 1], samples[end]];
  return before.retention + ((time - before.time) / (after.time - before.time)) * (after.retention - before.retention);
}

export function Review() {
  const [manualTime, setManualTime] = useState<number | null>(null);
  const { ref, inView, step, reduce, selectStep } = useDemoSequence(holds);
  const video = useRef<HTMLVideoElement>(null);
  const time = manualTime ?? moments[step].time;
  const moment = time >= 8 ? moments[2] : time >= 3 ? moments[1] : moments[0];
  const percent = retentionAt(time);
  const points = samples.map((point) => `${toX(point.time)},${toY(point.retention)}`).join(" ");

  useEffect(() => {
    const clip = video.current;
    if (!clip) return;

    clip.pause();
    clip.currentTime = Math.min(time, duration - 0.04);
    if (reduce || !inView || manualTime !== null) return;

    void clip.play().catch(() => {});
    const stop = window.setTimeout(() => clip.pause(), 850);
    return () => {
      window.clearTimeout(stop);
      clip.pause();
    };
  }, [time, reduce, inView, manualTime]);

  function seek(seconds: number) {
    selectStep(step);
    setManualTime(seconds);
  }

  function scrubChart(event: PointerEvent<SVGSVGElement>) {
    if (!event.isPrimary || (event.type === "pointermove" ? event.buttons !== 1 : event.button !== 0)) return;
    const { left, width } = event.currentTarget.getBoundingClientRect();
    if (width === 0) return;
    const x = ((event.clientX - left) / width) * chart.width;
    seek(Math.max(0, Math.min(duration, Math.round(((x - chart.left) / (chart.right - chart.left)) * duration))));
  }

  return (
    <section id="review" className="border-b border-border">
      <Frame className="py-16 sm:py-22">
        <SectionHeading eyebrow="After you publish" title="See what held attention." description="Review your own Reels and Shorts with the metrics available for each post. Use the YouTube curve to connect a moment on screen to the way viewers responded." />
        <Bento className="mt-8 sm:mt-10">
          <BentoTile className="p-4 sm:col-span-6 sm:p-7 lg:col-span-8">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div><p className="text-sm font-semibold">YouTube audience retention</p><p className="mt-1 text-xs text-muted-foreground">Desk mic setup · First 48 hours · Sample data</p></div>
              <output htmlFor="review-time" aria-live="off" className="text-right font-mono text-primary">
                <span className="mr-2 text-xs">{timestamp(time)}</span>
                <span className="inline-block min-w-[4ch] text-2xl font-semibold"><AnimatedNumber value={percent} suffix="%" duration={0.32} /></span>
              </output>
            </div>
            <svg viewBox={`0 0 ${chart.width} 162`} role="img" aria-label="Sample graph falls from 98 percent watching at the start to 58 percent at three seconds, and levels near 36 percent at eight seconds." className="mt-5 block w-full cursor-crosshair touch-pan-y text-muted-foreground" onPointerDown={scrubChart} onPointerMove={scrubChart}>
              {[100, 50, 0].map((level) => (
                <g key={level}>
                  <text x="2" y={toY(level) + 4} fill="currentColor" fontSize="11">{level}%</text>
                  <line x1={chart.left} x2={chart.right} y1={toY(level)} y2={toY(level)} stroke="currentColor" strokeOpacity=".2" />
                </g>
              ))}
              <polygon points={`${chart.left},${chart.bottom} ${points} ${chart.right},${chart.bottom}`} fill="var(--primary)" fillOpacity=".075" />
              <motion.polyline points={points} fill="none" stroke="var(--primary)" strokeWidth="2.2" strokeLinejoin="round" initial={reduce ? false : { pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: reduce ? 0 : 1.1, ease: "easeOut" }} />
              <motion.line initial={false} animate={{ x: toX(time) }} transition={{ duration: reduce || manualTime !== null ? 0 : 0.4, ease: EASE_OUT }} x1={0} x2={0} y1={chart.top} y2={chart.bottom} stroke="var(--foreground)" strokeOpacity=".7" strokeDasharray="3 4" />
              <motion.circle initial={false} animate={{ x: toX(time), y: toY(percent) }} transition={{ duration: reduce || manualTime !== null ? 0 : 0.4, ease: EASE_OUT }} cx={0} cy={0} r="4.5" fill="var(--primary)" stroke="var(--card)" strokeWidth="1.5" />
              {[0, 3, 8, 11].map((mark) => <text key={mark} x={toX(mark)} y="155" fill="currentColor" textAnchor="middle" fontSize="11">{timestamp(mark)}</text>)}
            </svg>
            <label htmlFor="review-time" className="mt-3 block text-xs font-medium text-muted-foreground">Scrub the timeline</label>
            <input id="review-time" type="range" min={0} max={duration} step={1} value={time} aria-valuetext={`${time} seconds, ${Math.round(percent)} percent watching`} onChange={(event) => seek(event.currentTarget.valueAsNumber)} className="block h-9 w-full cursor-pointer accent-primary focus-visible:outline-2" />
            <div role="group" aria-label="Jump to a script moment" className="flex flex-wrap gap-2">
              {moments.map((item) => (
                <button key={item.time} type="button" onClick={() => seek(item.time)} aria-pressed={moment.time === item.time} className={cn("min-h-9 rounded-md border px-2.5 text-xs font-medium focus-visible:outline-2", moment.time === item.time ? "border-primary/45 bg-primary/7 text-primary" : "border-input text-muted-foreground hover:text-foreground")}>{item.name}</button>
              ))}
            </div>
          </BentoTile>
          <BentoTile className="flex flex-col sm:col-span-3 lg:col-span-4">
            <div ref={ref} className="relative min-h-40 flex-1 bg-background">
              <video ref={video} src={demoClip.src} poster={demoClip.poster} aria-label="Desk microphone video synchronized with the sample retention chart" muted playsInline preload="metadata" className="absolute inset-0 size-full object-cover" />
            </div>
            <div className="min-h-22 border-t border-border p-4 sm:p-5">
              <p className="font-mono text-xs text-primary">{timestamp(moment.time)} · {moment.name}</p>
              <motion.p key={moment.time} initial={reduce ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduce ? 0 : 0.24 }} className="mt-2 text-sm leading-relaxed">{moment.line}</motion.p>
            </div>
          </BentoTile>
          <BentoTile className="bg-background p-4 sm:col-span-3 sm:p-5 lg:col-span-4">
            <p className="text-xs font-semibold text-muted-foreground">Instagram Reel · Sample report</p>
            <p className="mt-2 font-display text-4xl font-semibold tracking-tight"><AnimatedNumber value={1140} countFromZero duration={1.4} /></p>
            <p className="mt-1 text-sm text-muted-foreground">Interactions in the first 48 hours</p>
          </BentoTile>
          <BentoTile className="flex items-center bg-primary/8 p-4 sm:col-span-6 sm:p-5 lg:col-span-8">
            <div><p className="text-sm font-semibold text-primary">Try the close-up first</p><p className="mt-1 text-sm leading-relaxed text-muted-foreground">Retention fell 40 percentage points by 0:03 in this sample. Open on the microphone next time and compare the result.</p></div>
          </BentoTile>
        </Bento>
      </Frame>
    </section>
  );
}
