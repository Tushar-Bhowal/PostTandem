"use client";

import { MotionConfig, type Variants } from "motion/react";
import type { ReactNode } from "react";

export const EASE_OUT = [0.23, 1, 0.32, 1] as const;
export const TAB_SPRING = { type: "spring", bounce: 0, duration: 0.22 } as const;

export function getPanelVariants(reduce: boolean): Variants {
  return {
    enter: (kb: boolean) =>
      kb
        ? { opacity: 1, y: 0, filter: "blur(0px)" }
        : reduce
          ? { opacity: 0 }
          : { opacity: 0, y: 4, filter: "blur(2px)" },
    center: (kb: boolean) => ({
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: kb
        ? { duration: 0 }
        : reduce
          ? { duration: 0.15 }
          : { duration: 0.18, ease: EASE_OUT },
    }),
    exit: (kb: boolean) =>
      kb
        ? { opacity: 0, pointerEvents: "none", transition: { duration: 0 } }
        : reduce
          ? { opacity: 0, pointerEvents: "none", transition: { duration: 0.15 } }
          : {
              opacity: 0,
              y: -4,
              filter: "blur(2px)",
              pointerEvents: "none",
              transition: { duration: 0.18, ease: EASE_OUT },
            },
  };
}

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
