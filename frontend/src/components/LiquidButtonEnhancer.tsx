"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Enhances all `.lq` buttons across the app with the dual-wave liquid fill element
 * and crisp mouse hover / mobile tap feedback without interfering with Next.js Link
 * navigation or GrapeC's booster-dash click handler.
 */
export function LiquidButtonEnhancer() {
  const pathname = usePathname();

  useEffect(() => {
    const injectAll = () => {
      document.querySelectorAll<HTMLElement>(".lq").forEach((btn) => {
        if (!btn.querySelector(".liquid")) {
          const liquid = document.createElement("span");
          liquid.className = "liquid";
          liquid.setAttribute("aria-hidden", "true");
          btn.prepend(liquid);
        }
      });
    };

    injectAll();

    // Keep dynamically revealed elements (e.g., mobile menu, practice preview swaps) enhanced
    const observer = new MutationObserver(() => injectAll());
    observer.observe(document.body, { childList: true, subtree: true });

    const onPointerDown = (e: PointerEvent) => {
      const target = (e.target as HTMLElement | null)?.closest(".lq") as HTMLElement | null;
      if (!target || target.hasAttribute("disabled")) return;
      target.classList.add("filled");
      window.setTimeout(() => target.classList.remove("filled"), 950);
    };

    document.addEventListener("pointerdown", onPointerDown, { passive: true });
    return () => {
      observer.disconnect();
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [pathname]);

  return null;
}
