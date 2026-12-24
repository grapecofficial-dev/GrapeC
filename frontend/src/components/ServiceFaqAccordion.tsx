"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { EDITORIAL_EASE } from "@/components/MotionPrimitives";
import type { ServiceFaq } from "@/lib/data/services";

export function ServiceFaqAccordion({ items }: { items: ServiceFaq[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-white">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={item.question}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-lavender/35 sm:px-6 sm:py-5"
            >
              <span className="text-sm font-semibold text-plum sm:text-base">{item.question}</span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-purple transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                  className="overflow-hidden border-t border-border/60 bg-lavender/20"
                >
                  <p className="prose-justify px-5 py-4 text-sm leading-[1.72] text-body sm:px-6">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
