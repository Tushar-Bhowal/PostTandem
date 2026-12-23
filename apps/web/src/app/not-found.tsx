import { AlertTriangle, ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Logomark } from "@/features/landing/brand-icons";
import { Frame } from "@/features/landing/frame";

export const metadata: Metadata = {
  title: "Page not found — PostTandem",
  description: "The requested page could not be found.",
};

export default function NotFound() {
  return (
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
            href="/login"
            className="shrink-0 rounded-md px-3 py-2 text-sm font-medium whitespace-nowrap text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            Log in
          </Link>
        </div>
      </header>

      <main className="relative flex flex-1 overflow-hidden">
        <Frame className="relative flex flex-1 items-center py-16 sm:py-24">
          <div className="grid w-full items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
            <div className="min-w-0 max-w-2xl">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                Error 404
              </p>
              <p className="mt-4 font-mono text-6xl font-semibold leading-none tracking-tight text-primary sm:text-7xl lg:text-8xl">
                404
              </p>
              <h1 className="mt-4 font-display text-3xl font-semibold leading-[1.08] tracking-tight text-balance sm:text-5xl">
                This page never went live.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg">
                The link may be outdated, or this route does not exist yet. Head back to the home
                page or go straight to sign in.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" className="h-11 rounded-md px-5 text-sm font-semibold shadow-cta">
                  <Link href="/">
                    <ArrowLeft className="size-4" aria-hidden="true" />
                    Back to home
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="h-11 rounded-md px-5 text-sm font-semibold">
                  <Link href="/login">
                    Go to sign in
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </div>

            <div aria-hidden="true" className="relative min-w-0">
              <div className="pointer-events-none absolute -inset-4 bg-dots mask-fade-bottom" />
              <div className="relative rotate-1 rounded-md border border-white/10 bg-card p-6 shadow-stack">
                <div className="flex items-center justify-between gap-2 border-b border-border pb-4">
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
                    Route status
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-warning">
                    <AlertTriangle className="size-3.5" />
                    Needs attention
                  </span>
                </div>
                <dl className="mt-4 space-y-3 font-mono text-xs">
                  <div className="flex items-center justify-between gap-4 rounded-md border border-border bg-background/60 px-3.5 py-2.5">
                    <dt className="text-muted-foreground">Response</dt>
                    <dd className="text-foreground">404 Not Found</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 rounded-md border border-border bg-background/60 px-3.5 py-2.5">
                    <dt className="text-muted-foreground">Destination</dt>
                    <dd className="text-warning">Unavailable</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 rounded-md border border-border bg-background/60 px-3.5 py-2.5">
                    <dt className="text-muted-foreground">Recovery</dt>
                    <dd className="text-primary">Return home</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </Frame>
      </main>

      <footer className="border-t border-border">
        <Frame className="pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
          <p className="text-xs text-muted-foreground">© 2026 PostTandem.</p>
        </Frame>
      </footer>
    </div>
  );
}
