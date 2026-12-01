"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { TileRecall, TileReach, TileTime } from "./Objects";
import { ease } from "./Reveal";
import s from "./Stats.module.css";

const ROWS = [
  {
    from: 230,
    to: 270,
    format: (n: number) => `+${Math.round(n)}K`,
    tag: "People Reached",
    tagColor: "#ff9a4a",
    desc: "Campaigns built by Betely have reached over 270K people across digital, social and print, turning strangers into followers.",
    Tile: TileReach,
  },
  {
    from: 4,
    to: 8,
    format: (n: number) => `${Math.round(n)}X`,
    tag: "Increase in Recall",
    tagColor: "#ff6caa",
    desc: "Track how a sharper identity lifts brand recall, pinpointing which touchpoints make customers remember and choose you.",
    Tile: TileRecall,
  },
  {
    from: 27,
    to: 40,
    format: (n: number) => `+${Math.round(n)}h`,
    tag: "Saved Monthly",
    tagColor: "#6928ff",
    desc: "Clear brand guidelines and ready-made templates save teams 40+ hours a month while keeping every post on-brand.",
    Tile: TileTime,
  },
];

function Row({ row, first }: { row: (typeof ROWS)[number]; first: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.45"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 26, restDelta: 0.001 });
  const value = useTransform(p, [0.2, 1], [row.from, row.to], { clamp: true });
  const text = useTransform(value, row.format);
  const tileScale = useTransform(p, [0, 0.85], [0.45, 1], { clamp: true });
  const tileY = useTransform(p, [0, 0.85], [60, 0], { clamp: true });
  const { Tile } = row;

  return (
    <div ref={ref} className={s.row}>
      {!first && (
        <motion.span
          className={s.rule}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease }}
        />
      )}
      <motion.div className={s.tile} style={{ scale: tileScale, y: tileY }}>
        <Tile />
      </motion.div>
      <motion.div className={s.numWrap} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.8 }}>
        <motion.span className={s.num}>{text}</motion.span>
        <motion.span
          className={s.tag}
          style={{ background: row.tagColor }}
          variants={{
            hidden: { scale: 0, rotate: 30, opacity: 0 },
            show: {
              scale: 1,
              rotate: -12,
              opacity: 1,
              transition: { type: "spring", stiffness: 260, damping: 14, delay: 0.35 },
            },
          }}
        >
          {row.tag}
        </motion.span>
      </motion.div>
      <motion.p
        className={s.desc}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 0.8, ease, delay: 0.2 }}
      >
        {row.desc}
      </motion.p>
    </div>
  );
}

export default function Stats() {
  return (
    <section className={s.section} aria-label="Results">
      {ROWS.map((row, i) => (
        <Row key={row.tag} row={row} first={i === 0} />
      ))}
    </section>
  );
}
