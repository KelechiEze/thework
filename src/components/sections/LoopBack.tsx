"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Hero from "@/components/hero/Hero";

/**
 * Endless page: after the footer, a copy of the hero scrolls into view
 * (replaying its intro). The moment that copy reaches the top of the
 * viewport we jump to the real hero at the same offset, so it feels like
 * the page simply wraps around.
 */
export default function LoopBack() {
  const ref = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(0);
  const reduce = useReducedMotion();

  // remount the copy each time it approaches so its intro animation replays
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let visible = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !visible) setRun((r) => r + 1);
        visible = entry.isIntersecting;
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduce) return;
    let raf = 0;
    const check = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const top = el.getBoundingClientRect().top;
      if (top <= 0) {
        window.scrollTo({ top: -top, behavior: "instant" });
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduce]);

  if (reduce) return null;

  return (
    <div ref={ref} aria-hidden="true">
      <Hero key={run} clone />
    </div>
  );
}
