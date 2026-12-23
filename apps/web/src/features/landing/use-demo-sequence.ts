"use client";

import { useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useReducedMotionSafe } from "./use-reduced-motion";

export function useDemoSequence(holds: readonly number[]) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const reduce = useReducedMotionSafe();
  const [step, setStep] = useState(0);
  const [overridden, setOverridden] = useState(false);

  useEffect(() => {
    const hold = holds[step];
    if (!inView || reduce || overridden || hold === undefined) return;

    const timer = window.setTimeout(() => setStep(step + 1), hold);
    return () => window.clearTimeout(timer);
  }, [holds, inView, overridden, reduce, step]);

  function selectStep(next: number) {
    setOverridden(true);
    setStep(next);
  }

  return {
    ref,
    inView,
    reduce,
    selectStep,
    step: reduce && !overridden ? holds.length : step,
  };
}
