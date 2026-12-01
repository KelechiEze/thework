"use client";

import {
  MotionConfig,
  MotionGlobalConfig,
  motion,
  type Variants,
} from "framer-motion";
import Doodles from "./Doodles";
import s from "./Hero.module.css";
import Navbar from "./Navbar";
import StatCards from "./StatCards";

const ease = [0.22, 1, 0.36, 1] as const;

// QA helper: append ?still to the URL to render the final (post-animation) state.
if (
  typeof window !== "undefined" &&
  new URLSearchParams(window.location.search).has("still")
) {
  MotionGlobalConfig.skipAnimations = true;
}

const LINES = [
  { text: "Revitalize Your", cls: s.line1 },
  { text: "Brand with Expert", cls: s.line2 },
  { text: "Consulting Services", cls: s.line3 },
];

const headline: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.075, delayChildren: 0.2 } },
};

const word: Variants = {
  hidden: { y: "110%", rotate: 6, opacity: 0 },
  show: {
    y: "0%",
    rotate: 0,
    opacity: 1,
    transition: { duration: 1, ease },
  },
};

/** `clone` renders a decorative copy (used for the end-of-page loop). */
export default function Hero({ clone = false }: { clone?: boolean }) {
  return (
    <MotionConfig reducedMotion="user">
      <div className={s.page} aria-hidden={clone || undefined} inert={clone || undefined}>
        <motion.div
          className={s.card}
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.9, ease }}
        >
          <Doodles />
          <Navbar />

          <section className={s.hero} id={clone ? undefined : "about"}>
            <motion.h1
              className={s.headline}
              variants={headline}
              initial="hidden"
              animate="show"
            >
              {LINES.map((line) => (
                <span key={line.text} className={`${s.line} ${line.cls}`}>
                  {line.text.split(" ").map((w, i, arr) => (
                    <span key={w + i}>
                      <span className={s.wordMask}>
                        <motion.span className={s.word} variants={word}>
                          {w}
                        </motion.span>
                      </span>
                      {i < arr.length - 1 ? " " : null}
                    </span>
                  ))}
                </span>
              ))}
            </motion.h1>

            <motion.p
              className={s.intro}
              initial={{ y: 20, opacity: 0, filter: "blur(8px)" }}
              animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.9, ease, delay: 0.65 }}
            >
              As a brand consultant, I understand the importance{" "}
              <br />
              of creating a strong and recognizable brand.
            </motion.p>

            <StatCards />
          </section>
        </motion.div>
      </div>
    </MotionConfig>
  );
}
