import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Bento, BentoTile } from "./bento";
import { Frame } from "./frame";
import { StudioFrame } from "./studio-frame";

export function EarlyAccess() {
  return (
    <section id="early-access" aria-labelledby="pilot-title" className="border-b border-border">
      <Frame className="py-16 sm:py-22">
        <Bento>
          <BentoTile className="flex flex-col justify-center bg-primary p-5 text-primary-foreground sm:col-span-4 sm:p-8 lg:col-span-8 lg:p-10">
            <p className="text-sm font-semibold">Private pilot</p>
            <h2 id="pilot-title" className="mt-3 font-display text-4xl leading-[1.03] font-semibold tracking-[-0.045em] text-balance sm:text-5xl">One video is where it starts.</h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed sm:text-base">The pilot starts with Shorts and Reels. Public signup follows after the publishing flow has been exercised on real accounts.</p>
            <Button asChild variant="outline" className="mt-6 h-11 w-fit gap-2 border-transparent bg-background px-4 font-semibold text-foreground dark:border-transparent dark:bg-background dark:hover:bg-card"><a href="#publish-demo">Explore the publishing demo <ArrowRight aria-hidden="true" /></a></Button>
          </BentoTile>
          <BentoTile className="min-h-38 sm:col-span-2 lg:col-span-4">
            <StudioFrame frame="reveal" sizes="(min-width: 640px) 32vw, 90vw" className="absolute inset-0 [&_img]:object-[50%_62%]" decorative />
          </BentoTile>
        </Bento>
      </Frame>
    </section>
  );
}
