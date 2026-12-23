"use client";

import { Check, Minus } from "lucide-react";
import { motion } from "motion/react";
import { Frame } from "./frame";
import { EASE_OUT } from "./motion-provider";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";
import { useReducedMotionSafe } from "./use-reduced-motion";

const comparisons = [
  ["Hunt for the brief, then start the script again.", "Research and script in the same thread."],
  ["Upload the same video in every app.", "Upload once and choose destinations in chat."],
  ["Rewrite captions and check schedules separately.", "Review each version and approve one plan."],
  ["Collect numbers from disconnected dashboards.", "Bring each post’s results back to the project."],
];

export function Problem() {
  const reduce = useReducedMotionSafe();

  return (
    <section className="border-b border-border">
      <Frame className="py-16 sm:py-22">
        <SectionHeading eyebrow="The manual workflow" title="The shoot is done. Keep the work together." description="Your brief, footage, channel versions, and results can live in one project." />
        <Reveal className="mt-8 sm:mt-10">
          <div className="overflow-hidden rounded-md border border-input">
            <table className="w-full table-fixed border-collapse text-left text-sm sm:text-base">
              <thead>
                <tr>
                  <th scope="col" className="w-1/2 border-b border-border bg-card px-3 py-3 font-semibold sm:px-6 sm:py-4">Across separate apps</th>
                  <th scope="col" className="w-1/2 border-b border-l border-primary/20 bg-primary/10 px-3 py-3 font-semibold text-primary sm:px-6 sm:py-4">With PostTandem</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {comparisons.map(([manual, project], index) => (
                  <tr key={manual}>
                    <td className="bg-background px-3 py-3 align-top text-muted-foreground sm:px-6 sm:py-4">
                      <span className="flex items-start gap-2 sm:gap-3"><Minus className="mt-0.5 size-4 shrink-0" aria-hidden="true" /><span>{manual}</span></span>
                    </td>
                    <td className="border-l border-primary/20 bg-primary/6 px-3 py-3 align-top sm:px-6 sm:py-4">
                      <motion.span
                        className="flex items-start gap-2 sm:gap-3"
                        initial={reduce ? false : { opacity: 0.65, x: -3 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.6 }}
                        transition={{ duration: reduce ? 0 : 0.35, delay: reduce ? 0 : index * 0.08, ease: EASE_OUT }}
                      >
                        <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" /><span>{project}</span>
                      </motion.span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </Frame>
    </section>
  );
}
