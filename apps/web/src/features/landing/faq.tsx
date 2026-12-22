import { ChevronDown } from "lucide-react";
import { Frame } from "./frame";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

const questions = [
  {
    q: "Does PostTandem help before I film, or only when a video is finished?",
    a: "Both. You can start with a loose idea, research factual claims, inspect 5–7 relevant public competitor posts, and draft a filmable script in your voice—or skip straight to uploading a finished cut.",
  },
  {
    q: "How does it remember my style and earlier ideas across chats?",
    a: "Your brand brief, saved topic decisions (including angles marked to rework), scripts, and dated post reports live in your workspace, so asking to revisit an older idea pulls the real context and links its sources.",
  },
  {
    q: "What works first in the pilot?",
    a: "The personal pilot begins with one vertical video published as a YouTube Short and an Instagram Reel, followed by standard YouTube videos, Instagram feed posts, automatic results collection, and script reviews.",
  },
  {
    q: "Will anything post without my approval?",
    a: "No. Uploading a file, discussing a time, or asking for suggested copy leaves the post as a draft. A schedule exists only after you confirm the exact version you were shown.",
  },
  {
    q: "What happens if one platform fails?",
    a: "You see a mixed outcome plainly, such as “YouTube is live. Instagram needs reconnection.” The live post is never touched, and your copy and media stay saved so you can recover without re-uploading.",
  },
  {
    q: "Does scheduling depend on AI?",
    a: "No. AI helps with research, drafts, and creative reviews, while publishing executes your recorded approval independently. If an AI provider is down, scheduled posts still go out on time.",
  },
  {
    q: "Will my video quality drop?",
    a: "Your original upload is sent directly whenever the platform accepts it, and any conversion is explained and previewed before approval. Both platforms still transcode after upload, and PostTandem reports what they confirm.",
  },
  {
    q: "Is my content sent to an AI model?",
    a: "Only when a feature needs it, with clear disclosure and creator control first. Account tokens stay outside chat history and model prompts at all times.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-16 border-b border-border">
      <Frame className="py-20 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="FAQ"
              title="Straight answers."
              description="How research, memory, approvals, and publishing work—and what is still in private pilot."
              id="faq-heading"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <div role="group" aria-labelledby="faq-heading" className="faq divide-y divide-border border-y border-border">
              {questions.map(({ q, a }, idx) => (
                <details key={q} open={idx === 0} className="group py-1">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-md py-4 text-left font-display text-lg font-medium focus-visible:outline-2 focus-visible:outline-offset-2 [&::-webkit-details-marker]:hidden">
                    {q}
                    <ChevronDown
                      className="size-5 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="pb-5 pr-9 text-[15px] leading-relaxed text-muted-foreground">{a}</p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </Frame>
    </section>
  );
}
