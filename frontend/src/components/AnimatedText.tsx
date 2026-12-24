"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { EDITORIAL_EASE } from "@/components/MotionPrimitives";

/**
 * Editorial masked headline reveal — subtle clip-slide up using GPU transform only.
 */
export function MaskedHeading({
  children,
  className = "",
  as = "h2",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  as?: "h1" | "h2" | "h3";
  delay?: number;
}) {
  const Tag = motion[as];
  return (
    <span className="block overflow-hidden">
      <Tag
        className={className}
        initial={{ y: "28%", opacity: 0 }}
        whileInView={{ y: "0%", opacity: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.62, delay, ease: EDITORIAL_EASE }}
      >
        {children}
      </Tag>
    </span>
  );
}

/**
 * Smooth viewport-triggered counter for concise trust metrics (e.g., 4, 23+, 27+).
 */
export function CountUp({
  target,
  suffix = "",
  durationMs = 950,
  className = "",
}: {
  target: number;
  suffix?: string;
  durationMs?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [value, setValue] = useState(target);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setValue(target);
      return;
    }

    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [durationMs, inView, target]);

  return (
    <span ref={ref} className={className}>
      {value}
      {suffix}
    </span>
  );
}
