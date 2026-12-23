"use client";

import { ArrowLeft, Check, Info, Lock, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { useRef, useState, type KeyboardEvent } from "react";
import { InstagramIcon, Logomark, YouTubeIcon } from "@/features/landing/brand-icons";
import { Chip } from "@/features/landing/chip";
import { Frame } from "@/features/landing/frame";
import { EASE_OUT, MotionProvider, TAB_SPRING } from "@/features/landing/motion-provider";
import { useReducedMotionSafe } from "@/features/landing/use-reduced-motion";
import { cn } from "@/lib/utils";
import { GoogleIcon } from "./google-icon";

export type AuthTab = "login" | "signup";

const tabs: { id: AuthTab; label: string }[] = [
  { id: "login", label: "Log in" },
  { id: "signup", label: "Sign up" },
];

const signupPoints = [
  "Connect YouTube and Instagram only when you choose",
  "Nothing schedules or publishes without your confirmation",
  "Account tokens stay outside chat history and model prompts",
];

function AuthStage() {
  return (
    <div
      aria-hidden="true"
      className="relative hidden flex-col justify-between overflow-hidden border-l border-border bg-card/30 p-10 lg:flex xl:p-14"
    >
      <div className="pointer-events-none absolute inset-0 bg-dots mask-fade-bottom" />

      <div className="relative flex items-center justify-between gap-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
          Private pilot workspace
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
          Sample preview
        </span>
      </div>

      <div className="relative my-10 flex flex-col gap-5">
        <motion.div
          initial={{ opacity: 0, y: 14, rotate: -2.5 }}
          animate={{ opacity: 1, y: 0, rotate: -1.5 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
          className="rounded-md border border-white/10 bg-card p-5 shadow-stack"
        >
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-medium text-muted-foreground">Connected destinations</p>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
              Sample
            </span>
          </div>
          <ul className="mt-4 space-y-2.5">
            <li className="flex items-center gap-3 rounded-md border border-border bg-background/60 p-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-md bg-secondary">
                <YouTubeIcon className="size-[18px]" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[13px] font-medium leading-tight">YouTube Shorts</span>
                <span className="block truncate font-mono text-[11px] text-muted-foreground">
                  Upload + Analytics scope
                </span>
              </span>
              <Chip tone="success">
                <Check />
                Ready
              </Chip>
            </li>
            <li className="flex items-center gap-3 rounded-md border border-border bg-background/60 p-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-md bg-secondary">
                <InstagramIcon className="size-[18px]" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[13px] font-medium leading-tight">Instagram Reels</span>
                <span className="block truncate font-mono text-[11px] text-muted-foreground">
                  Professional account
                </span>
              </span>
              <Chip tone="success">
                <Check />
                Ready
              </Chip>
            </li>
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16, rotate: 2.5 }}
          animate={{ opacity: 1, y: 0, rotate: 1.5 }}
          transition={{ duration: 0.48, delay: 0.08, ease: EASE_OUT }}
          className="ml-auto w-[92%] rounded-md border border-border bg-card p-5 shadow-stack"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
            Before anything goes live
          </p>
          <ul className="mt-3.5 space-y-2.5 text-[13px] text-muted-foreground">
            <li className="flex items-center gap-2.5">
              <ShieldCheck className="size-4 shrink-0 text-primary" />
              <span>One approval locks the exact revision and schedule</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Lock className="size-4 shrink-0 text-primary" />
              <span>Publishing runs independently even if AI is offline</span>
            </li>
          </ul>
        </motion.div>
      </div>

      <p className="relative border-t border-border pt-5 text-sm leading-relaxed text-muted-foreground">
        Upload once, tailor each channel in chat, and keep every published cut tied to its script
        and native results.
      </p>
    </div>
  );
}

export function AuthView({ initialTab }: { initialTab: AuthTab }) {
  const [activeTab, setActiveTab] = useState<AuthTab>(initialTab);
  const [prevInitialTab, setPrevInitialTab] = useState<AuthTab>(initialTab);
  const [oauthNotice, setOauthNotice] = useState<AuthTab | null>(null);
  const [viaKeyboard, setViaKeyboard] = useState(false);
  const reduce = useReducedMotionSafe();
  const tabRefs = useRef<Record<AuthTab, HTMLButtonElement | null>>({
    login: null,
    signup: null,
  });

  if (initialTab !== prevInitialTab) {
    setPrevInitialTab(initialTab);
    setActiveTab(initialTab);
    setOauthNotice(null);
  }

  function selectTab(next: AuthTab, fromKeyboard = false) {
    setViaKeyboard(fromKeyboard);
    setActiveTab(next);
    setOauthNotice(null);
    window.history.replaceState(null, "", next === "signup" ? "/login?tab=signup" : "/login");
  }

  function handleTabKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const idx = tabs.findIndex((t) => t.id === activeTab);
    let nextIdx: number | null = null;

    if (e.key === "ArrowRight") nextIdx = (idx + 1) % tabs.length;
    else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = tabs.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      const nextTab = tabs[nextIdx].id;
      selectTab(nextTab, true);
      tabRefs.current[nextTab]?.focus();
    }
  }

  return (
    <MotionProvider>
      <div className="flex min-h-svh flex-col bg-background">
        <header className="border-b border-border bg-background/80 pt-[env(safe-area-inset-top)] backdrop-blur-xl">
          <div className="mx-auto flex h-16 w-full max-w-[94rem] items-center justify-between gap-4 px-5 sm:px-11 lg:px-16">
            <Link
              href="/"
              className="flex shrink-0 items-center gap-2.5 rounded-md font-display text-lg font-semibold tracking-tight whitespace-nowrap outline-offset-4"
            >
              <Logomark className="size-7" />
              <span>
                Post<span className="text-primary">Tandem</span>
              </span>
            </Link>
            <Link
              href="/"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-md px-2.5 py-1.5 text-sm font-medium whitespace-nowrap text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              Back to home
            </Link>
          </div>
        </header>

        <main className="flex flex-1">
          <Frame className="flex flex-1 flex-col py-10 sm:py-14 lg:py-16">
            <div className="grid flex-1 overflow-hidden rounded-md border border-border bg-card/40 lg:grid-cols-2">
              <div className="flex flex-col justify-between p-7 sm:p-10 xl:p-14">
                <div className="mx-auto w-full max-w-md">
                  <div
                    role="tablist"
                    aria-label="Authentication mode"
                    onKeyDown={handleTabKeyDown}
                    className="grid grid-cols-2 rounded-md border border-border bg-background/80 p-1"
                  >
                    {tabs.map((tab) => {
                      const selected = activeTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          ref={(el) => {
                            tabRefs.current[tab.id] = el;
                          }}
                          type="button"
                          role="tab"
                          id={`tab-${tab.id}`}
                          aria-selected={selected}
                          aria-controls={`panel-${tab.id}`}
                          tabIndex={selected ? 0 : -1}
                          onClick={() => selectTab(tab.id, false)}
                          className={cn(
                            "relative cursor-pointer rounded-md px-4 py-2.5 text-sm font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                            selected
                              ? "text-foreground"
                              : "text-muted-foreground hover:text-foreground",
                          )}
                        >
                          {selected ? (
                            <motion.span
                              layoutId="auth-tab-indicator"
                              transition={reduce || viaKeyboard ? { duration: 0 } : TAB_SPRING}
                              aria-hidden="true"
                              className="absolute inset-0 rounded-md border border-white/15 bg-card shadow-xs"
                            />
                          ) : null}
                          <span className="relative z-10">{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-9">
                    <div
                      id="panel-login"
                      role="tabpanel"
                      aria-labelledby="tab-login"
                      hidden={activeTab !== "login"}
                    >
                      <div>
                        <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">
                          Welcome back
                        </p>
                        <h1 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                          Log in to Post<span className="text-primary">Tandem</span>
                        </h1>
                        <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
                          Return to your drafts, approved schedules, and post reviews with your
                          Google account.
                        </p>

                        <button
                          type="button"
                          onClick={() => setOauthNotice("login")}
                          className="mt-8 flex h-11 w-full cursor-pointer items-center justify-center gap-3 rounded-md bg-foreground px-4 text-sm font-semibold text-background shadow-sm transition-[transform,background-color] duration-150 ease-(--ease-out) hover:bg-foreground/90 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/60 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100"
                        >
                          <GoogleIcon className="size-4 shrink-0" />
                          Continue with Google
                        </button>

                        <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                          Google sign-in only — no passwords to manage. YouTube and Instagram
                          permissions are requested separately inside your workspace.
                        </p>
                      </div>
                    </div>

                    <div
                      id="panel-signup"
                      role="tabpanel"
                      aria-labelledby="tab-signup"
                      hidden={activeTab !== "signup"}
                    >
                      <div>
                        <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">
                          Create account
                        </p>
                        <h1 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                          Start with Google.
                        </h1>
                        <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
                          PostTandem is in a private pilot. Sign up with Google to get your
                          workspace ready when access opens.
                        </p>

                        <button
                          type="button"
                          onClick={() => setOauthNotice("signup")}
                          className="mt-8 flex h-11 w-full cursor-pointer items-center justify-center gap-3 rounded-md bg-foreground px-4 text-sm font-semibold text-background shadow-sm transition-[transform,background-color] duration-150 ease-(--ease-out) hover:bg-foreground/90 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/60 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100"
                        >
                          <GoogleIcon className="size-4 shrink-0" />
                          Sign up with Google
                        </button>

                        <ul className="mt-6 space-y-2.5 border-t border-border pt-6 text-sm text-muted-foreground">
                          {signupPoints.map((point) => (
                            <li key={point} className="flex items-start gap-2.5">
                              <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div role="status" aria-live="polite" aria-atomic="true">
                      {oauthNotice ? (
                        <div className="mt-6 flex items-start gap-3 rounded-md border border-primary/35 bg-card p-4 text-sm">
                          <Info className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                          <div className="space-y-1">
                            <p className="font-medium text-foreground">
                              Google {oauthNotice === "login" ? "sign-in" : "sign-up"} isn&apos;t
                              connected yet.
                            </p>
                            <p className="text-xs leading-relaxed text-muted-foreground">
                              Auth is still being wired up for the private pilot. Once Google OAuth
                              is configured, this button will sign you straight in.
                            </p>
                          </div>
                        </div>
                      ) : null}
                    </div>
                  </div>
                </div>

                <p className="mx-auto mt-10 w-full max-w-md border-t border-border pt-6 text-xs text-muted-foreground">
                  {activeTab === "login" ? (
                    <>
                      New to PostTandem?{" "}
                      <button
                        type="button"
                        onClick={() => selectTab("signup")}
                        className="cursor-pointer font-medium text-primary underline-offset-4 hover:underline"
                      >
                        Switch to Sign up
                      </button>
                    </>
                  ) : (
                    <>
                      Already have a pilot account?{" "}
                      <button
                        type="button"
                        onClick={() => selectTab("login")}
                        className="cursor-pointer font-medium text-primary underline-offset-4 hover:underline"
                      >
                        Switch to Log in
                      </button>
                    </>
                  )}
                </p>
              </div>

              <AuthStage />
            </div>
          </Frame>
        </main>
      </div>
    </MotionProvider>
  );
}
