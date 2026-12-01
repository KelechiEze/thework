"use client";

import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { Envelope, Heart3D, Megaphone } from "./Objects";
import { ease } from "./Reveal";
import s from "./Services.module.css";

const WORD = "Services";

const CARDS = [
  { n: "01", title: ["Define Your Brand", "Strategy and Voice"], label: "Brand Strategy", color: "#ff7a2b", Obj: Megaphone },
  { n: "02", title: ["Design, Refine,", "and Systemize"], label: "Visual Identity", color: "#ff6caa", Obj: Heart3D },
  { n: "03", title: ["Launch and Grow", "With Purpose"], label: "Brand Campaigns", color: "#6928ff", Obj: Envelope },
];

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const seg = (v: number, a: number, b: number) => clamp01((v - a) / (b - a));
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" aria-hidden="true">
      <circle cx="5" cy="12" r="2" fill="currentColor" />
      <path d="M9 12h10M15 7l5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Services() {
  const pinRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const envRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({ target: pinRef, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 150, damping: 28, restDelta: 0.0005 });

  useMotionValueEvent(p, "change", (v) => {
    const g = easeOut(seg(v, 0.08, 0.5));
    if (pillRef.current) {
      pillRef.current.style.width = `${(g * 1.7).toFixed(3)}em`;
      pillRef.current.style.marginLeft = `${(g * 0.25).toFixed(3)}em`;
      pillRef.current.style.opacity = `${Math.min(1, g * 4)}`;
    }
    const e = easeOut(seg(v, 0.15, 0.55));
    if (envRef.current) {
      const bob = Math.sin(v * 18) * 6;
      envRef.current.style.transform = `translate(${((1 - e) * -40).toFixed(2)}vw, ${((1 - e) * -35 ).toFixed(2)}vh) translateY(${bob.toFixed(1)}px) rotate(${(-18 - (1 - e) * 70).toFixed(1)}deg) scale(${(0.4 + e * 0.6).toFixed(3)})`;
      envRef.current.style.opacity = `${Math.min(1, e * 3)}`;
    }
  });

  /* the middle card rises faster than its neighbours */
  const { scrollYProgress: cp } = useScroll({ target: cardsRef, offset: ["start end", "end start"] });
  const ySide = useTransform(cp, [0, 1], [60, -60]);
  const yMid = useTransform(cp, [0, 1], [0, -190]);

  return (
    <section className={s.section} id="service" aria-label="Services">
      <div ref={pinRef} className={s.pin}>
        <div className={s.stage}>
          <div className={s.headWrap}>
            <div ref={envRef} className={s.envelope}>
              <Envelope />
            </div>
            <motion.h2
              className={s.word}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.8 }}
            >
              {WORD.split("").map((ch, i) => (
                <span key={i} className={s.mask}>
                  <motion.span
                    className={s.letter}
                    variants={{
                      hidden: { y: "115%", rotate: 8 },
                      show: { y: "0%", rotate: 0, transition: { duration: 0.9, ease, delay: i * 0.045 } },
                    }}
                  >
                    {ch}
                  </motion.span>
                </span>
              ))}
              <span ref={pillRef} className={s.pill} aria-hidden="true">
                <span className={s.ticker}>
                  {Array.from({ length: 6 }, (_, i) => (
                    <span key={i}>betely.</span>
                  ))}
                </span>
              </span>
            </motion.h2>
          </div>
        </div>
      </div>

      <div ref={cardsRef} className={s.cards}>
        {CARDS.map(({ n, title, label, color, Obj }, i) => (
          <motion.article
            key={n}
            className={`${s.card} ${i === 1 ? s.cardMid : ""}`}
            style={{ y: i === 1 ? yMid : ySide }}
          >
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, ease, delay: i * 0.1 }}
            >
              <h3 className={s.cardTitle}>
                {title[0]}
                <br />
                {title[1]}
              </h3>
              <a href="#contact" className={s.tile} style={{ background: color }}>
                <span className={s.tileLabel}>{label}</span>
                <span className={s.tileNum}>{n}</span>
                <span className={s.tileArrow}>
                  <Arrow />
                </span>
                <motion.span
                  className={s.obj}
                  initial={{ rotate: -20, scale: 0.6, opacity: 0 }}
                  whileInView={{ rotate: 0, scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 140, damping: 12, delay: 0.3 + i * 0.1 }}
                >
                  <Obj />
                </motion.span>
              </a>
            </motion.div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
