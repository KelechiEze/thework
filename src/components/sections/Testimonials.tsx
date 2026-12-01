"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ease, MaskLines } from "./Reveal";
import s from "./Testimonials.module.css";

const QUOTES = [
  {
    text: "Betely transformed how our customers see us. With a sharper identity and a clear voice, our engagement soared and our pitch finally lands. Highly recommend!",
    name: "Caleb Whitmore",
    role: "Founder, Northwind",
  },
  {
    text: "Since working with Betely, our brand has reached new heights of clarity and consistency. I've watched first-hand how the new strategy shaped every campaign.",
    name: "Zephyr Finnegan",
    role: "Marketing Director",
  },
  {
    text: "Initially skeptical, I'm thrilled with the rebrand. The strategy sessions were eye-opening and the team made sure every question was swiftly answered.",
    name: "Elodie Harrington",
    role: "Brand Manager",
  },
  {
    text: "Of all the consultants we've tried, Betely stands out. Their workshops and brand guidelines have elevated our presence. An indispensable partner.",
    name: "Azura Everly",
    role: "Content Strategist",
  },
  {
    text: "This team revolutionized my small business's brand. The new logo, packaging and tone of voice have saved me time and helped customers trust us.",
    name: "Xavier Sinclair",
    role: "Owner, Sinclair Coffee",
  },
  {
    text: "Betely has become an indispensable partner for our team. Their clear guidelines help us craft compelling brand stories and grow audience loyalty.",
    name: "Caspian Hawthorne",
    role: "Head of Marketing",
  },
];

function Quote({ q, i }: { q: (typeof QUOTES)[number]; i: number }) {
  return (
    <motion.figure
      className={s.card}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.9, ease, delay: (i % 3) * 0.08 }}
    >
      <span className={s.mark} aria-hidden="true">
        &ldquo;
      </span>
      <blockquote className={s.text}>{q.text}</blockquote>
      <figcaption className={s.who}>
        <span className={s.name}>{q.name}</span>
        <span className={s.role}>{q.role}</span>
      </figcaption>
    </motion.figure>
  );
}

export default function Testimonials() {
  const gridRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: gridRef, offset: ["start end", "end start"] });
  const ySide = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const yMid = useTransform(scrollYProgress, [0, 1], [20, -150]);
  const cols = [
    [QUOTES[0], QUOTES[1]],
    [QUOTES[2], QUOTES[3]],
    [QUOTES[4], QUOTES[5]],
  ];

  return (
    <section className={s.section} id="teams" aria-label="Client testimonials">
      <MaskLines className={s.title} lines={["See What Our Clients", "Have To Say!"]} />
      <div ref={gridRef} className={s.grid}>
        {cols.map((col, c) => (
          <motion.div key={c} className={s.col} style={{ y: c === 1 ? yMid : ySide }}>
            {col.map((q, r) => (
              <Quote key={q.name} q={q} i={c + r * 3} />
            ))}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
