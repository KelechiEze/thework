"use client";

import { useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { useCallback, useLayoutEffect, useRef } from "react";
import { MaskLines, FadeUp } from "./Reveal";
import s from "./Showcase.module.css";
import { SCENE_H, SCENE_W, SceneBack, SceneFront, SceneMid } from "./ShowcaseScene";

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const seg = (v: number, a: number, b: number) => clamp01((v - a) / (b - a));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeIn = (t: number) => t * t;

/**
 * Pinned card stack → full-bleed illustration → camera pan.
 * The next section (.cover) slides over the last viewport of this one.
 */
export default function Showcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const pinkRef = useRef<HTMLDivElement>(null);
  const yellowRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const layers = useRef<(HTMLDivElement | null)[]>([]);
  const size = useRef({ W: 0, H: 0, sw: 0, sh: 0, k: 1 });

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 160, damping: 30, mass: 0.5, restDelta: 0.0001 });

  const paint = useCallback((v: number) => {
    const { W, H, sw, sh, k } = size.current;
    if (!W) return;
    const mobile = W < 768;

    /* copy rises away */
    const c = easeIn(seg(v, 0, 0.09));
    if (copyRef.current) {
      copyRef.current.style.transform = `translateY(${(-c * H * 0.28).toFixed(1)}px)`;
      copyRef.current.style.opacity = `${1 - c}`;
    }

    /* card stack geometry */
    const e = easeInOut(seg(v, 0.03, 0.27));
    const side = mobile ? 0.04 : 0.075;
    const top0 = H * (mobile ? 0.5 : 0.56);
    const inset = (t: number, l: number, r: number, rad: number) =>
      `inset(${t.toFixed(1)}px ${r.toFixed(1)}px 0px ${l.toFixed(1)}px round ${rad.toFixed(1)}px)`;

    const top = lerp(top0, 0, e);
    const sidePx = lerp(W * side, 0, e);
    const rad = lerp(mobile ? 22 : 30, 0, e);
    if (cardRef.current) {
      cardRef.current.style.clipPath = inset(top, sidePx, sidePx, rad);
      cardRef.current.style.transform = `rotate(${lerp(-4, 0, e).toFixed(2)}deg)`;
    }
    const back = easeIn(seg(v, 0.02, 0.15));
    if (pinkRef.current) {
      pinkRef.current.style.clipPath = inset(top0 - H * 0.02, W * (side - 0.006), W * side, rad);
      pinkRef.current.style.transform = `translateY(${(back * H * 0.6).toFixed(1)}px) rotate(-6.5deg)`;
      pinkRef.current.style.opacity = `${1 - back}`;
    }
    if (yellowRef.current) {
      yellowRef.current.style.clipPath = inset(top0 - H * 0.04, W * side, W * (side - 0.004), rad);
      yellowRef.current.style.transform = `translateY(${(back * H * 0.6).toFixed(1)}px) rotate(-2deg)`;
      yellowRef.current.style.opacity = `${1 - back}`;
    }

    /* camera: zoom in while expanding, then pan down through the scene */
    const pan = easeInOut(seg(v, 0.22, 1));
    const y0 = top0 - 120 * k;
    const yOpen = -110 * k;
    const yEnd = -(sh - H);
    const base = lerp(y0, yOpen, e);
    const panDelta = lerp(0, yEnd - yOpen, pan);
    const scale = lerp(0.9, 1, e);
    if (sceneRef.current) {
      sceneRef.current.style.transform = `translateX(${((W - sw) / 2).toFixed(1)}px) translateY(${base.toFixed(1)}px) scale(${scale.toFixed(4)})`;
    }
    const factors = [0.78, 1, 1.16];
    layers.current.forEach((el, i) => {
      if (el) el.style.transform = `translateY(${(panDelta * factors[i]).toFixed(1)}px)`;
    });
  }, []);

  const measure = useCallback(() => {
    const st = stageRef.current;
    if (!st) return;
    const W = st.clientWidth;
    const H = st.clientHeight;
    const sw = Math.max(W, H * 1.25);
    const k = sw / SCENE_W;
    const sh = SCENE_H * k;
    size.current = { W, H, sw, sh, k };
    if (sceneRef.current) {
      sceneRef.current.style.width = `${sw}px`;
      sceneRef.current.style.height = `${sh}px`;
    }
  }, []);

  useLayoutEffect(() => {
    const refresh = () => {
      measure();
      paint(p.get());
    };
    refresh();
    const ro = new ResizeObserver(refresh);
    if (stageRef.current) ro.observe(stageRef.current);
    return () => ro.disconnect();
  }, [measure, paint, p]);

  useMotionValueEvent(p, "change", paint);

  return (
    <section ref={sectionRef} className={s.section} aria-label="Make your brand impossible to ignore">
      <div ref={stageRef} className={s.stage}>
        <div ref={copyRef} className={s.copy}>
          <MaskLines className={s.title} lines={["Make Your Brand", "Impossible to Ignore"]} />
          <FadeUp className={s.ctas} delay={0.3} y={16}>
            <a href="#contact" className={s.primary}>
              Book a Strategy Call
            </a>
            <a href="#service" className={s.secondary}>
              See Our Process
            </a>
          </FadeUp>
        </div>

        <div ref={yellowRef} className={`${s.sheet} ${s.yellow}`} />
        <div ref={pinkRef} className={`${s.sheet} ${s.pink}`} />
        <div ref={cardRef} className={`${s.sheet} ${s.card}`}>
          <div ref={sceneRef} className={s.scene}>
            {[SceneBack, SceneMid, SceneFront].map((Layer, i) => (
              <div
                key={i}
                className={s.layer}
                ref={(el) => {
                  layers.current[i] = el;
                }}
              >
                <Layer />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
