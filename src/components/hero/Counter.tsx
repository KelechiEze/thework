"use client";

import {
  animate,
  motion,
  MotionGlobalConfig,
  useInView,
  useMotionValue,
  useTransform,
} from "framer-motion";
import { useEffect, useRef } from "react";

export default function Counter({
  to,
  suffix = "",
  delay = 0,
  duration = 2.2,
  className,
}: {
  to: number;
  suffix?: string;
  delay?: number;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const value = useMotionValue(0);
  const text = useTransform(value, (v) => `${Math.round(v)}${suffix}`);

  useEffect(() => {
    if (MotionGlobalConfig.skipAnimations) {
      value.set(to);
      return;
    }
    if (!inView) return;
    const controls = animate(value, to, {
      delay,
      duration,
      ease: [0.16, 1, 0.3, 1],
    });
    return () => controls.stop();
  }, [inView, to, delay, duration, value]);

  return (
    <motion.span ref={ref} className={className} aria-label={`${to}${suffix}`}>
      {text}
    </motion.span>
  );
}
