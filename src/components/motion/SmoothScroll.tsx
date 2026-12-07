"use client";

import { useEffect } from "react";

/**
 * Handles explicit section anchor scrolling ("pn:scroll-to") with navbar offset
 * on native browser scrolling.
 */
export function SmoothScroll() {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const onScrollTo = (ev: Event) => {
      const targetId = (ev as CustomEvent<string>).detail;
      if (!targetId) return;
      const el = document.getElementById(targetId);
      if (!el) return;

      const offset = targetId === "home" ? 0 : 76;
      const top = Math.max(
        0,
        window.scrollY + el.getBoundingClientRect().top - offset
      );
      window.scrollTo({
        top,
        behavior: prefersReduced ? "auto" : "smooth",
      });
    };

    window.addEventListener("pn:scroll-to", onScrollTo);

    return () => {
      window.removeEventListener("pn:scroll-to", onScrollTo);
    };
  }, []);

  return null;
}
