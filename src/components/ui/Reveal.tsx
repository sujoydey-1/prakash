"use client";

import React, { useEffect, useRef, useState } from "react";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  yOffset?: number;
}

/**
 * Lightweight progressive IntersectionObserver reveal.
 * Renders visibly on SSR and for users with reduced-motion or already-visible viewport elements;
 * applies a restrained one-time entrance transition only to below-the-fold elements on scroll.
 */
export function Reveal({
  children,
  className = "",
  delayMs = 0,
  yOffset = 14,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"visible" | "armed">("visible");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    const rect = el.getBoundingClientRect();
    // Only arm elements genuinely below the current fold so initial content is never blank
    if (rect.top <= window.innerHeight * 0.94) return;

    setState("armed");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setState("visible");
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const isArmed = state === "armed";

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: isArmed ? 0 : 1,
        transform: isArmed
          ? `translate3d(0, ${yOffset}px, 0)`
          : "translate3d(0, 0, 0)",
        transitionProperty: "opacity, transform",
        transitionDuration: "480ms, 500ms",
        transitionDelay: `${delayMs}ms, ${delayMs}ms`,
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
      }}
    >
      {children}
    </div>
  );
}
