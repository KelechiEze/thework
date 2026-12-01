"use client";

import {
  MotionGlobalConfig,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { useCallback, useEffect, useLayoutEffect, useRef } from "react";
import { CARD_ART, CardFace } from "./CardArt";
import { Icon, type IconName } from "./Icons";
import s from "./StoryMotion.module.css";

/* ───────────────────────── content ───────────────────────── */

const TITLE = "Stories in Motion";

/** Icon train: slot A pops in first; some slots later swap to icon B. */
const SLOT_A: IconName[] = ["plane", "camera", "bunny", "phone", "mailbox", "computer", "radio", "eye", "tv"];
const SLOT_B: (IconName | null)[] = [null, null, null, "crown", "diamond", "tablet", "dome", "bunny", "computer"];
const J = SLOT_A.length;

const N = CARD_ART.length;
/** Messy pile jitter (x in card widths, y in card heights, rotation in deg). */
const PILE = [
  { dx: -0.1, dy: 0.1, r: -13 },
  { dx: 0.05, dy: 0.02, r: -7 },
  { dx: -0.05, dy: -0.1, r: 3 },
  { dx: 0.1, dy: 0.04, r: -2 },
  { dx: -0.08, dy: -0.06, r: 6 },
  { dx: 0.0, dy: 0.08, r: 11 },
  { dx: 0.05, dy: -0.02, r: -4 },
  { dx: 0.0, dy: 0.12, r: 15 },
];
/** Which ring position each card flies to, and its tilt there. */
const RING_SLOT = [5, 0, 3, 6, 1, 4, 7, 2];
const RING_TILT = [-14, 12, -8, 16, -10, 9, -15, 7];

const HEAD: { w: string; muted?: boolean; console?: boolean; line: 0 | 1 }[] = [
  { w: "From", muted: true, line: 0 },
  { w: "idea", line: 0 },
  { w: "", console: true, line: 0 },
  { w: "to", muted: true, line: 0 },
  { w: "identity", line: 0 },
  { w: "built", line: 1 },
  { w: "through", muted: true, line: 1 },
  { w: "real", line: 1 },
  { w: "strategy", line: 1 },
];

/* ───────────────────────── timeline ─────────────────────────
 * All values are fractions of the pinned scroll distance (0 → 1).
 */
const T = {
  plane: [0, 0.075],
  appear0: 0.05,
  appearStep: 0.02,
  swap0: 0.19,
  swapStep: 0.017,
  front: [0.12, 0.45],
  lift: [0.47, 0.56],
  scatter: [0.49, 0.6],
  words: [0.56, 0.66],
  sub: [0.64, 0.68],
  btn: [0.66, 0.7],
  converge: [0.72, 0.8],
  fan: [0.79, 0.91],
} as const;

/* ───────────────────────── math helpers ───────────────────────── */

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const seg = (v: number, a: number, b: number) => clamp01((v - a) / (b - a));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));
const easeIn = (t: number) => t * t * t;
const backOut = (t: number) => {
  const c1 = 1.9;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};
const bez = (p0: number, p1: number, p2: number, p3: number, t: number) => {
  const u = 1 - t;
  return u * u * u * p0 + 3 * u * u * t * p1 + 3 * u * t * t * p2 + t * t * t * p3;
};
const bezD = (p0: number, p1: number, p2: number, p3: number, t: number) => {
  const u = 1 - t;
  return 3 * u * u * (p1 - p0) + 6 * u * t * (p2 - p1) + 3 * t * t * (p3 - p2);
};

type Layout = {
  W: number;
  H: number;
  rowLeft: number;
  rowTop: number;
  TW: number;
  fs: number;
  pitch: number;
  letters: number[];
  cw: number;
  ch: number;
  k: number; // fraction of total scroll used by the section entering the viewport
};

/* ───────────────────────── component ───────────────────────── */

export default function StoryMotion() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const iconA = useRef<(HTMLDivElement | null)[]>([]);
  const iconB = useRef<(HTMLDivElement | null)[]>([]);
  const trailRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const subRef = useRef<HTMLParagraphElement>(null);
  const btnRef = useRef<HTMLAnchorElement>(null);
  const layout = useRef<Layout | null>(null);

  const reduce = useReducedMotion();
  const isStatic = !!reduce;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end end"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 32,
    mass: 0.5,
    restDelta: 0.00005,
  });

  /* ── paint one frame of the timeline ── */
  const paint = useCallback((p: number) => {
    const L = layout.current;
    if (!L) return;
    const { W, H, rowLeft, rowTop, TW, fs, pitch, letters, cw, ch, k } = L;
    const e = seg(p, 0, k); // section sliding into view
    const m = seg(p, k, 1); // pinned timeline

    /* letters: a reveal front sweeps left → right */
    const front = lerp(-pitch * 0.5, TW + pitch * 0.2, seg(m, T.front[0], T.front[1]));
    letters.forEach((cx, i) => {
      const el = letterRefs.current[i];
      if (!el) return;
      const t = clamp01((front - cx) / (fs * 0.45));
      el.style.opacity = t > 0 ? `${Math.min(1, t * 2.2)}` : "0";
      el.style.transform = `translateY(${((1 - easeOut(t)) * 0.45).toFixed(3)}em) scale(${(0.45 + 0.55 * backOut(t)).toFixed(3)}) rotate(${((1 - t) * -10).toFixed(2)}deg)`;
    });

    /* title row lifts away */
    const lift = easeInOut(seg(m, T.lift[0], T.lift[1]));
    const row = rowRef.current;
    if (row) {
      row.style.transform = `translateY(${(-lift * H * 0.24).toFixed(1)}px) scale(${(1 - lift * 0.08).toFixed(3)})`;
      row.style.opacity = `${1 - lift}`;
      row.style.filter = lift > 0 ? `blur(${(lift * 8).toFixed(2)}px)` : "none";
    }

    /* icon train */
    const span = TW + pitch * 0.7;
    const frontRange = T.front[1] - T.front[0];
    const planeQ = seg(m, T.plane[0], T.plane[1]);
    for (let j = 0; j < J; j++) {
      const x = pitch * (j + 0.5);
      const appear = T.appear0 + j * T.appearStep;
      const swap = T.swap0 + j * T.swapStep;
      const consumed = T.front[0] + frontRange * ((x - pitch * 0.35 + pitch * 0.5) / span);
      const hasSwap = SLOT_B[j] !== null && swap < consumed - 0.012;
      const endA = hasSwap ? swap : consumed;

      const bob = Math.sin(m * 95 + j * 1.4) * 0.045;

      const a = iconA.current[j];
      if (a) {
        const out = seg(m, endA, endA + 0.016);
        if (j === 0 && planeQ < 1) {
          // paper plane swoops in along a cubic curve and lands in slot 0
          const q = easeInOut(planeQ);
          const sx = -rowLeft - fs * 1.2;
          const sy = H * 0.66 - rowTop;
          const p1x = sx + W * 0.28;
          const p1y = sy - H * 0.1;
          const p2x = x - W * 0.1;
          const p2y = -H * 0.3;
          const px = bez(sx, p1x, p2x, x, q);
          const py = bez(sy, p1y, p2y, 0, q);
          const ang = (Math.atan2(bezD(sy, p1y, p2y, 0, q), bezD(sx, p1x, p2x, x, q)) * 180) / Math.PI;
          const rot = lerp(ang + 22, 0, seg(planeQ, 0.82, 1));
          a.style.transform = `translate(${px.toFixed(1)}px, ${py.toFixed(1)}px) translate(-50%, -50%) rotate(${rot.toFixed(1)}deg) scale(1.12)`;
          // dashed trail following the plane
          trailRefs.current.forEach((d, n) => {
            if (!d) return;
            const tq = Math.max(0, q - 0.045 * (n + 1));
            const tx = bez(sx, p1x, p2x, x, tq);
            const ty = bez(sy, p1y, p2y, 0, tq);
            const ta = (Math.atan2(bezD(sy, p1y, p2y, 0, tq), bezD(sx, p1x, p2x, x, tq)) * 180) / Math.PI;
            d.style.opacity = `${(1 - n * 0.28) * Math.min(1, planeQ * 6)}`;
            d.style.transform = `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px) translate(-50%, -50%) rotate(${ta.toFixed(1)}deg)`;
          });
        } else {
          const inn = j === 0 ? 1 : seg(m, appear, appear + 0.026);
          const sc = backOut(inn) * (1 - easeIn(out));
          const rot = (1 - inn) * -28 + out * 45;
          a.style.transform = `translate(${x.toFixed(1)}px, 0) translate(-50%, -50%) translateY(${(bob * inn * (1 - out)).toFixed(3)}em) rotate(${rot.toFixed(1)}deg) scale(${Math.max(0, sc).toFixed(3)})`;
          if (j === 0) {
            // speed lines left behind after landing
            const fade = seg(m, T.plane[1], T.plane[1] + 0.005) * (1 - seg(m, 0.1, 0.13));
            trailRefs.current.forEach((d, n) => {
              if (!d) return;
              d.style.opacity = `${fade * (1 - n * 0.25)}`;
              d.style.transform = `translate(${(x - fs * (0.6 + n * 0.08)).toFixed(1)}px, ${((n - 1) * fs * 0.14).toFixed(1)}px) translate(-50%, -50%) scaleX(${(1 - n * 0.2).toFixed(2)})`;
            });
          }
        }
      }

      const b = iconB.current[j];
      if (b) {
        if (!hasSwap) {
          b.style.transform = "scale(0)";
        } else {
          const inn = seg(m, swap + 0.004, swap + 0.03);
          const out = seg(m, consumed, consumed + 0.016);
          const sc = backOut(inn) * (1 - easeIn(out));
          const rot = (1 - inn) * 30 + out * -45;
          b.style.transform = `translate(${x.toFixed(1)}px, 0) translate(-50%, -50%) translateY(${(bob * inn * (1 - out) - (1 - inn) * 0.35).toFixed(3)}em) rotate(${rot.toFixed(1)}deg) scale(${Math.max(0, sc).toFixed(3)})`;
        }
      }
    }

    /* cards: pile → ring (scatter) → stack → fan */
    const cx0 = W / 2;
    const RX = W * (W < 768 ? 0.38 : 0.43);
    const RY = H * 0.46;
    const ringDrift = (m - 0.6) * 36;
    const fanSpread = (W < 768 ? 70 : 52) / (N - 1);
    const fanScale = W < 768 ? 1.05 : 1.14;
    const R = W < 768 ? ch * 2.6 : Math.max(W * 1.05, ch * 3);
    const fanPivotY = H * 0.6 + (ch * fanScale) / 2 + R;

    for (let i = 0; i < N; i++) {
      const el = cardRefs.current[i];
      if (!el) continue;
      const ci = i - (N - 1) / 2;

      // pile
      const pj = PILE[i];
      const rise = easeOut(seg(e, 0.25 + i * 0.04, 0.8 + i * 0.025));
      let x = cx0 + ci * cw * 0.4 + pj.dx * cw;
      let y = H - ch * 0.3 + pj.dy * ch + (1 - rise) * ch * 1.3;
      let rot = pj.r + (1 - rise) * ci * 7;
      let sc = 1;

      // ring
      const st = T.scatter[0] + i * 0.006;
      const sct = easeInOut(seg(m, st, st + (T.scatter[1] - T.scatter[0]) - 0.04));
      if (sct > 0) {
        const th = ((-90 + RING_SLOT[i] * (360 / N) + 22.5 + ringDrift) * Math.PI) / 180;
        const rx = cx0 + RX * Math.cos(th);
        const ry = H * 0.5 + RY * Math.sin(th);
        x = lerp(x, rx, sct);
        y = lerp(y, ry, sct) - Math.sin(sct * Math.PI) * H * 0.06;
        rot = lerp(rot, RING_TILT[i], sct) + Math.sin(sct * Math.PI) * ci * 9;
        sc = lerp(1, W < 768 ? 0.8 : 0.86, sct);
      }

      // stack (gather)
      const cvt = easeInOut(seg(m, T.converge[0] + (N - 1 - i) * 0.004, T.converge[1]));
      if (cvt > 0) {
        x = lerp(x, cx0 + ci * cw * 0.14, cvt);
        y = lerp(y, H * 0.82, cvt);
        rot = lerp(rot, ci * 3, cvt);
        sc = lerp(sc, 1, cvt);
      }

      // fan
      const fnt = easeOutExpo(seg(m, T.fan[0] + i * 0.005, T.fan[1]));
      if (fnt > 0) {
        const a = (ci * fanSpread * Math.PI) / 180;
        x = lerp(x, cx0 + R * Math.sin(a), fnt);
        y = lerp(y, fanPivotY - R * Math.cos(a), fnt);
        rot = lerp(rot, (a * 180) / Math.PI, fnt);
        sc = lerp(sc, fanScale, fnt);
      }

      el.style.opacity = "1";
      el.style.transform = `translate(${(x - cw / 2).toFixed(1)}px, ${(y - ch / 2).toFixed(1)}px) rotate(${rot.toFixed(2)}deg) scale(${sc.toFixed(3)})`;
    }

    /* second headline, word by word */
    wordRefs.current.forEach((el, n) => {
      if (!el) return;
      const st = T.words[0] + n * 0.009;
      const t = seg(m, st, st + 0.035);
      if (HEAD[n].console) {
        el.style.opacity = `${Math.min(1, t * 3)}`;
        el.style.transform = `scale(${backOut(t).toFixed(3)}) rotate(${((1 - t) * -35).toFixed(1)}deg)`;
      } else {
        const et = easeOut(t);
        el.style.opacity = `${et}`;
        el.style.transform = `translateY(${((1 - et) * 0.55).toFixed(3)}em)`;
        el.style.filter = t < 1 ? `blur(${((1 - et) * 10).toFixed(2)}px)` : "none";
      }
    });
    const fadeUp = (el: HTMLElement | null, [a, b]: readonly [number, number]) => {
      if (!el) return;
      const t = easeOut(seg(m, a, b));
      el.style.opacity = `${t}`;
      el.style.transform = `translateY(${((1 - t) * 18).toFixed(1)}px)`;
      el.style.pointerEvents = t > 0.5 ? "auto" : "none";
    };
    fadeUp(subRef.current, T.sub);
    fadeUp(btnRef.current, T.btn);
  }, []);

  /* ── measure stage, row & letter positions ── */
  const measure = useCallback(() => {
    const stage = stageRef.current;
    const row = rowRef.current;
    const section = sectionRef.current;
    if (!stage || !row || !section) return;
    const W = stage.clientWidth;
    const H = stage.clientHeight;
    const TW = row.offsetWidth;
    const fs = parseFloat(getComputedStyle(row).fontSize);
    const letters = letterRefs.current.map((el) => (el ? el.offsetLeft + el.offsetWidth / 2 : 0));
    let cw = Math.min(320, Math.max(118, W * 0.155));
    let ch = cw * 1.32;
    if (ch > H * 0.36) {
      ch = H * 0.36;
      cw = ch / 1.32;
    }
    stage.style.setProperty("--cw", `${cw}px`);
    stage.style.setProperty("--ch", `${ch}px`);
    layout.current = {
      W,
      H,
      rowLeft: W / 2 - TW / 2,
      rowTop: row.offsetTop,
      TW,
      fs,
      pitch: TW / J,
      letters,
      cw,
      ch,
      k: Math.min(0.5, H / section.offsetHeight),
    };
  }, []);

  const still = useCallback(() => {
    if (isStatic) return true;
    return MotionGlobalConfig.skipAnimations === true;
  }, [isStatic]);

  useLayoutEffect(() => {
    const refresh = () => {
      measure();
      paint(still() ? 1 : smooth.get());
    };
    refresh();
    const ro = new ResizeObserver(refresh);
    if (stageRef.current) ro.observe(stageRef.current);
    if (rowRef.current) ro.observe(rowRef.current);
    document.fonts?.ready.then(refresh).catch(() => {});
    return () => ro.disconnect();
  }, [measure, paint, smooth, still]);

  useEffect(() => {
    // jump straight to the right frame if the page loads mid-section
    if (!still()) smooth.jump(scrollYProgress.get());
  }, [smooth, scrollYProgress, still]);

  useMotionValueEvent(smooth, "change", (v) => {
    if (!still()) paint(v);
  });

  return (
    <section
      ref={sectionRef}
      className={s.section}
      style={isStatic ? { height: "100svh" } : undefined}
      aria-label="Stories in Motion"
      id="works"
    >
      <div ref={stageRef} className={s.stage}>
        {/* cards (behind everything) */}
        {CARD_ART.map((c, i) => (
          <div
            key={c.key}
            ref={(el) => {
              cardRefs.current[i] = el;
            }}
            className={s.card}
            style={{ zIndex: 1 + i }}
            role="img"
            aria-label={c.label}
          >
            <CardFace index={i} />
          </div>
        ))}

        {/* title + icon train */}
        <div ref={rowRef} className={s.row}>
          <h2 className="sr-only">{TITLE}</h2>
          <span aria-hidden="true">
            {TITLE.split("").map((ch, i) =>
              ch === " " ? (
                <span
                  key={i}
                  ref={(el) => {
                    letterRefs.current[i] = el;
                  }}
                  className={s.space}
                />
              ) : (
                <span
                  key={i}
                  ref={(el) => {
                    letterRefs.current[i] = el;
                  }}
                  className={s.letter}
                >
                  {ch}
                </span>
              ),
            )}
          </span>
          <div className={s.icons} aria-hidden="true">
            {[0, 1, 2].map((n) => (
              <span
                key={n}
                ref={(el) => {
                  trailRefs.current[n] = el;
                }}
                className={s.trail}
              />
            ))}
            {SLOT_A.map((name, j) => (
              <div
                key={`a${j}`}
                ref={(el) => {
                  iconA.current[j] = el;
                }}
                className={s.icon}
              >
                <Icon name={name} />
              </div>
            ))}
            {SLOT_B.map((name, j) =>
              name ? (
                <div
                  key={`b${j}`}
                  ref={(el) => {
                    iconB.current[j] = el;
                  }}
                  className={s.icon}
                >
                  <Icon name={name} />
                </div>
              ) : null,
            )}
          </div>
        </div>

        {/* second headline */}
        <div className={s.copy}>
          <h2 className={s.headline}>
            {[0, 1].map((line) => (
              <span key={line} className={s.hline}>
                {HEAD.map((h, n) =>
                  h.line !== line ? null : h.console ? (
                    <span
                      key={n}
                      ref={(el) => {
                        wordRefs.current[n] = el;
                      }}
                      className={s.console}
                    >
                      <Icon name="console" />
                    </span>
                  ) : (
                    <span
                      key={n}
                      ref={(el) => {
                        wordRefs.current[n] = el;
                      }}
                      className={`${s.word} ${h.muted ? s.muted : ""}`}
                    >
                      {h.w}
                    </span>
                  ),
                )}
              </span>
            ))}
          </h2>
          <p ref={subRef} className={s.sub}>
            Turning bold ideas into brands people remember.
          </p>
          <a ref={btnRef} href="#works" className={s.btn}>
            View Our Brand Work
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
