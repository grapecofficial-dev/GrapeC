"use client";

import { useRef, type ReactNode } from "react";
import {
  MotionConfig,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ ease: EDITORIAL_EASE, duration: 0.55 }}>
      {children}
    </MotionConfig>
  );
}

/**
 * Hairline scroll-linked reading progress bar anchored at the very top edge.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed left-0 right-0 top-0 z-[60] h-[2.5px] origin-left bg-gradient-to-r from-purple via-purple to-green"
      style={{ scaleX }}
    />
  );
}

/**
 * Staggered entrance container for above-the-fold hero content.
 */
export function HeroEntrance({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.08,
            delayChildren: 0.05,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function HeroStaggerItem({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 18 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.62, ease: EDITORIAL_EASE },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Subtle scroll-linked depth motion for editorial hero photography.
 */
export function HeroParallaxFrame({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-14, 22]);

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, scale: 0.97, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.72, delay: 0.16, ease: EDITORIAL_EASE }}
      style={{ y }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Subtle hover lift for cards or rows without flashy bounces.
 */
export function LiftFrame({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
    >
      {children}
    </motion.div>
  );
}
