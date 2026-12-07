"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { PerspectiveTiltCard } from "@/components/ui/PerspectiveTiltCard";
import "./cinematic-logo-marquee.css";

export interface MarqueeLogoItem {
  id: string;
  name: string;
  subtitle?: string;
  location?: string;
  logoSrc?: string;
  alt?: string;
  surface?: "light" | "dark";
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
  const isLightInset = Boolean(item.logoSrc && item.surface !== "dark");
  const displayAlt = item.alt || `${item.name} logo`;
  const cardLabel = item.location
    ? `${item.name} — ${item.location}`
    : item.name;

  return (
    <PerspectiveTiltCard
      maxTiltDeg={2.4}
      className="w-[210px] shrink-0 sm:w-[236px] lg:w-[256px]"
    >
      <div
        role={isClone ? undefined : "group"}
        aria-label={isClone ? undefined : cardLabel}
        title={isClone ? undefined : cardLabel}
        tabIndex={isClone ? -1 : 0}
        className="group relative flex h-[100px] items-center justify-center overflow-hidden rounded-[8px] border border-[#2A2A2E] bg-[#0B0B0D] p-2.5 shadow-[0_14px_30px_-16px_rgba(0,0,0,0.75)] transition-all duration-300 hover:-translate-y-1 hover:border-[#8B5CF6]/70 hover:shadow-[0_18px_36px_-14px_rgba(139,92,246,0.28)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B5CF6] sm:h-[112px] lg:h-[120px]"
      >
        {item.logoSrc ? (
          item.showInlineLabel ? (
            <div className="flex h-full w-full items-center justify-center gap-3.5 px-3.5">
              {/* Using img intentionally preserves aspect ratios across SVG and raster brand marks */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.logoSrc}
                alt={isClone ? "" : displayAlt}
                loading="eager"
                draggable={false}
                className="h-11 w-11 shrink-0 select-none object-contain transition-transform duration-300 group-hover:scale-[1.03] sm:h-12 sm:w-12 lg:h-[52px] lg:w-[52px]"
              />
              <span className="text-left text-xs font-medium leading-snug tracking-[0.015em] text-[#F5F1E8] lg:text-[13px]">
                {item.name}
              </span>
            </div>
          ) : (
            <div
              className={`flex h-full w-full items-center justify-center rounded-[5px] px-4 py-2 transition-colors duration-300 ${
                isLightInset
                  ? "bg-[#F5F1E8] group-hover:bg-[#FAF8F2]"
                  : "bg-[#050505]"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.logoSrc}
                alt={isClone ? "" : displayAlt}
                loading="eager"
                draggable={false}
                className="max-h-[54px] w-auto max-w-[164px] select-none object-contain transition-transform duration-300 group-hover:scale-[1.03] sm:max-h-[60px] sm:max-w-[188px] lg:max-h-[66px] lg:max-w-[208px]"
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
  inView,
  reducedMotion,
}: {
  row: MarqueeRowConfig;
  paused: boolean;
  inView: boolean;
  reducedMotion: boolean;
}) {
  const seqRef = useRef<HTMLDivElement>(null);
  const estimatedShift = Math.max(1200, row.items.length * 280);
  const [shiftPx, setShiftPx] = useState<number>(estimatedShift);
  const [hovered, setHovered] = useState(false);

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
  const effectivePaused = paused || hovered || !inView;

  return (
    <div
      className="clm-viewport clm-perspective-wrap w-full overflow-x-clip py-2"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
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
            className="clm-sequence flex shrink-0 items-stretch gap-5 pr-5 lg:gap-6 lg:pr-6"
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
              className="clm-sequence flex shrink-0 items-stretch gap-5 pr-5 lg:gap-6 lg:pr-6"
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
  const [inView, setInView] = useState(true);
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

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setInView(entry.isIntersecting);
      },
      { rootMargin: "160px 0px" }
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label={ariaLabel}
      className="group/clm relative w-full"
    >
      {rows.map((row) => (
        <MarqueeRow
          key={row.id}
          row={row}
          paused={paused}
          inView={inView}
          reducedMotion={reducedMotion}
        />
      ))}

      {/* Discreet accessibility motion toggle — hidden cleanly unless focused or interacting directly */}
      {!reducedMotion && (
        <div className="pointer-events-none mx-auto mt-1 flex max-w-7xl justify-end px-6 sm:px-10 lg:px-12">
          <button
            type="button"
            onClick={handleToggle}
            aria-pressed={paused}
            aria-label={
              paused
                ? `Resume ${ariaLabel} marquee animation`
                : `Pause ${ariaLabel} marquee animation`
            }
            className="pointer-events-none inline-flex items-center gap-1.5 rounded-[4px] border border-[#2A2A2E] bg-[#151517]/90 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-[#BDB7AE] opacity-0 backdrop-blur-sm transition-all duration-200 hover:border-[#8B5CF6]/70 hover:text-[#F5F1E8] focus:pointer-events-auto focus:opacity-100 focus-visible:pointer-events-auto focus-visible:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B5CF6] group-hover/clm:pointer-events-auto group-hover/clm:opacity-90"
          >
            {paused ? (
              <>
                <Play className="h-2.5 w-2.5 text-[#A78BFA]" aria-hidden="true" />
                <span>Resume</span>
              </>
            ) : (
              <>
                <Pause className="h-2.5 w-2.5 text-[#A78BFA]" aria-hidden="true" />
                <span>Pause</span>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
