"use client";

import { motion } from "framer-motion";
import { Heart3D, Orb } from "./Objects";
import { ease } from "./Reveal";
import s from "./Statement.module.css";

function Inline({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <motion.span
      className={s.inline}
      variants={{
        hidden: { scale: 0, rotate: -40 },
        show: { scale: 1, rotate: 0, transition: { type: "spring", stiffness: 220, damping: 13, delay } },
      }}
    >
      {children}
    </motion.span>
  );
}

const LINES: React.ReactNode[] = [
  <>Betely&rsquo;s Brand Strategists Shape</>,
  <>
    Your Story{" "}
    <Inline delay={0.45}>
      <Heart3D />
    </Inline>{" "}
    Into a Clear, Consistent
  </>,
  <>Identity, Turning First Impressions</>,
  <>
    Into Loyalty{" "}
    <Inline delay={0.7}>
      <Orb />
    </Inline>{" "}
    and Lasting Growth
  </>,
];

/** Big centred statement; each line rises from its own mask. */
export default function Statement() {
  return (
    <section className={s.section} aria-label="Our approach">
      <h2 className={s.text}>
        {LINES.map((line, i) => (
          <motion.span
            key={i}
            className={s.mask}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.9 }}
          >
            <motion.span
              className={s.line}
              variants={{
                hidden: { y: "105%" },
                show: { y: "0%", transition: { duration: 1, ease, delay: i * 0.12 } },
              }}
            >
              {line}
            </motion.span>
          </motion.span>
        ))}
      </h2>
    </section>
  );
}
