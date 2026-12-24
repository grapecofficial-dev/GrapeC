"use client";

import { useEffect, useState } from "react";

interface TypewriterTextProps {
  phrases: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseMs?: number;
  className?: string;
}

/**
 * Smooth, zero-CLS editorial typewriter text animation.
 * Keeps screen readers and SEO crawlers seeing the full phrase cleanly while
 * cycling through services with a subtle leaf-green cursor bar.
 */
export function TypewriterText({
  phrases,
  typingSpeed = 68,
  deletingSpeed = 38,
  pauseMs = 1900,
  className = "",
}: TypewriterTextProps) {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(phrases[0]?.length || 0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (reduced || phrases.length <= 1) return;
    const current = phrases[phraseIdx];
    let delay = isDeleting ? deletingSpeed : typingSpeed;

    if (!isDeleting && charIdx === current.length) {
      delay = pauseMs;
    } else if (isDeleting && charIdx === 0) {
      delay = 260;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && charIdx === current.length) {
        setIsDeleting(true);
      } else if (isDeleting && charIdx === 0) {
        setIsDeleting(false);
        setPhraseIdx((prev) => (prev + 1) % phrases.length);
      } else {
        setCharIdx((prev) => prev + (isDeleting ? -1 : 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charIdx, deletingSpeed, isDeleting, pauseMs, phraseIdx, phrases, reduced, typingSpeed]);

  const currentPhrase = phrases[phraseIdx] || "";
  const shown = reduced ? phrases[0] : currentPhrase.slice(0, charIdx);

  return (
    <span className={`inline-flex items-baseline ${className}`}>
      <span className="sr-only">{phrases.join(", ")}</span>
      <span aria-hidden="true" className="text-purple">
        {shown}
      </span>
      {!reduced && (
        <span
          aria-hidden="true"
          className="gc-caret ml-0.5 inline-block h-[0.88em] w-[3px] shrink-0 translate-y-[0.06em] rounded-full bg-green"
        />
      )}
    </span>
  );
}
