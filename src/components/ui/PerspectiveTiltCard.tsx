"use client";

import React, { useCallback, useEffect, useRef } from "react";

interface PerspectiveTiltCardProps {
  children: React.ReactNode;
  className?: string;
  maxTiltDeg?: number;
}

/**
 * Restrained CSS perspective-based hover depth container (~2.5-3.5 deg max).
 * Automatically disabled on touch/coarse-pointer devices and when prefers-reduced-motion is active.
 */
export function PerspectiveTiltCard({
  children,
  className = "",
  maxTiltDeg = 3,
}: PerspectiveTiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const interactiveRef = useRef(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    interactiveRef.current = finePointer && !reduced;
  }, []);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!interactiveRef.current || e.pointerType !== "mouse") return;
      const el = cardRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;

      const rx = (-py * maxTiltDeg * 2).toFixed(2);
      const ry = (px * maxTiltDeg * 2).toFixed(2);
      el.style.transform = `perspective(960px) rotateX(${rx}deg) rotateY(${ry}deg) translate3d(0, -3px, 0)`;
    },
    [maxTiltDeg]
  );

  const handlePointerLeave = useCallback(() => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform =
      "perspective(960px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)";
  }, []);

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
        transformStyle: "preserve-3d",
      }}
      className={className}
    >
      {children}
    </div>
  );
}
