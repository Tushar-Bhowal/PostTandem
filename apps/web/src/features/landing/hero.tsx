import { ArrowDown, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Frame } from "./frame";
import { HeroComposer } from "./hero-composer";
import { PlatformMark, publishingPlatforms } from "./platform-mark";

export function Hero() {
  return (
    <section aria-labelledby="landing-title" className="border-b border-border">
      <Frame className="pt-12 pb-16 sm:pt-18 sm:pb-22 lg:pt-22">
        <div className="grid items-end gap-6 lg:grid-cols-[1.3fr_0.7fr] lg:gap-14">
          <h1 id="landing-title" className="animate-rise font-display text-[clamp(2.8rem,7.15vw,6.8rem)] leading-[0.94] font-semibold tracking-[-0.057em] text-balance">
            Upload once.<br /><span className="text-primary">Publish from chat.</span>
          </h1>
          <div className="max-w-md lg:pb-1">
            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
              Drop in one video and tell the chat where it should go. Approve the plan once and PostTandem handles the uploads to your chosen channels. Come back to see how each post did.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
              <Button asChild className="h-11 gap-2 px-4 text-sm font-semibold"><a href="#publish-demo">Try the publishing demo <ArrowDown aria-hidden="true" /></a></Button>
              <a href="#early-access" className="inline-flex min-h-11 items-center gap-2 rounded-md px-1 text-sm font-medium hover:text-primary">Pilot details <ArrowRight className="size-4" aria-hidden="true" /></a>
            </div>
          </div>
        </div>
        <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-border pt-4 sm:mt-9">
          <a href="#platforms" className="rounded-md text-xs font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">Publishing roadmap</a>
          <ul aria-label="Publishing roadmap channels" className="flex flex-wrap items-center gap-x-4 gap-y-3 sm:gap-x-6">
            {publishingPlatforms.map(({ id, name }) => (
              <li key={id} className="flex items-center gap-2 text-sm font-medium">
                <PlatformMark platform={id} className="size-5" />
                {name}
              </li>
            ))}
          </ul>
        </div>
        <HeroComposer />
      </Frame>
    </section>
  );
}
