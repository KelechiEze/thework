"use client";

import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  type Variants,
} from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import Counter from "./Counter";
import s from "./Hero.module.css";

const ease = [0.22, 1, 0.36, 1] as const;
/** Delay used when the cards are visible on load (waits for the headline). */
const ON_LOAD = 1.05;
/** Delay used when the cards are revealed later by scrolling. */
const ON_SCROLL = 0.1;

const card: Variants = {
  hidden: { y: 140, opacity: 0 },
  show: ({ i, b }: { i: number; b: number }) => ({
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 70,
      damping: 16,
      mass: 0.9,
      delay: b + i * 0.12,
    },
  }),
};

/**
 * Cards animate in when they enter the viewport. If they are already on
 * screen at load, they wait for the headline; otherwise they start right away.
 */
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const go = useInView(ref, { once: true, amount: 0.15 });
  const mountedAt = useRef<number | null>(null);
  const [b, setB] = useState(ON_LOAD);

  useEffect(() => {
    mountedAt.current = performance.now();
  }, []);

  useEffect(() => {
    if (!go || mountedAt.current === null) return;
    if (performance.now() - mountedAt.current > 700) setB(ON_SCROLL);
  }, [go]);

  return { ref, go, b };
}

const hoverLift = {
  y: -8,
  transition: { type: "spring" as const, stiffness: 300, damping: 20 },
};

function HireButton({ go, b }: { go: boolean; b: number }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 15, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 15, mass: 0.4 });

  const onMove = (e: MouseEvent<HTMLAnchorElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.28);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.28);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      href="#contact"
      className={s.hire}
      style={{ x: sx, y: sy }}
      initial={{ scale: 0, rotate: -120 }}
      animate={go ? { scale: 1, rotate: 0 } : undefined}
      transition={{
        type: "spring",
        stiffness: 160,
        damping: 14,
        delay: b + 0.55,
      }}
      whileHover={{ scale: 1.07 }}
      whileTap={{ scale: 0.94 }}
      onMouseMove={onMove}
      onMouseLeave={reset}
    >
      <motion.span
        className={s.hireLabel}
        style={{ x: sx, y: sy }}
        initial={{ opacity: 0 }}
        animate={go ? { opacity: 1 } : undefined}
        transition={{ delay: b + 0.8, duration: 0.4 }}
      >
        Hire Us!
      </motion.span>
    </motion.a>
  );
}

const AVATARS = ["/images/avatar-1.jpg", "/images/avatar-2.jpg", "/images/avatar-3.jpg"];
const RING_TOPS = [0, 1, 2, 3, 4, 5].map((i) => 48.5 + i * 58);

export default function StatCards() {
  const { ref, go, b } = useReveal();

  const fadeUp = (d: number) => ({
    initial: { y: 24, opacity: 0 },
    animate: go ? { y: 0, opacity: 1 } : undefined,
    transition: { duration: 0.8, ease, delay: b + d },
  });

  return (
    <div className={s.stats} ref={ref}>
      {/* ── 800+ ── */}
      <motion.article
        className={`${s.stat} ${s.yellow}`}
        variants={card}
        custom={{ i: 0, b }}
        initial="hidden"
        animate={go ? "show" : "hidden"}
        whileHover={hoverLift}
      >
        <div className={s.statInner}>
          <Counter to={800} suffix="+" className={s.number} delay={b + 0.2} />
          <motion.span className={s.label} {...fadeUp(0.35)}>
            Project Done
          </motion.span>
          <motion.p className={s.desc} {...fadeUp(0.45)}>
            As a brand consultant, I understand the importance of creating a
            strong and recognizable brand.
          </motion.p>
          <motion.span className={s.date} {...fadeUp(0.55)}>
            April 2023
          </motion.span>
        </div>
      </motion.article>

      {/* ── 30+ ── */}
      <motion.article
        className={`${s.stat} ${s.black}`}
        variants={card}
        custom={{ i: 1, b }}
        initial="hidden"
        animate={go ? "show" : "hidden"}
        whileHover={hoverLift}
      >
        <div className={s.statInner}>
          <Counter to={30} suffix="+" className={s.number} delay={b + 0.3} />
          <motion.span className={s.label} {...fadeUp(0.45)}>
            Professional Teams
          </motion.span>

          <div className={s.avatars}>
            {AVATARS.map((src, i) => (
              <motion.span
                key={src}
                className={s.avatar}
                style={{ zIndex: i + 1 }}
                initial={{ scale: 0, opacity: 0 }}
                animate={go ? { scale: 1, opacity: 1 } : undefined}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 16,
                  delay: b + 0.7 + i * 0.09,
                }}
                whileHover={{ y: -6, scale: 1.12, zIndex: 10 }}
              >
                <Image src={src} alt="Team member" width={68} height={68} />
              </motion.span>
            ))}
            <motion.span
              className={`${s.avatar} ${s.avatarMore}`}
              style={{ zIndex: 4 }}
              initial={{ scale: 0, opacity: 0 }}
              animate={go ? { scale: 1, opacity: 1 } : undefined}
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 16,
                delay: b + 0.97,
              }}
              whileHover={{ y: -6, scale: 1.12 }}
            >
              30+
            </motion.span>
          </div>
        </div>
      </motion.article>

      {/* ── 400+ ── */}
      <motion.article
        className={`${s.stat} ${s.orange}`}
        variants={card}
        custom={{ i: 2, b }}
        initial="hidden"
        animate={go ? "show" : "hidden"}
        whileHover={hoverLift}
      >
        <div className={s.statInner}>
          <Counter to={400} suffix="+" className={s.number} delay={b + 0.4} />
          <motion.span className={s.label} {...fadeUp(0.55)}>
            Happy Client
          </motion.span>
          <motion.p className={s.desc} {...fadeUp(0.65)}>
            As a brand consultant, I understand the importance of creating a
            strong and recognizable brand.
          </motion.p>
        </div>

        <motion.div
          className={s.photo}
          initial={{ y: 80, opacity: 0, scale: 0.96 }}
          animate={go ? { y: 0, opacity: 1, scale: 1 } : undefined}
          transition={{ duration: 1.1, ease, delay: b + 0.45 }}
        >
          <Image
            src="/images/consultant.jpg"
            alt="Smiling brand consultant"
            fill
            sizes="(max-width: 1023px) 54vw, 300px"
            priority
          />
        </motion.div>
      </motion.article>

      {/* spiral-binding rings between the black & coral cards */}
      <div className={s.rings} aria-hidden="true">
        {RING_TOPS.map((top, i) => (
          <motion.span
            key={top}
            className={s.ring}
            style={{ top: `calc(var(--u) * ${top})` }}
            initial={{ scaleX: 0 }}
            animate={go ? { scaleX: 1 } : undefined}
            transition={{
              type: "spring",
              stiffness: 260,
              damping: 18,
              delay: b + 0.5 + i * 0.06,
            }}
          />
        ))}
      </div>

      <HireButton go={go} b={b} />
    </div>
  );
}
