"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { ease, MaskLines } from "./Reveal";
import s from "./Faq.module.css";

const FAQS = [
  {
    q: "How does Betely approach a brand strategy project?",
    a: "We start with discovery workshops and audience research, define your positioning and voice, then translate it into an identity system and a launch plan your team can run with.",
  },
  {
    q: "Can you rebrand an existing business without losing our customers?",
    a: "Yes. We audit what people already love about your brand and evolve it carefully, rolling changes out in stages so loyal customers recognise you every step of the way.",
  },
  {
    q: "How long does a typical branding engagement take?",
    a: "A focused identity refresh takes four to six weeks. A full strategy, identity and campaign launch usually runs eight to twelve weeks, depending on scope.",
  },
  {
    q: "How do you measure whether a new brand is working?",
    a: "We set benchmarks for awareness, recall, engagement and conversion before launch, then report on them monthly so you can see exactly what the new brand is delivering.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className={s.section} aria-label="Frequently asked questions">
      <MaskLines className={s.title} lines={["Frequently Asked", "Questions"]} />
      <ul className={s.list}>
        {FAQS.map((f, i) => {
          const isOpen = open === i;
          return (
            <motion.li
              key={f.q}
              className={s.item}
              initial={{ opacity: 0.15, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 1 }}
              transition={{ duration: 0.7, ease, delay: i * 0.08 }}
            >
              <button
                type="button"
                className={s.q}
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span>{f.q}</span>
                <motion.svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.35, ease }}
                  aria-hidden="true"
                >
                  <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </motion.svg>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    className={s.a}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.45, ease }}
                  >
                    <p>{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.li>
          );
        })}
      </ul>
    </section>
  );
}
