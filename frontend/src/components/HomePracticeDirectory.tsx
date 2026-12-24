"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { SERVICES } from "@/lib/data/services";
import { EDITORIAL_EASE } from "@/components/MotionPrimitives";

export function HomePracticeDirectory() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = SERVICES[activeIndex];

  return (
    <div>
      {/* Mobile / Tablet compact horizontal scrollable tabs (no excessive scrolling before preview!) */}
      <div
        className="mb-5 flex gap-2 overflow-x-auto pb-2 lg:hidden"
        role="tablist"
        aria-label="GrapeC services mobile"
      >
        {SERVICES.map((service, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={service.slug}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveIndex(idx)}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                isActive
                  ? "bg-purple text-white shadow-sm"
                  : "border border-border bg-white text-plum hover:border-purple"
              }`}
            >
              {service.number} · {service.shortTitle}
            </button>
          );
        })}
      </div>

      <div className="grid gap-8 lg:grid-cols-12 lg:gap-14">
        {/* Desktop: Editorial numbered vertical directory */}
        <div
          className="hidden border-t border-border lg:col-span-5 lg:block"
          role="tablist"
          aria-label="GrapeC services"
        >
          {SERVICES.map((service, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={service.slug}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                onMouseEnter={() => setActiveIndex(idx)}
                className={`group relative flex w-full items-start gap-4 border-b border-border py-5 text-left transition-colors ${
                  isActive ? "bg-white/75" : "hover:bg-white/40"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activePracticeBar"
                    className="absolute bottom-0 left-0 top-0 w-[3px] bg-green"
                    transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
                  />
                )}
                <span
                  className={`ml-2 mt-1.5 block h-2 w-2 shrink-0 rounded-full transition-colors ${
                    isActive ? "bg-green" : "bg-border group-hover:bg-purple/50"
                  }`}
                />
                <div className="min-w-0 flex-1 pr-3">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-mono text-xs text-muted">{service.number}</span>
                    <span className="font-mono text-[11px] font-medium text-purple">
                      {service.startingPrice}
                    </span>
                  </div>
                  <h3
                    className={`mt-1 text-lg font-bold tracking-tight transition-colors ${
                      isActive ? "text-purple" : "text-plum group-hover:text-purple"
                    }`}
                  >
                    {service.shortTitle}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-body">
                    {service.highlights.slice(0, 3).join(" · ")}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Preview Panel (Desktop & Mobile) */}
        <div className="lg:col-span-7" role="tabpanel">
          <div className="overflow-hidden rounded-xl border border-border bg-white shadow-[0_8px_30px_rgba(38,6,56,0.04)]">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.slug}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-soft">
                  <Image
                    src={active.image}
                    alt={active.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover transition-transform duration-500 hover:scale-[1.02]"
                  />
                </div>

                <div className="p-5 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
                    <span className="font-mono text-[11px] font-medium tracking-wider text-green-dark uppercase sm:text-xs">
                      Practice {active.number} · {active.timelineSummary}
                    </span>
                    <span className="text-sm font-semibold text-plum">
                      From {active.startingPrice}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-bold text-plum sm:mt-5 sm:text-3xl">
                    {active.title}
                  </h3>
                  <p className="prose-justify mt-3 text-sm leading-[1.7] text-body sm:text-base">
                    {active.subtitle}
                  </p>

                  <ul className="mt-5 grid gap-2 sm:mt-6 sm:grid-cols-2 sm:gap-2.5">
                    {active.highlights.map((item) => (
                      <li key={item} className="flex items-center gap-2.5 text-sm text-plum">
                        <Check className="h-4 w-4 shrink-0 text-green-dark" strokeWidth={2.5} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
                    <Link
                      href={`/services/${active.slug}`}
                      className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-purple px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-purple-hover sm:justify-start"
                    >
                      <span>View Packages &amp; Details</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                    <Link
                      href="/services"
                      className="link-underline text-center text-sm font-medium text-plum hover:text-purple sm:text-left"
                    >
                      Compare all 5 practices
                    </Link>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
