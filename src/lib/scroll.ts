import type React from "react";

/**
 * Smoothly scrolls to a same-page section ID without triggering Next.js App Router
 * RSC fetches or browser-extension history/routing conflicts.
 */
export function scrollToSection(
  e: React.MouseEvent<HTMLAnchorElement>,
  sectionId: string
) {
  const cleanId = sectionId.replace(/^\/?#/, "");
  const target = document.getElementById(cleanId);
  if (!target) return;

  e.preventDefault();
  window.history.replaceState(null, "", `#${cleanId}`);

  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  if (prefersReduced) {
    target.scrollIntoView({ behavior: "auto" });
  } else {
    window.dispatchEvent(new CustomEvent("pn:scroll-to", { detail: cleanId }));
  }
}
