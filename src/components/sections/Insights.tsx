"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { useRef, useState } from "react";
import { ease, MaskLines } from "./Reveal";
import s from "./Insights.module.css";

const TABS = ["Brand Mentions", "Audience Profile", "Brand Sentiment"] as const;
const BAR_COLORS = ["#6b2ff0", "#ff6caa", "#ffd21f"];

/** Final resting pile for the falling tags (x / y as % of the box, rotation in deg). */
const TAGS = [
  { t: "#Identity", x: 30, y: 40, r: -5 },
  { t: "#Logo", x: 56, y: 40, r: -15 },
  { t: "#Storytelling", x: 80, y: 54, r: 40 },
  { t: "#Strategy", x: 11, y: 52, r: 15 },
  { t: "#Voice", x: 42, y: 57, r: 5 },
  { t: "#Naming", x: 66, y: 55, r: -10 },
  { t: "#Rebrand", x: 52, y: 67, r: -5 },
  { t: "#Packaging", x: 10, y: 74, r: -55 },
  { t: "#Design", x: 25, y: 76, r: -40 },
  { t: "#Campaign", x: 86, y: 78, r: 30 },
  { t: "#Trust", x: 43, y: 82, r: 0 },
  { t: "#Social", x: 71, y: 83, r: 0 },
];

const AUDIENCE = [
  { label: "Founders", v: 72 },
  { label: "Marketers", v: 53 },
  { label: "Retailers", v: 38 },
  { label: "Startups", v: 36 },
  { label: "Agencies", v: 31.5 },
  { label: "Creators", v: 30 },
];

const PERIODS = ["3 days", "1 week", "1 month", "3 months", "6 months", "1 year"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"];

const sign = (n: number) => `${n >= 0 ? "+" : ""}${Math.round(n)}%`;

function Mentions() {
  return (
    <div className={s.tags}>
      {TAGS.map((tag, i) => (
        <motion.span
          key={tag.t}
          className={s.tag}
          style={{ left: `${tag.x}%`, top: `${tag.y}%` }}
          initial={{ y: -260 - (i % 4) * 40, x: "-50%", rotate: tag.r + (i % 2 ? 70 : -70), opacity: 0 }}
          animate={{ y: 0, x: "-50%", rotate: tag.r, opacity: 1 }}
          transition={{
            y: { type: "spring", stiffness: 210, damping: 14, mass: 0.9, delay: 0.05 + (11 - i) * 0.06 },
            rotate: { type: "spring", stiffness: 120, damping: 12, delay: 0.05 + (11 - i) * 0.06 },
            opacity: { duration: 0.15, delay: 0.05 + (11 - i) * 0.06 },
          }}
        >
          {tag.t}
        </motion.span>
      ))}
    </div>
  );
}

function Audience() {
  return (
    <div className={s.bars}>
      {AUDIENCE.map((a, i) => (
        <div key={a.label} className={s.barRow}>
          <div className={s.barTrack}>
            <motion.div
              className={s.bar}
              initial={{ width: "0%" }}
              animate={{ width: `${a.v * 1.15}%` }}
              transition={{ duration: 0.9, ease, delay: 0.1 + i * 0.07 }}
            >
              <span className={s.barValue}>{a.v}%</span>
            </motion.div>
          </div>
          <span className={s.barLabel}>{a.label}</span>
        </div>
      ))}
    </div>
  );
}

function Sentiment() {
  return (
    <div className={s.wave}>
      <div className={s.chips}>
        <span className={`${s.chip} ${s.chipOn}`}>by channel</span>
        <span className={s.chip}>by campaign</span>
      </div>
      <svg viewBox="0 0 300 120" preserveAspectRatio="none" className={s.waveSvg} aria-hidden="true">
        <motion.path
          d="M0 40 C30 40 35 95 60 95 C85 95 90 60 110 60 C135 60 140 92 165 92 C200 92 205 20 230 20 C255 20 270 70 300 70"
          fill="none"
          stroke="#ffd21f"
          strokeWidth="3"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.3, ease: [0.65, 0, 0.35, 1] }}
        />
      </svg>
      <motion.span
        className={s.tooltip}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 18, delay: 0.9 }}
      >
        92% positive
      </motion.span>
      <motion.span
        className={s.waveDot}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 15, delay: 1.0 }}
      />
      <div className={s.months}>
        {MONTHS.map((m) => (
          <span key={m}>{m}</span>
        ))}
      </div>
    </div>
  );
}

export default function Insights() {
  const sectionRef = useRef<HTMLElement>(null);
  const fills = useRef<(HTMLSpanElement | null)[]>([]);
  const awareness = useRef<HTMLSpanElement>(null);
  const followers = useRef<HTMLSpanElement>(null);
  const badge1 = useRef<HTMLSpanElement>(null);
  const badge2 = useRef<HTMLSpanElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [tab, setTab] = useState(0);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.0005 });

  useMotionValueEvent(p, "change", (v) => {
    const t = Math.min(2, Math.floor(v * 3));
    if (t !== tab) setTab(t);
    fills.current.forEach((el, i) => {
      if (el) el.style.transform = `scaleX(${Math.min(1, Math.max(0, v * 3 - i))})`;
    });
    if (awareness.current) awareness.current.textContent = sign(24 + v * 42);
    if (followers.current) followers.current.textContent = sign(45 + v * 28);
    if (badge1.current) badge1.current.textContent = sign(-27 + v * 70);
    if (badge2.current) badge2.current.textContent = sign(47 + v * 26);
    if (contentRef.current) contentRef.current.style.transform = `translateY(${(-v * 40).toFixed(1)}px)`;
  });

  return (
    <section ref={sectionRef} className={s.section} id="insights" aria-label="Brand insights and reporting">
      <div className={s.stage}>
        <div ref={contentRef} className={s.inner}>
          <MaskLines className={s.title} lines={["Brand Insights", "and Reporting"]} />

          <motion.div
            className={s.grid}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease, delay: 0.15 }}
          >
            {/* ── left: rotating tab ── */}
            <div className={`${s.panel} ${s.left}`}>
              <AnimatePresence mode="wait">
                <motion.h3
                  key={TABS[tab]}
                  className={s.panelTitle}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  {TABS[tab]}
                </motion.h3>
              </AnimatePresence>
              <div className={s.box}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={tab}
                    className={s.boxInner}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {tab === 0 ? <Mentions /> : tab === 1 ? <Audience /> : <Sentiment />}
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className={s.progress}>
                {BAR_COLORS.map((c, i) => (
                  <span key={c} className={s.track} style={{ background: `${c}33` }}>
                    <span
                      ref={(el) => {
                        fills.current[i] = el;
                      }}
                      className={s.fill}
                      style={{ background: c }}
                    />
                  </span>
                ))}
              </div>
            </div>

            {/* ── right: performance ── */}
            <div className={`${s.panel} ${s.right}`}>
              <h3 className={s.panelTitle}>Brand Performance</h3>
              <div className={s.perf}>
                <div className={s.kpis}>
                  <div className={`${s.kpi} ${s.kpiYellow}`}>
                    <span className={s.kpiLabel}>Brand Awareness</span>
                    <span ref={awareness} className={s.kpiValue}>
                      +24%
                    </span>
                  </div>
                  <div className={`${s.kpi} ${s.kpiPink}`}>
                    <span className={s.kpiLabel}>Followers</span>
                    <span ref={followers} className={s.kpiValue}>
                      +45%
                    </span>
                  </div>
                </div>
                <div className={s.chart}>
                  <div className={s.periods}>
                    {PERIODS.map((pd) => (
                      <span key={pd} className={pd === "1 week" ? s.periodOn : undefined}>
                        {pd}
                      </span>
                    ))}
                  </div>
                  <div className={s.plot}>
                    <svg viewBox="0 0 300 150" preserveAspectRatio="none" aria-hidden="true">
                      <g stroke="#ececec" strokeWidth="1" vectorEffect="non-scaling-stroke">
                        <line x1="0" y1="30" x2="300" y2="30" />
                        <line x1="0" y1="75" x2="300" y2="75" />
                        <line x1="0" y1="120" x2="300" y2="120" />
                      </g>
                      <g stroke="#ff6caa" strokeWidth="1" strokeDasharray="3 3" vectorEffect="non-scaling-stroke" opacity="0.6">
                        <line x1="60" y1="60" x2="60" y2="150" />
                        <line x1="190" y1="102" x2="190" y2="150" />
                      </g>
                      <motion.path
                        d="M0 85 L60 60 L150 135 L300 10"
                        fill="none"
                        stroke="#ff6caa"
                        strokeWidth="2.5"
                        strokeLinejoin="round"
                        vectorEffect="non-scaling-stroke"
                        initial={{ pathLength: 0 }}
                        whileInView={{ pathLength: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.4, ease: [0.65, 0, 0.35, 1], delay: 0.4 }}
                      />
                    </svg>
                    <span className={s.dot} style={{ left: "20%", top: "40%" }} />
                    <span className={s.dot} style={{ left: "63.3%", top: "67.8%" }} />
                    <span ref={badge1} className={s.badge} style={{ left: "13%", top: "26%" }}>
                      -27%
                    </span>
                    <span ref={badge2} className={s.badge} style={{ left: "56%", top: "52%" }}>
                      +47%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
