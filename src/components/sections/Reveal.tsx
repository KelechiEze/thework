"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

export const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Headline lines that slide up from behind a mask, one after another,
 * when they scroll into view (the clipped "rising text" used site-wide).
 */
export function MaskLines({
  lines,
  className,
  lineClassName,
  delay = 0,
  stagger = 0.09,
  as: Tag = "h2",
  amount = 0.6,
}: {
  lines: ReactNode[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
  as?: "h2" | "h3" | "p" | "div";
  amount?: number;
}) {
  return (
    <Tag className={className}>
      {lines.map((line, i) => (
        // The mask (not the clipped text inside it) is what gets observed:
        // text hidden by overflow never counts as "in view".
        <motion.span
          key={i}
          className={lineClassName}
          style={{ display: "block", overflow: "hidden", paddingBottom: "0.08em", marginBottom: "-0.08em" }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount }}
        >
          <motion.span
            style={{ display: "block" }}
            variants={{
              hidden: { y: "110%" },
              show: { y: "0%", transition: { duration: 0.9, ease, delay: delay + i * stagger } },
            }}
          >
            {line}
          </motion.span>
        </motion.span>
      ))}
    </Tag>
  );
}

/** Simple fade + rise on enter. */
export function FadeUp({
  children,
  className,
  delay = 0,
  y = 28,
  amount = 0.3,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  amount?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.8, ease, delay }}
    >
      {children}
    </motion.div>
  );
}
