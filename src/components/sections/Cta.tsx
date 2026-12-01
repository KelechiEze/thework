"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { RibbonSculpture } from "./Objects";
import { ease } from "./Reveal";
import s from "./Cta.module.css";

const LINES = ["Build a Brand People", "Remember, Trust", "and Choose."];

const SOCIALS = [
  {
    label: "Facebook",
    d: "M14 8h3V4h-3c-2.8 0-4.5 1.8-4.5 4.6V11H7v4h2.5v9h4v-9H17l.5-4h-4V9c0-.6.4-1 1-1z",
  },
  { label: "X", d: "M4 4l7.2 9.6L4.4 20H6l6-5.6 4.2 5.6H20l-7.6-10.2L18.8 4h-1.6l-5.4 5-3.8-5H4z" },
  {
    label: "Instagram",
    d: "M8 3h8a5 5 0 015 5v8a5 5 0 01-5 5H8a5 5 0 01-5-5V8a5 5 0 015-5zm0 2a3 3 0 00-3 3v8a3 3 0 003 3h8a3 3 0 003-3V8a3 3 0 00-3-3H8zm4 3.5a3.5 3.5 0 110 7 3.5 3.5 0 010-7zm0 2a1.5 1.5 0 100 3 1.5 1.5 0 000-3zM17 6.2a.9.9 0 110 1.8.9.9 0 010-1.8z",
  },
  {
    label: "LinkedIn",
    d: "M4 3h16a1 1 0 011 1v16a1 1 0 01-1 1H4a1 1 0 01-1-1V4a1 1 0 011-1zm3 7v8h2.5v-8H7zm1.25-4a1.4 1.4 0 100 2.8 1.4 1.4 0 000-2.8zM11 10v8h2.5v-4.2c0-1.1.6-1.8 1.5-1.8s1.3.6 1.3 1.8V18H19v-4.8c0-2.3-1.2-3.4-3-3.4-1.1 0-1.9.5-2.5 1.2V10H11z",
  },
];

const LINKS = [
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#service" },
  { label: "Our Works", href: "#works" },
  { label: "Our Teams", href: "#teams" },
  { label: "Contact", href: "#contact" },
];

export default function Cta() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });
  const scale = useTransform(p, [0, 1], [0.9, 1]);
  const y = useTransform(p, [0, 1], [90, 0]);
  const radius = useTransform(p, [0, 1], [48, 30]);
  const textOpacity = useTransform(p, [0.35, 0.85], [0.35, 1]);
  const artY = useTransform(p, [0, 1], [80, 0]);
  const artRotate = useTransform(p, [0, 1], [-14, 0]);

  return (
    <footer className={s.wrap} id="contact">
      <div ref={ref} className={s.outer}>
        <motion.div className={s.card} style={{ scale, y, borderRadius: radius }}>
          <motion.div className={s.copy} style={{ opacity: textOpacity }}>
            <motion.h2 className={s.title} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.8 }}>
              {LINES.map((l, i) => (
                <span key={l} className={s.mask}>
                  <motion.span
                    style={{ display: "block" }}
                    variants={{
                      hidden: { y: "110%" },
                      show: { y: "0%", transition: { duration: 0.9, ease, delay: i * 0.1 } },
                    }}
                  >
                    {l}
                  </motion.span>
                </span>
              ))}
            </motion.h2>
            <motion.a
              href="#contact"
              className={s.btn}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease, delay: 0.35 }}
            >
              Book a Free Call
            </motion.a>
          </motion.div>
          <motion.div className={s.art} style={{ y: artY, rotate: artRotate }}>
            <div className={s.float}>
              <RibbonSculpture />
            </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.nav
        className={s.footer}
        aria-label="Footer"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease }}
      >
        {LINKS.map((l) => (
          <a key={l.label} href={l.href} className={s.link}>
            {l.label}
          </a>
        ))}
        <div className={s.socials}>
          {SOCIALS.map((so) => (
            <a key={so.label} href="#" aria-label={so.label} className={s.social}>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                <path d={so.d} fillRule="evenodd" />
              </svg>
            </a>
          ))}
        </div>
      </motion.nav>
    </footer>
  );
}
