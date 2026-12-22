import { ArrowRight, Play } from "lucide-react";
import type { CSSProperties } from "react";
import { Button } from "@/components/ui/button";
import { Frame } from "./frame";
import { HeroComposer } from "./hero-composer";

function rise(delay: number) {
  return { "--delay": `${delay}ms` } as CSSProperties;
}

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <Frame className="pt-14 pb-16 sm:pt-20 sm:pb-22 lg:pt-24 lg:pb-24">
        <div className="mx-auto max-w-4xl text-center">
          <p
            className="animate-rise font-mono text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground"
            style={rise(0)}
          >
            Research · Scripts · Publishing · Reviews
          </p>
          <h1
            className="animate-rise mt-5 font-display text-[clamp(2.25rem,9vw,3rem)] font-semibold leading-[0.98] tracking-[-0.03em] text-balance sm:text-6xl lg:text-7xl xl:text-[5rem]"
            style={rise(70)}
          >
            Focus on{" "}
            <span className="relative inline-block -translate-y-0.5 rotate-6 rounded-md border-4 border-background bg-primary p-2 align-middle text-primary-foreground shadow-stack sm:p-2.5 lg:p-3">
              <Play className="size-5 fill-current sm:size-7 lg:size-8" aria-hidden="true" />
            </span>{" "}
            creating.
            <br />
            We handle <span className="text-primary">everything else.</span>
          </h1>
          <p
            className="animate-rise mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg"
            style={rise(140)}
          >
            Your creativity deserves your full attention. Let PostTandem handle topic research,
            sourced scripts, uploading across platforms, and performance reviews—all in one chat.
          </p>
          <div
            className="animate-rise mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
            style={rise(210)}
          >
            <Button
              asChild
              size="lg"
              className="h-11 w-full rounded-md px-5 text-sm font-semibold shadow-cta sm:w-auto"
            >
              <a href="#early-access">
                Get early access
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-11 w-full rounded-md px-5 text-sm font-semibold sm:w-auto"
            >
              <a href="#how-it-works">See how it works</a>
            </Button>
          </div>
        </div>

        <div className="animate-rise" style={rise(280)}>
          <HeroComposer />
        </div>
      </Frame>
    </section>
  );
}
