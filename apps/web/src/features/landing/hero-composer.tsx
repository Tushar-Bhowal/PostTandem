"use client";

import { ArrowUp, BookOpen, Check, FileText, FileVideo, Paperclip } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  useEffect,
  useId,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
} from "react";
import { cn } from "@/lib/utils";
import { InstagramIcon, YouTubeIcon } from "./brand-icons";
import { useReducedMotionSafe } from "./use-reduced-motion";

type PromptId = "research" | "upload" | "retention";

interface ChatPrompt {
  id: PromptId;
  label: string;
  file: string;
  fileMeta: string;
  fileKind: "doc" | "video";
  tools: ("research" | "youtube" | "instagram")[];
  input: string;
}

const prompts: ChatPrompt[] = [
  {
    id: "research",
    label: "Research & script",
    file: "brand-brief.md",
    fileMeta: "Voice & niche",
    fileKind: "doc",
    tools: ["research"],
    input: "Research 3 fresh angles for my next video and write a 45-second script I can film alone.",
  },
  {
    id: "upload",
    label: "Upload & publish",
    file: "launch-reel.mp4",
    fileMeta: "0:38 · 9:16",
    fileKind: "video",
    tools: ["youtube", "instagram"],
    input: "Upload this reel to Instagram and YouTube Shorts for Friday 6 PM. Keep my YouTube title.",
  },
  {
    id: "retention",
    label: "Retention & data",
    file: "launch-reel.mp4",
    fileMeta: "Live · 48h",
    fileKind: "video",
    tools: ["youtube", "instagram"],
    input: "Show me the retention and current numbers for this video, and what to change next.",
  },
];

function ChatRetentionCurve({ reduce }: { reduce: boolean }) {
  const gradId = useId();
  const path =
    "M0 8 C28 9 48 13 68 19 C80 23 86 44 98 52 C126 67 166 72 214 82 C244 88 272 90 300 92";

  return (
    <svg
      viewBox="0 0 300 96"
      role="img"
      aria-label="Sample retention curve showing a drop near 0:09"
      className="h-auto max-h-28 w-full overflow-visible"
    >
      <defs>
        <linearGradient id={gradId} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.22" />
          <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[18, 52, 86].map((y) => (
        <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="currentColor" strokeOpacity="0.1" />
      ))}
      <motion.path
        d={`${path} L300 96 L0 96 Z`}
        fill={`url(#${gradId})`}
        initial={{ opacity: reduce ? 1 : 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: reduce ? 0 : 0.5, delay: reduce ? 0 : 0.2 }}
      />
      <motion.path
        d={path}
        fill="none"
        stroke="var(--primary)"
        strokeWidth="2.5"
        strokeLinecap="round"
        initial={{ pathLength: reduce ? 1 : 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: reduce ? 0 : 0.9, ease: [0.22, 1, 0.36, 1] }}
      />
      <line
        x1="86"
        x2="86"
        y1="0"
        y2="96"
        stroke="var(--warning)"
        strokeDasharray="3 4"
        strokeOpacity="0.85"
      />
      <circle cx="86" cy="38.5" r="4" fill="var(--card)" stroke="var(--warning)" strokeWidth="2" />
      <text
        x="93"
        y="12"
        fill="var(--warning)"
        fontSize="10"
        fontFamily="var(--font-mono)"
        fontWeight="500"
      >
        0:09
      </text>
    </svg>
  );
}

function ResearchReply() {
  return (
    <div className="space-y-3">
      <p className="text-sm leading-relaxed text-muted-foreground">
        Shortlisted 3 angles against your brief and drafted the strongest one with sources attached.
      </p>
      <div className="grid gap-2.5 md:grid-cols-2">
        <div className="rounded-md border border-primary/35 bg-background/80 p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-foreground">Top angle</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-primary">
              Go to develop
            </span>
          </div>
          <p className="mt-2 text-xs font-medium text-foreground">
            Why conversations almost never end when either person wants them to
          </p>
          <p className="mt-1 font-mono text-[10px] text-muted-foreground">
            2 sourced claims · Solo shoot
          </p>
        </div>
        <div className="rounded-md border border-border bg-background/80 p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-foreground">45s script draft</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
              Linked to thread
            </span>
          </div>
          <p className="mt-2 text-xs text-muted-foreground">
            <span className="font-mono text-foreground">0:00</span> Open with the awkward goodbye ·{" "}
            <span className="font-mono text-foreground">0:09</span> Study finding ·{" "}
            <span className="font-mono text-foreground">0:36</span> Payoff
          </p>
          <p className="mt-1 font-mono text-[10px] text-muted-foreground">
            Attach filmed take here when ready
          </p>
        </div>
      </div>
    </div>
  );
}

function UploadReply() {
  return (
    <div className="space-y-3">
      <p className="text-sm leading-relaxed text-muted-foreground">
        Both previews are ready from your original{" "}
        <span className="font-mono text-xs text-foreground">9:16</span> cut. Confirm once to
        schedule.
      </p>
      <div className="grid gap-2.5 md:grid-cols-2">
        <div className="rounded-md border border-border bg-background/80 p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="flex items-center gap-2 text-xs font-semibold text-foreground">
              <YouTubeIcon className="size-3.5 shrink-0" />
              YouTube Short
            </span>
            <span className="font-mono text-[11px] text-muted-foreground">Fri 18:00 IST</span>
          </div>
          <p className="mt-2 text-xs font-medium text-foreground">
            I built a studio in a weekend
          </p>
          <p className="mt-1 font-mono text-[10px] text-muted-foreground">
            Title kept · Original file
          </p>
        </div>
        <div className="rounded-md border border-primary/35 bg-background/80 p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="flex items-center gap-2 text-xs font-semibold text-foreground">
              <InstagramIcon className="size-3.5 shrink-0" />
              Instagram Reel
            </span>
            <span className="font-mono text-[11px] text-primary">Fri 18:00 IST</span>
          </div>
          <p className="mt-2 text-xs font-medium text-foreground">
            Built a studio in 48 hours. Full reveal at 0:09.
          </p>
          <p className="mt-1 font-mono text-[10px] text-muted-foreground">
            Caption shortened · Cover 0:09
          </p>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2 pt-0.5">
        <span className="inline-flex h-8 items-center gap-1.5 rounded-md bg-primary px-3 text-xs font-semibold text-primary-foreground">
          <Check className="size-3.5 shrink-0" aria-hidden="true" />
          Confirm schedule
        </span>
        <span className="inline-flex h-8 items-center rounded-md border border-border px-3 text-xs font-medium text-muted-foreground">
          Save draft
        </span>
      </div>
    </div>
  );
}

function RetentionReply({ reduce }: { reduce: boolean }) {
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm leading-relaxed text-muted-foreground">
          YouTube viewers drop near{" "}
          <span className="font-mono text-xs text-foreground">0:09</span> right before the reveal.
          Try opening with that shot next.
        </p>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
          Sample data
        </span>
      </div>
      <div className="grid items-center gap-3 rounded-md border border-border bg-background/80 p-3.5 md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
        <div className="min-w-0 text-foreground">
          <ChatRetentionCurve reduce={reduce} />
        </div>
        <dl className="grid gap-2 font-mono text-[11px]">
          <div className="flex items-center justify-between gap-2 rounded-sm border border-border bg-card px-2.5 py-1.5">
            <dt className="text-muted-foreground">YT · 48h</dt>
            <dd className="text-foreground">Drop at 0:09</dd>
          </div>
          <div className="flex items-center justify-between gap-2 rounded-sm border border-border bg-card px-2.5 py-1.5">
            <dt className="text-muted-foreground">IG · 48h</dt>
            <dd className="text-foreground">Watch time only</dd>
          </div>
          <div className="flex items-center justify-between gap-2 rounded-sm border border-primary/35 bg-card px-2.5 py-1.5">
            <dt className="text-muted-foreground">Next cut</dt>
            <dd className="text-primary">Lead with 0:09</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

export function HeroComposer() {
  const [promptIdx, setPromptIdx] = useState(0);
  const [focusWithin, setFocusWithin] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [charCount, setCharCount] = useState(0);
  const tabRefs = useRef<Record<PromptId, HTMLButtonElement | null>>({
    research: null,
    upload: null,
    retention: null,
  });
  const reduce = useReducedMotionSafe();

  const active = prompts[promptIdx];
  const fullLength = active.input.length;
  const visibleChars = reduce ? fullLength : Math.min(charCount, fullLength);
  const typedText = active.input.slice(0, visibleChars);
  const isTyping = !reduce && visibleChars < fullLength;

  useEffect(() => {
    if (reduce) return;

    if (charCount < fullLength) {
      const id = window.setTimeout(
        () => setCharCount((c) => c + 1),
        charCount === 0 ? 320 : 24,
      );
      return () => window.clearTimeout(id);
    }

    if (focusWithin || hovered) return;

    const advanceId = window.setTimeout(() => {
      setPromptIdx((i) => (i + 1) % prompts.length);
      setCharCount(0);
    }, 4800);
    return () => window.clearTimeout(advanceId);
  }, [charCount, focusWithin, fullLength, hovered, promptIdx, reduce]);

  function selectPrompt(index: number) {
    setPromptIdx(index);
    setCharCount(reduce ? prompts[index].input.length : 0);
  }

  function handleSendClick() {
    if (isTyping) {
      setCharCount(fullLength);
      return;
    }
    const next = (promptIdx + 1) % prompts.length;
    selectPrompt(next);
  }

  function handleBlur(e: FocusEvent<HTMLDivElement>) {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setFocusWithin(false);
    }
  }

  function handleTabKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    let nextIdx: number | null = null;
    if (e.key === "ArrowRight") nextIdx = (promptIdx + 1) % prompts.length;
    else if (e.key === "ArrowLeft") nextIdx = (promptIdx - 1 + prompts.length) % prompts.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = prompts.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      selectPrompt(nextIdx);
      tabRefs.current[prompts[nextIdx].id]?.focus();
    }
  }

  return (
    <div className="mt-12 sm:mt-16">
      <div
        onFocus={() => setFocusWithin(true)}
        onBlur={handleBlur}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        className="relative overflow-hidden rounded-md border border-white/10 bg-[#0d0c0a] px-3 py-6 shadow-stack sm:px-8 sm:py-10 lg:px-14 lg:py-12"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-[linear-gradient(90deg,transparent,oklch(0.89_0.18_110/0.65),transparent)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-dots mask-fade-bottom opacity-70"
        />

        <div className="relative mx-auto max-w-4xl">
          <div className="mb-4 flex items-center justify-between">
            <div
              role="tablist"
              aria-label="PostTandem chat examples"
              onKeyDown={handleTabKeyDown}
              className="flex max-w-full overflow-x-auto rounded-md border border-border bg-card/90 p-1 sm:inline-flex"
            >
              {prompts.map((item, idx) => {
                const selected = idx === promptIdx;
                return (
                  <button
                    key={item.id}
                    ref={(el) => {
                      tabRefs.current[item.id] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`chat-tab-${item.id}`}
                    aria-selected={selected}
                    aria-controls="chat-preview-panel"
                    tabIndex={selected ? 0 : -1}
                    onClick={() => selectPrompt(idx)}
                    className={cn(
                      "relative flex-none cursor-pointer rounded-sm px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring/60 sm:px-3.5",
                      selected ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {selected ? (
                      <motion.span
                        layoutId="chat-tab-pill"
                        transition={
                          reduce ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }
                        }
                        aria-hidden="true"
                        className="absolute inset-0 rounded-sm border border-white/15 bg-background"
                      />
                    ) : null}
                    <span className="relative z-10">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            id="chat-preview-panel"
            role="tabpanel"
            aria-labelledby={`chat-tab-${active.id}`}
            className="overflow-hidden rounded-md border border-white/15 bg-card shadow-stack"
          >
            <div className="border-b border-border p-4 sm:p-6">
              <div className="flex items-center justify-between gap-2 pb-3.5">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-primary">
                  PostTandem
                </span>
                <span className="font-mono text-[11px] text-muted-foreground">
                  {isTyping ? "Reading your prompt…" : "Ready in thread"}
                </span>
              </div>

              <div className="grid items-start">
                <div
                  aria-hidden="true"
                  className="pointer-events-none invisible col-start-1 row-start-1 select-none"
                >
                  <ResearchReply />
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none invisible col-start-1 row-start-1 select-none"
                >
                  <UploadReply />
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none invisible col-start-1 row-start-1 select-none"
                >
                  <RetentionReply reduce />
                </div>

                <div className="col-start-1 row-start-1">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={active.id}
                      initial={{ opacity: reduce ? 1 : 0, y: reduce ? 0 : 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: reduce ? 1 : 0, y: reduce ? 0 : -6 }}
                      transition={
                        reduce ? { duration: 0 } : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }
                      }
                    >
                      {active.id === "research" ? <ResearchReply /> : null}
                      {active.id === "upload" ? <UploadReply /> : null}
                      {active.id === "retention" ? <RetentionReply reduce={reduce} /> : null}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>

            <div className="bg-background/70 p-3.5 sm:p-5">
              <div className="rounded-md border border-white/15 bg-background p-3.5 sm:p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <div className="flex min-w-0 max-w-full items-center gap-2.5 rounded-md border border-border bg-card px-2.5 py-1.5">
                    <span
                      aria-hidden="true"
                      className="grid size-6 shrink-0 place-items-center rounded-sm bg-secondary text-primary"
                    >
                      {active.fileKind === "doc" ? (
                        <FileText className="size-3.5" />
                      ) : (
                        <FileVideo className="size-3.5" />
                      )}
                    </span>
                    <span className="truncate text-xs font-medium text-foreground">
                      {active.file}
                    </span>
                    <span className="shrink-0 font-mono text-[11px] text-muted-foreground">
                      {active.fileMeta}
                    </span>
                  </div>
                </div>

                <div className="mt-3.5 grid">
                  {prompts.map((p) => (
                    <p
                      key={p.id}
                      aria-hidden="true"
                      className="pointer-events-none invisible col-start-1 row-start-1 text-base leading-snug tracking-tight select-none sm:text-lg"
                    >
                      {p.input}
                    </p>
                  ))}
                  <p className="col-start-1 row-start-1 text-base leading-snug tracking-tight text-foreground sm:text-lg">
                    <span aria-hidden="true">
                      {typedText}
                      {!reduce ? (
                        <span className="relative inline-block w-0 align-baseline">
                          <span className="animate-caret absolute -bottom-[0.12em] left-0.5 h-[1.05em] w-[2px] bg-primary" />
                        </span>
                      ) : null}
                    </span>
                    <span className="sr-only">{active.input}</span>
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2.5 border-t border-border pt-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex h-8 items-center gap-1.5 rounded-md border border-dashed border-white/15 px-2.5 text-xs text-muted-foreground">
                      <Paperclip className="size-3.5 shrink-0" aria-hidden="true" />
                      <span className="hidden sm:inline">Attach</span>
                    </span>
                    <span
                      className={cn(
                        "inline-flex h-8 items-center gap-1.5 rounded-md border px-2.5 text-xs font-medium",
                        active.tools.includes("research")
                          ? "border-primary/40 bg-card text-foreground"
                          : "border-border bg-transparent text-muted-foreground",
                      )}
                    >
                      <BookOpen className="size-3.5 shrink-0" aria-hidden="true" />
                      Research
                    </span>
                    <span
                      className={cn(
                        "inline-flex h-8 items-center gap-1.5 rounded-md border px-2.5 text-xs font-medium",
                        active.tools.includes("youtube")
                          ? "border-white/20 bg-card text-foreground"
                          : "border-border bg-transparent text-muted-foreground",
                      )}
                    >
                      <YouTubeIcon className="size-3.5 shrink-0" />
                      YouTube
                    </span>
                    <span
                      className={cn(
                        "inline-flex h-8 items-center gap-1.5 rounded-md border px-2.5 text-xs font-medium",
                        active.tools.includes("instagram")
                          ? "border-primary/40 bg-card text-foreground"
                          : "border-border bg-transparent text-muted-foreground",
                      )}
                    >
                      <InstagramIcon className="size-3.5 shrink-0" />
                      Instagram
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handleSendClick}
                    className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md bg-primary px-3 text-xs font-semibold text-primary-foreground shadow-cta transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60"
                  >
                    <span>{isTyping ? "Finish typing" : "Next prompt"}</span>
                    <ArrowUp className="size-3.5 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className="mt-3 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
        Interactive sample chat · Research, scripts, publishing, and reviews in one thread
      </p>
    </div>
  );
}
