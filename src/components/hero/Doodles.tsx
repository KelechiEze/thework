"use client";

import { motion, useScroll, useTransform, type BezierDefinition } from "framer-motion";
import { useRef, type RefObject } from "react";
import s from "./Hero.module.css";

const pen: BezierDefinition = [0.65, 0, 0.35, 1];

/**
 * Draws a stroke like a marker on paper: the path "grows" from its start
 * point (pathLength 0 → 1). Opacity flips on at the same moment so the
 * round line-cap dot doesn't show before the pen touches down.
 */
const draw = (delay: number, duration = 1.2, ease: BezierDefinition = pen) => ({
  initial: { pathLength: 0, opacity: 0 },
  animate: { pathLength: 1, opacity: 1 },
  transition: {
    pathLength: { delay, duration, ease },
    opacity: { delay, duration: 0.01 },
  },
});

/** Arrow-head barbs are flicked out quickly from the tip. */
const flick = (delay: number) => draw(delay, 0.28, [0.3, 0, 0.2, 1]);

/** After an arrow finishes drawing it gives a little "landing" nudge. */
const settle = (delay: number, dx: number, dy: number) => ({
  initial: { x: 0, y: 0 },
  animate: { x: [0, dx, 0], y: [0, dy, 0] },
  transition: { delay, duration: 0.55, ease: "easeOut" as const },
});

/** Hand-drawn strokes traced from the design (viewBox = 1440-wide card). */
export default function Doodles() {
  // Parallax is measured against the doodles themselves, so a copy of the
  // hero further down the page (the loop) behaves exactly like the original.
  const ref = useRef<SVGSVGElement>(null);
  const { scrollYProgress } = useScroll({
    // useScroll only types HTML targets, but measuring an <svg> works the same
    target: ref as unknown as RefObject<HTMLElement>,
    offset: ["start start", "end start"],
  });
  const yOrange = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const yYellow = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const yBlue = useTransform(scrollYProgress, [0, 1], [0, -25]);

  return (
    <svg
      ref={ref}
      className={s.doodles}
      viewBox="0 0 1440 620"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Coral loop + arrow (left): enters from the edge, loops, points at the headline */}
      <motion.g style={{ y: yOrange }} stroke="#FF8F6E" strokeWidth={17}>
        <motion.g {...settle(2.75, 6, 3)}>
          <motion.path
            d="M-20 396C10 430 70 452 125 435C170 420 195 385 180 360C168 340 125 335 105 362C92 382 98 420 125 435C170 462 230 490 290 500"
            {...draw(0.9, 1.5)}
          />
          {/* barbs drawn outward from the tip */}
          <motion.path d="M291 500L240 455" {...flick(2.38)} />
          <motion.path d="M291 500L222 522" {...flick(2.5)} />
        </motion.g>
      </motion.g>

      {/* Yellow squiggle + arrow (right): comes in from the right edge */}
      <motion.g style={{ y: yYellow }} stroke="#FEE283" strokeWidth={15}>
        <motion.g {...settle(2.75, -6, 2)}>
          <motion.path
            d="M1460 252C1420 248 1398 258 1385 275C1370 296 1360 325 1330 330C1305 334 1300 312 1280 316C1262 320 1262 352 1240 355C1220 358 1210 345 1190 348C1165 352 1145 362 1130 370"
            {...draw(1.1, 1.4)}
          />
          <motion.path d="M1130 370L1162 330" {...flick(2.48)} />
          <motion.path d="M1130 370L1186 407" {...flick(2.6)} />
        </motion.g>
      </motion.g>

      {/* Blue tally mark (right edge): one down-stroke, then two lines out to the edge */}
      <motion.g style={{ y: yBlue }} stroke="#3557F2" strokeWidth={11}>
        <motion.path d="M1334 445C1330 475 1335 505 1340 528" {...draw(1.6, 0.4)} />
        <motion.path d="M1336 475C1372 472 1410 471 1460 471" {...draw(1.95, 0.5)} />
        <motion.path
          d="M1331 502C1325 505 1340 504 1350 503C1390 503 1420 503 1460 503"
          {...draw(2.2, 0.5)}
        />
      </motion.g>
    </svg>
  );
}
