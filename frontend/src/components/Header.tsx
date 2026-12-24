"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { EDITORIAL_EASE } from "@/components/MotionPrimitives";
import { GENERAL_WHATSAPP_URL, NAV_SERVICES } from "@/lib/site";

export function Header() {
  const rawPathname = usePathname();
  const pathname = rawPathname === "/" ? "/" : rawPathname?.replace(/\/$/, "") || "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isServicesActive = pathname?.startsWith("/services");

  const navLinkClass = (active: boolean) =>
    `relative py-1 text-sm font-medium transition-colors ${
      active ? "text-purple" : "text-plum hover:text-purple"
    }`;

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b bg-white/96 transition-all duration-200 ${
        scrolled ? "border-border shadow-[0_2px_18px_rgba(38,6,56,0.06)]" : "border-border/70"
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="group shrink-0 focus-visible:outline-none"
          aria-label="GrapeC Home"
        >
          <BrandLogo idPrefix="navlogo" />
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
          <Link href="/" className={navLinkClass(pathname === "/")}>
            Home
            {pathname === "/" && (
              <motion.span
                layoutId="navActiveLine"
                className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-green"
                transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
              />
            )}
          </Link>

          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              className={`relative inline-flex items-center gap-1 py-1 text-sm font-medium transition-colors ${
                isServicesActive ? "text-purple" : "text-plum hover:text-purple"
              }`}
            >
              Services
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  servicesOpen ? "rotate-180" : ""
                }`}
              />
              {isServicesActive && (
                <motion.span
                  layoutId="navActiveLine"
                  className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-green"
                  transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                />
              )}
            </button>

            <AnimatePresence>
              {servicesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
                  className="absolute left-1/2 top-full w-[360px] -translate-x-1/2 pt-3"
                >
                  <div className="rounded-xl border border-border bg-white p-2 shadow-[0_18px_44px_rgba(38,6,56,0.1)]">
                    <Link
                      href="/services"
                      className="flex items-center justify-between rounded-lg px-3.5 py-2.5 text-xs font-semibold tracking-wide text-purple uppercase hover:bg-lavender"
                    >
                      <span>All 5 Services Overview</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                    <div className="my-1 h-px bg-border/80" />
                    {NAV_SERVICES.map((item) => {
                      const active = pathname === item.href;
                      return (
                        <Link
                          key={item.slug}
                          href={item.href}
                          className={`block rounded-lg px-3.5 py-2.5 transition-colors ${
                            active ? "bg-lavender text-purple" : "hover:bg-neutral-soft"
                          }`}
                        >
                          <div className="text-sm font-semibold text-plum">{item.label}</div>
                          <div className="mt-0.5 text-xs text-muted">{item.short}</div>
                        </Link>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {[
            { href: "/about", label: "About" },
            { href: "/careers", label: "Careers" },
            { href: "/support", label: "Support" },
          ].map((item) => {
            const active = pathname === item.href;
            return (
              <Link key={item.href} href={item.href} className={navLinkClass(active)}>
                {item.label}
                {active && (
                  <motion.span
                    layoutId="navActiveLine"
                    className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-green"
                    transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop action */}
        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={GENERAL_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-md bg-purple px-5 py-2.5 text-sm font-semibold text-white transition-all hover:-translate-y-px hover:bg-purple-hover hover:shadow-[0_6px_18px_rgba(101,0,168,0.22)]"
          >
            Start a Project
          </a>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border text-plum lg:hidden"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Animated mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
            className="overflow-hidden border-t border-border bg-white lg:hidden"
          >
            <nav className="mx-auto max-w-7xl space-y-1 px-5 py-5" aria-label="Mobile navigation">
              <Link
                href="/"
                className="block rounded-md px-3 py-2.5 text-base font-medium text-plum hover:bg-lavender"
              >
                Home
              </Link>
              <div className="py-1">
                <Link
                  href="/services"
                  className="flex items-center justify-between rounded-md px-3 py-2 text-base font-medium text-plum hover:bg-lavender"
                >
                  <span>Services</span>
                  <span className="text-xs font-semibold text-purple uppercase">View all</span>
                </Link>
                <div className="ml-3 mt-1 space-y-1 border-l border-border pl-3">
                  {NAV_SERVICES.map((item) => (
                    <Link
                      key={item.slug}
                      href={item.href}
                      className={`block rounded-md px-3 py-2 text-sm ${
                        pathname === item.href
                          ? "bg-lavender font-semibold text-purple"
                          : "text-body hover:bg-neutral-soft"
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
              <Link
                href="/about"
                className="block rounded-md px-3 py-2.5 text-base font-medium text-plum hover:bg-lavender"
              >
                About
              </Link>
              <Link
                href="/careers"
                className="block rounded-md px-3 py-2.5 text-base font-medium text-plum hover:bg-lavender"
              >
                Careers
              </Link>
              <Link
                href="/support"
                className="block rounded-md px-3 py-2.5 text-base font-medium text-plum hover:bg-lavender"
              >
                Support
              </Link>
              <div className="pt-4">
                <a
                  href={GENERAL_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center rounded-md bg-purple px-5 py-3 text-sm font-semibold text-white hover:bg-purple-hover"
                >
                  Start a Project on WhatsApp
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
