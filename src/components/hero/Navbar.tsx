"use client";

import { AnimatePresence, motion, type Variants } from "framer-motion";
import { useState } from "react";
import s from "./Hero.module.css";
import { LogoMark } from "./Logo";

const LINKS = [
  { label: "About Us", href: "#about", active: true },
  { label: "Service", href: "#service" },
  { label: "Our Works", href: "#works" },
  { label: "Our Teams", href: "#teams" },
];

const ease = [0.22, 1, 0.36, 1] as const;

const list: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.25 } },
};

const item: Variants = {
  hidden: { y: -18, opacity: 0, filter: "blur(6px)" },
  show: {
    y: 0,
    opacity: 1,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease },
  },
};

function NavLink({
  label,
  href,
  active,
}: {
  label: string;
  href: string;
  active?: boolean;
}) {
  const [hover, setHover] = useState(false);
  return (
    <motion.li variants={item}>
      <a
        href={href}
        className={`${s.link} ${active ? s.linkActive : ""}`}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        {label}
        <motion.span
          className={s.linkUnderline}
          initial={false}
          animate={{ scaleX: hover ? 1 : 0 }}
          transition={{ duration: 0.35, ease }}
        />
      </a>
    </motion.li>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className={s.nav} aria-label="Main">
      <motion.a
        href="#"
        className={s.logo}
        initial={{ x: -24, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease }}
      >
        <motion.span
          style={{ display: "inline-flex" }}
          whileHover={{ rotate: -12, scale: 1.08 }}
          transition={{ type: "spring", stiffness: 300, damping: 14 }}
        >
          <LogoMark />
        </motion.span>
        <span className={s.logoText}>Betely.</span>
      </motion.a>

      <motion.ul
        className={s.links}
        variants={list}
        initial="hidden"
        animate="show"
      >
        {LINKS.map((l) => (
          <NavLink key={l.label} {...l} />
        ))}
      </motion.ul>

      <motion.a
        href="#contact"
        className={s.contact}
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 220, damping: 18, delay: 0.55 }}
        whileHover="hover"
        whileTap={{ scale: 0.95 }}
      >
        <span className={s.contactLabel}>
          <motion.span
            variants={{ hover: { y: "-100%" } }}
            transition={{ duration: 0.35, ease }}
          >
            Contact Us
          </motion.span>
          <motion.span
            aria-hidden
            style={{ position: "absolute", inset: 0, y: "100%" }}
            variants={{ hover: { y: "0%" } }}
            transition={{ duration: 0.35, ease }}
          >
            Contact Us
          </motion.span>
        </span>
      </motion.a>

      <motion.button
        type="button"
        className={s.burger}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        whileTap={{ scale: 0.9 }}
      >
        <span style={{ display: "grid", gap: 5 }}>
          <motion.span animate={{ rotate: open ? 45 : 0, y: open ? 7 : 0 }} />
          <motion.span animate={{ opacity: open ? 0 : 1 }} />
          <motion.span animate={{ rotate: open ? -45 : 0, y: open ? -7 : 0 }} />
        </span>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            className={s.mobileMenu}
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.3, ease }}
          >
            {LINKS.map((l) => (
              <a key={l.label} href={l.href} onClick={() => setOpen(false)}>
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              className={s.mobileContact}
              onClick={() => setOpen(false)}
            >
              Contact Us
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
