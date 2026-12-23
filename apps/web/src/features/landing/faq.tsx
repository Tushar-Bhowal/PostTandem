import { ChevronDown } from "lucide-react";
import { Bento, BentoTile } from "./bento";
import { Frame } from "./frame";
import { SectionHeading } from "./section-heading";

const questions = [
  { title: "Do I upload separately to each platform?", answer: "Attach the original in PostTandem and tell the chat where it should go. Preview the title, caption, cover, and time for each destination. After you approve, PostTandem handles the uploads and tracks each post separately." },
  { title: "Can I start with an idea instead of a video?", answer: "Yes. Bring a topic, a brief, or a rough draft. The planned research workspace helps you compare angles, review relevant public posts and sources, and develop a script before filming." },
  { title: "Can PostTandem see a competitor's private stats?", answer: "Competitor research uses information available publicly. Connected accounts supply the performance reports you have permission to access for your own posts." },
  { title: "Can I customize each version?", answer: "Yes. Keep your YouTube title, write a different Instagram caption, choose separate covers where supported, and set different times. In-app trimming and rendering are planned for the editor." },
  { title: "What if a post fails?", answer: "The intended release flow shows you which destination needs attention and lets you retry it without republishing a successful destination." },
  { title: "What can I use today?", answer: "This site demonstrates the intended product using sample projects. The first private pilot focuses on one original published as a YouTube Short and an Instagram Reel. Public signup is planned after the pilot." },
  { title: "Which channels are on the roadmap?", answer: "YouTube and Instagram come first. Publishing to Facebook Reels, LinkedIn, and X is planned." },
];

export function Faq() {
  return (
    <section id="faq" className="faq border-b border-border">
      <Frame className="py-16 sm:py-22">
        <Bento>
          <BentoTile className="bg-background p-5 sm:col-span-6 sm:p-8 lg:col-span-4">
            <SectionHeading eyebrow="FAQ" title="Before your first post." description="What you approve, what each platform returns, and where the pilot begins." />
          </BentoTile>
          <BentoTile className="divide-y divide-border px-4 sm:col-span-6 sm:px-7 lg:col-span-8">
            {questions.map(({ title, answer }) => (
              <details key={title} className="group">
                <summary className="flex min-h-13 cursor-pointer list-none items-center justify-between gap-3 rounded-md py-3.5 text-left font-medium focus-visible:outline-2 [&::-webkit-details-marker]:hidden">
                  {title}<ChevronDown className="size-4 shrink-0 text-muted-foreground group-open:rotate-180 motion-safe:transition-transform" aria-hidden="true" />
                </summary>
                <p className="max-w-prose pb-4 pr-6 text-sm leading-relaxed text-muted-foreground">{answer}</p>
              </details>
            ))}
          </BentoTile>
        </Bento>
      </Frame>
    </section>
  );
}
