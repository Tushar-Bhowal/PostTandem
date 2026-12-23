"use client";

import { animate, motion, useInView, useMotionValue, useTransform } from "motion/react";
import { useEffect, useRef } from "react";
import { EASE_OUT } from "./motion-provider";
import { useReducedMotionSafe } from "./use-reduced-motion";

const format = new Intl.NumberFormat("en-US");

export function AnimatedNumber({
  value,
  suffix = "",
  countFromZero = false,
  duration = 0.35,
}: {
  value: number;
  suffix?: string;
  countFromZero?: boolean;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotionSafe();
  const number = useMotionValue(countFromZero ? 0 : value);
  const label = useTransform(number, (current) => format.format(Math.round(current)) + suffix);

  useEffect(() => {
    if (reduce) {
      number.jump(value);
      return;
    }
    if (!inView) return;
    const animation = animate(number, value, { duration, ease: EASE_OUT });
    return () => animation.stop();
  }, [duration, inView, number, reduce, value]);

  const finalLabel = format.format(value) + suffix;

  return (
    <span ref={ref} className="tabular-nums">
      <span className="sr-only">{finalLabel}</span>
      <motion.span aria-hidden="true">{reduce ? finalLabel : label}</motion.span>
    </span>
  );
}
