import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Chip } from "./chip";
import { Frame } from "./frame";
import { Reveal } from "./reveal";

const stages = [
  {
    step: "01",
    title: "Personal pilot",
    status: "In progress",
    tone: "primary" as const,
    body: "Proving one vertical video end-to-end across YouTube Shorts and Instagram Reels with real recovery.",
  },
  {
    step: "02",
    title: "Full launch loop",
    status: "Next",
    tone: "info" as const,
    body: "Standard YouTube videos, Instagram feed posts, automatic metrics, and sourced topic research.",
  },
  {
    step: "03",
    title: "Public signup",
    status: "After review",
    tone: "neutral" as const,
    body: "Opens once Google and Meta app verifications are complete and per-creator costs are measured.",
  },
];

export function EarlyAccess() {
  return (
    <section id="early-access" className="relative scroll-mt-16 overflow-hidden border-b border-border">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[34rem] bg-[radial-gradient(60%_70%_at_50%_100%,oklch(0.89_0.18_110/0.09),transparent_70%)]"
      />
      <Frame className="relative py-20 sm:py-28">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-primary">
            Early access
          </p>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Proven in practice <span className="text-primary">before public signup.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">
            PostTandem is running on a private pilot channel first so live publishing, playback
            quality, and recovery are rock-solid before other creators trust their work to it.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="h-11 w-full rounded-md px-5 text-sm font-semibold shadow-cta sm:w-auto"
            >
              <Link href="/login?tab=signup">
                Preview Google sign-up
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-11 w-full rounded-md px-5 text-sm font-semibold sm:w-auto"
            >
              <a href="#research">Explore research workflow</a>
            </Button>
          </div>
        </Reveal>

        <ol className="mt-14 grid gap-5 md:grid-cols-3">
          {stages.map((stage, i) => (
            <li key={stage.title}>
              <Reveal delay={i * 0.08} className="h-full">
                <div
                  className={cn(
                    "flex h-full flex-col rounded-md border p-6 sm:p-7",
                    stage.tone === "primary"
                      ? "border-primary/40 bg-card shadow-stack"
                      : "border-border bg-card/60",
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-primary">{stage.step}</span>
                    <Chip tone={stage.tone}>{stage.status}</Chip>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold">{stage.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{stage.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Frame>
    </section>
  );
}
