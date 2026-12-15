"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { PerspectiveTiltCard } from "@/components/ui/PerspectiveTiltCard";
import "./cinematic-logo-marquee.css";

export interface MarqueeLogoItem {
  id: string;
  name: string;
  subtitle?: string;
  location?: string;
  logoSrc?: string;
  alt?: string;
  surface?: "light" | "white" | "dark";
  shortMark?: string;
  /** Display name alongside crest-only logos that lack large horizontal wordmarks */
  showInlineLabel?: boolean;
}

export interface MarqueeRowConfig {
  id: string;
  items: readonly MarqueeLogoItem[];
  direction?: "rtl" | "ltr";
  /** Constant linear velocity in CSS pixels per second (default: 44 px/s) */
  speedPxPerSec?: number;
  tiltVariant?: "forward" | "reverse";
}

interface CinematicLogoMarqueeProps {
  rows: readonly MarqueeRowConfig[];
  ariaLabel: string;
  paused?: boolean;
  onTogglePause?: () => void;
}

const CLONE_COPIES = [1, 2, 3, 4] as const;

function MarqueeCard({
  item,
  isClone,
}: {
  item: MarqueeLogoItem;
  isClone: boolean;
}) {
  const surfaceBgClass = !item.logoSrc || item.surface === "dark"
    ? "bg-[#050505]"
    : item.surface === "white"
      ? "bg-white group-hover:bg-[#FAFAFA]"
      : "bg-[#F5F1E8] group-hover:bg-[#FAF8F2]";
  const displayAlt = item.alt || `${item.name} logo`;
  const cardLabel = item.location
    ? `${item.name} — ${item.location}`
    : item.name;

  return (
    <PerspectiveTiltCard
      maxTiltDeg={2.4}
      className="w-[152px] shrink-0 sm:w-[214px] lg:w-[232px]"
    >
      <div
        role={isClone ? undefined : "group"}
        aria-label={isClone ? undefined : cardLabel}
        title={isClone ? undefined : cardLabel}
        tabIndex={isClone ? -1 : 0}
        className="group relative flex h-[74px] items-center justify-center overflow-hidden rounded-[8px] border border-[#2A2A2E] bg-[#0B0B0D] p-2 shadow-[0_14px_30px_-16px_rgba(0,0,0,0.75)] transition-all duration-300 hover:-translate-y-1 hover:border-[#8B5CF6]/70 hover:shadow-[0_18px_36px_-14px_rgba(139,92,246,0.28)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B5CF6] sm:h-[96px] sm:p-2.5 lg:h-[104px]"
      >
        {item.logoSrc ? (
          item.showInlineLabel ? (
            <div className="flex h-full w-full items-center justify-center gap-2.5 px-2.5 sm:gap-3.5 sm:px-3.5">
              {/* Using img intentionally preserves aspect ratios across SVG and raster brand marks */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.logoSrc}
                alt={isClone ? "" : displayAlt}
                loading="eager"
                draggable={false}
                className="h-9 w-9 shrink-0 select-none object-contain transition-transform duration-300 group-hover:scale-[1.03] sm:h-12 sm:w-12 lg:h-[52px] lg:w-[52px]"
              />
              <span className="text-left text-[11px] font-medium leading-snug tracking-[0.015em] text-[#F5F1E8] sm:text-xs lg:text-[13px]">
                {item.name}
              </span>
            </div>
          ) : (
            <div
              className={`flex h-full w-full items-center justify-center rounded-[5px] px-3 py-1.5 transition-colors duration-300 sm:px-4 sm:py-2 ${surfaceBgClass}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.logoSrc}
                alt={isClone ? "" : displayAlt}
                loading="eager"
                draggable={false}
                className="max-h-[40px] w-auto max-w-[116px] select-none object-contain transition-transform duration-300 group-hover:scale-[1.03] sm:max-h-[54px] sm:max-w-[164px] lg:max-h-[58px] lg:max-w-[180px]"
              />
            </div>
          )
        ) : (
          <div className="flex h-full w-full items-center justify-center rounded-[5px] bg-[#0B0B0D] px-4 text-center">
            <span className="font-editorial text-[17px] font-medium leading-tight tracking-[0.02em] text-[#F5F1E8] sm:text-[19px]">
              {item.shortMark || item.name}
            </span>
          </div>
        )}
      </div>
    </PerspectiveTiltCard>
  );
}

function MarqueeRow({
  row,
  paused,
  touchPaused,
  onTouchToggle,
  reducedMotion,
}: {
  row: MarqueeRowConfig;
  paused: boolean;
  touchPaused: boolean;
  onTouchToggle: (e: React.PointerEvent<HTMLDivElement>) => void;
  reducedMotion: boolean;
}) {
  const seqRef = useRef<HTMLDivElement>(null);
  const estimatedShift = Math.max(1200, row.items.length * 280);
  const [shiftPx, setShiftPx] = useState<number>(estimatedShift);

  useLayoutEffect(() => {
    if (reducedMotion) return;
    const el = seqRef.current;
    if (!el) return;

    const measure = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0) {
        setShiftPx(Math.round(rect.width * 100) / 100);
      }
    };

    measure();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [reducedMotion, row.items]);

  if (reducedMotion) {
    return (
      <div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-5 px-6 sm:px-10 lg:gap-6 lg:px-12">
        {row.items.map((item) => (
          <MarqueeCard key={item.id} item={item} isClone={false} />
        ))}
      </div>
    );
  }

  // Confident ~44 px/s linear pace calibrated cleanly to measured sequence width
  const speedPxPerSec = row.speedPxPerSec ?? 44;
  const adaptiveDuration = Math.max(
    14,
    Math.round((shiftPx / speedPxPerSec) * 10) / 10
  );
  const effectivePaused = paused || touchPaused;

  return (
    <div
      className="clm-viewport clm-perspective-wrap w-full overflow-x-clip py-1"
      onPointerDown={onTouchToggle}
    >
      <div
        className="clm-edge-mask clm-stage w-full"
        data-tilt={row.tiltVariant ?? "forward"}
      >
        <div
          data-testid={`marquee-track-${row.id}`}
          data-direction={row.direction ?? "rtl"}
          data-paused={effectivePaused ? "true" : "false"}
          className="clm-track"
          style={
            {
              "--clm-shift": `${shiftPx}px`,
              "--clm-duration": `${adaptiveDuration}s`,
            } as React.CSSProperties
          }
        >
          {/* Primary Accessible Sequence */}
          <div
            ref={seqRef}
            className="clm-sequence flex shrink-0 items-stretch gap-3 pr-3 sm:gap-5 sm:pr-5 lg:gap-6 lg:pr-6"
          >
            {row.items.map((item) => (
              <MarqueeCard key={item.id} item={item} isClone={false} />
            ))}
          </div>

          {/* Seamless Cloned Sequences (fills viewport seamlessly up to 3840px+ displays) */}
          {CLONE_COPIES.map((cloneIdx) => (
            <div
              key={cloneIdx}
              aria-hidden="true"
              className="clm-sequence flex shrink-0 items-stretch gap-3 pr-3 sm:gap-5 sm:pr-5 lg:gap-6 lg:pr-6"
            >
              {row.items.map((item) => (
                <MarqueeCard
                  key={`${item.id}-clone-${cloneIdx}`}
                  item={item}
                  isClone
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function CinematicLogoMarquee({
  rows,
  ariaLabel,
  paused: controlledPaused,
  onTogglePause,
}: CinematicLogoMarqueeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [internalPaused, setInternalPaused] = useState(false);
  const [touchPaused, setTouchPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const isControlled = typeof controlledPaused === "boolean";
  const paused = isControlled ? controlledPaused : internalPaused;

  const handleToggle = () => {
    if (onTogglePause) {
      onTogglePause();
    } else {
      setInternalPaused((prev) => !prev);
    }
  };

  const handleTouchToggle = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") {
      setTouchPaused((prev) => !prev);
    }
  };

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Automatically clear temporary touch inspect-pause when tapping outside or scrolling
  useEffect(() => {
    if (!touchPaused) return;
    const onOutsidePointer = (ev: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(ev.target as Node)) {
        setTouchPaused(false);
      }
    };
    const onScroll = () => setTouchPaused(false);
    window.addEventListener("pointerdown", onOutsidePointer, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("pointerdown", onOutsidePointer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [touchPaused]);

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label={ariaLabel}
      className="relative w-full"
    >
      {/* Visually hidden keyboard-only motion control (appears solely on keyboard focus) */}
      {!reducedMotion && (
        <button
          type="button"
          onClick={handleToggle}
          aria-pressed={paused}
          aria-label={
            paused
              ? `Resume ${ariaLabel} animation`
              : `Pause ${ariaLabel} animation`
          }
          className="sr-only focus:not-sr-only focus:fixed focus:bottom-4 focus:right-4 focus:z-50 focus:inline-flex focus:items-center focus:gap-2 focus:border focus:border-[#8B5CF6] focus:bg-[#0F0F10] focus:px-3.5 focus:py-2 focus:text-xs focus:font-medium focus:uppercase focus:tracking-[0.14em] focus:text-[#F5F1E8]"
        >
          {paused ? `Resume ${ariaLabel}` : `Pause ${ariaLabel}`}
        </button>
      )}

      {rows.map((row) => (
        <MarqueeRow
          key={row.id}
          row={row}
          paused={paused}
          touchPaused={touchPaused}
          onTouchToggle={handleTouchToggle}
          reducedMotion={reducedMotion}
        />
      ))}
    </div>
  );
}
