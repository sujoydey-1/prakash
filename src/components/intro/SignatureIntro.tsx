"use client";

import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { usePathname } from "next/navigation";
import { Monogram } from "@/components/brand/Monogram";
import {
  INTRO_COPY,
  INTRO_ENABLED,
  INTRO_REPLAY_ON_REFRESH,
  INTRO_STALE_STORAGE_KEYS,
  INTRO_TIMING,
  INTRO_CONFIG,
} from "@/config/intro.config";
import "./signature-intro.css";

type IntroStage = "idle" | "loading" | "expanding" | "revealing" | "done";

/**
 * Module-scoped runtime guard:
 * Resets automatically on every full-page load or browser refresh, while
 * remaining true during in-app Next.js client navigation and React StrictMode
 * re-mounts so the signature intro never replays on internal links.
 */
let hasPlayedInCurrentRuntime = false;

/**
 * Reset helper exposed strictly for automated regression testing.
 */
export function __resetIntroRuntimeForTest(): void {
  hasPlayedInCurrentRuntime = false;
}

/**
 * SignatureIntro — Independent Global Brand Opening Experience
 *
 * Location: src/components/intro/SignatureIntro.tsx
 * Mounted: Persistent root layout (src/app/layout.tsx) above {children}
 * Independence: Zero coupling to HeroSection, portrait assets, or section markup.
 *
 * Choreography (~2.15s total, matching client reference pacing):
 * - Phase 1 (0–150ms): Light ivory canvas (#F5F1E8), "Prakash Nimbalkar." + "PN." corners,
 *   oversized horizontal "STRATEGY · EXECUTION · GROWTH" background typography.
 * - Phase 2 (150–1000ms): Compact centered black capsule (#050505) with subtle violet edge
 *   highlighting, progressing a smooth 00% -> 100% branded counter.
 * - Phase 3 & 4 (1000–1560ms): Crossfades loading text into masked "WELCOME" while continuously
 *   expanding the rounded pill into a full-screen obsidian (#050505) transition surface.
 * - Phase 5 (1560–2150ms): Dissolves expanded overlay cleanly to unveil the static homepage
 *   and trigger one-time entrance reveals on the typography-first hero, then unmounts completely.
 */
export function SignatureIntro() {
  const pathname = usePathname();
  const [stage, setStage] = useState<IntroStage>("idle");
  const [percent, setPercent] = useState(0);

  const timersRef = useRef<number[]>([]);
  const rafRef = useRef<number | null>(null);
  const completedRef = useRef(false);
  const initiatedRef = useRef(false);

  const clearTimers = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const clearPrePaintAttr = useCallback(() => {
    if (typeof document !== "undefined") {
      delete document.documentElement.dataset.pnIntro;
    }
  }, []);

  const persistSessionIfConfigured = useCallback(() => {
    try {
      if (INTRO_REPLAY_ON_REFRESH) {
        // Proactively clear stale session/local storage from older builds
        INTRO_STALE_STORAGE_KEYS.forEach((key) => {
          window.sessionStorage.removeItem(key);
          window.localStorage.removeItem(key);
        });
      } else {
        window.sessionStorage.setItem(INTRO_CONFIG.sessionKey, "1");
      }
    } catch {
      // Ignore storage access errors in restricted privacy contexts
    }
  }, []);

  const finishImmediately = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    hasPlayedInCurrentRuntime = true;
    clearTimers();
    persistSessionIfConfigured();
    clearPrePaintAttr();
    setStage("done");
  }, [clearPrePaintAttr, clearTimers, persistSessionIfConfigured]);

  useLayoutEffect(() => {
    if (!INTRO_ENABLED) {
      clearPrePaintAttr();
      return;
    }

    // Ignore React StrictMode duplicate layout passes for the active instance
    if (initiatedRef.current) {
      return;
    }

    // Play only on landing path ("/") and only once per full-page runtime load
    if (pathname !== "/" || hasPlayedInCurrentRuntime) {
      clearPrePaintAttr();
      return;
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) {
      hasPlayedInCurrentRuntime = true;
      persistSessionIfConfigured();
      clearPrePaintAttr();
      return;
    }

    if (!INTRO_REPLAY_ON_REFRESH) {
      try {
        if (window.sessionStorage.getItem(INTRO_CONFIG.sessionKey) === "1") {
          hasPlayedInCurrentRuntime = true;
          clearPrePaintAttr();
          return;
        }
      } catch {
        // Ignore storage errors
      }
    } else {
      persistSessionIfConfigured();
    }

    initiatedRef.current = true;
    completedRef.current = false;
    document.documentElement.dataset.pnIntro = "active";
    setStage("loading");
  }, [clearPrePaintAttr, pathname, persistSessionIfConfigured]);

  const isRunning =
    stage === "loading" || stage === "expanding" || stage === "revealing";

  useEffect(() => {
    if (!isRunning) return;

    hasPlayedInCurrentRuntime = true;
    const startTime = performance.now();
    let fontsReady = false;
    let sequenceStarted = false;

    const checkFonts =
      typeof document !== "undefined" && "fonts" in document
        ? document.fonts.ready.then(() => {
            fontsReady = true;
          })
        : Promise.resolve().then(() => {
            fontsReady = true;
          });

    checkFonts.catch(() => {
      fontsReady = true;
    });

    const triggerExpansion = () => {
      if (sequenceStarted || completedRef.current) return;
      sequenceStarted = true;
      setPercent(100);

      const tExpand = window.setTimeout(() => {
        if (!completedRef.current) setStage("expanding");
      }, INTRO_TIMING.expandDelayMs);

      const tReveal = window.setTimeout(() => {
        if (completedRef.current) return;
        document.documentElement.dataset.pnIntro = "revealing";
        setStage("revealing");
      }, INTRO_TIMING.revealDelayMs);

      const tDone = window.setTimeout(() => {
        finishImmediately();
      }, INTRO_TIMING.completeDelayMs);

      timersRef.current.push(tExpand, tReveal, tDone);
    };

    const tick = (now: number) => {
      if (completedRef.current || sequenceStarted) return;
      const elapsed = now - startTime;
      const linear = Math.min(1, elapsed / INTRO_TIMING.counterDurationMs);
      const eased = 1 - Math.pow(1 - linear, 2.1);

      const maxCap = fontsReady ? 100 : 95;
      const nextPercent = Math.min(maxCap, Math.round(eased * 100));
      setPercent(nextPercent);

      if (
        (linear >= 1 && fontsReady) ||
        elapsed >= INTRO_TIMING.fontWaitCapMs
      ) {
        triggerExpansion();
        return;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    // Bounded fallback guard guarantees intro can never permanently block content
    const hardSafetyTimer = window.setTimeout(() => {
      finishImmediately();
    }, INTRO_TIMING.hardTimeoutMs);
    timersRef.current.push(hardSafetyTimer);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        finishImmediately();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      clearTimers();
    };
  }, [clearTimers, finishImmediately, isRunning]);

  // Safety cleanup if component ever unmounts mid-flight
  useEffect(() => {
    return () => {
      clearTimers();
      clearPrePaintAttr();
    };
  }, [clearPrePaintAttr, clearTimers]);

  if (stage === "idle" || stage === "done") return null;

  const isExpanding = stage === "expanding" || stage === "revealing";
  const isRevealing = stage === "revealing";
  const formattedPercent = `${String(percent).padStart(2, "0")}%`;

  return (
    <div
      data-testid="signature-intro"
      data-intro-stage={stage}
      role="presentation"
      style={{
        opacity: isRevealing ? 0 : 1,
        transition: "opacity 500ms cubic-bezier(0.22, 1, 0.36, 1)",
        pointerEvents: isRevealing ? "none" : "auto",
      }}
      className="fixed inset-0 z-[100] select-none overflow-hidden bg-[#F5F1E8] text-[#111111]"
    >
      {/* Opening Light Ivory Canvas & Horizontal Background Typography */}
      <div
        className="absolute inset-0 transition-opacity duration-350 ease-out"
        style={{ opacity: isExpanding ? 0 : 1 }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 pt-5 sm:px-10 lg:px-12">
          <span className="font-editorial text-lg font-medium tracking-[0.02em] text-[#111111] sm:text-xl">
            {INTRO_COPY.brandLeft}
          </span>

          <div className="flex items-center gap-2">
            <Monogram size={30} variant="dark" />
            <span className="font-editorial text-sm font-semibold tracking-[0.12em] text-[#111111]">
              {INTRO_COPY.brandRight}
            </span>
          </div>
        </div>

        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden">
          <div className="pn-intro-marquee-track flex w-max items-center whitespace-nowrap">
            {[0, 1, 2].map((dup) => (
              <span
                key={dup}
                className="font-sans text-[clamp(2.2rem,5.4vw,4.75rem)] font-medium uppercase tracking-[0.05em] text-[#111111]"
              >
                {INTRO_COPY.marqueeStatement}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Continuous Expanding Obsidian Capsule (#050505) */}
      <div
        className={`pn-intro-capsule fixed left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center overflow-hidden ${
          isExpanding ? "pn-intro-capsule--expanded" : ""
        }`}
      >
        {/* Subtle violet top rim highlight while in pill state */}
        <div
          className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-[#A78BFA]/75 to-transparent transition-opacity duration-200"
          style={{ opacity: isExpanding ? 0 : 1 }}
        />

        <div className="relative flex h-full w-full items-center justify-center">
          {/* Compact Capsule Loading Counter Readout */}
          <div
            className="absolute flex w-[184px] items-center justify-between px-4 sm:w-[208px] sm:px-5"
            style={{
              opacity: isExpanding ? 0 : 1,
              transform: isExpanding
                ? "translate3d(-16px, 0, 0)"
                : "translate3d(0, 0, 0)",
              transitionProperty: "opacity, transform",
              transitionDuration: "200ms, 300ms",
              transitionTimingFunction: "cubic-bezier(0.65, 0, 0.35, 1)",
            }}
          >
            <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#F5F1E8]">
              {INTRO_COPY.loadingLabel}
            </span>
            <span
              data-testid="intro-percent"
              className="min-w-[3.4ch] text-right font-sans text-[11px] font-medium tabular-nums tracking-[0.08em] text-[#BDB7AE]"
            >
              {formattedPercent}
            </span>
          </div>

          {/* Transitional Masked WELCOME Typography */}
          <div className="overflow-hidden px-4 py-2">
            <span
              data-testid="intro-welcome"
              className="block font-editorial text-[clamp(1.4rem,4.4vw,3.75rem)] font-medium uppercase tracking-[0.24em] text-[#F5F1E8]"
              style={{
                opacity: stage === "expanding" ? 1 : 0,
                transform:
                  stage === "expanding"
                    ? "translate3d(0, 0, 0)"
                    : "translate3d(0, 105%, 0)",
                transitionProperty: "transform, opacity",
                transitionDuration: "380ms, 300ms",
                transitionDelay:
                  stage === "expanding" ? "180ms, 180ms" : "0ms, 0ms",
                transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              {INTRO_COPY.welcomeLabel}
            </span>
          </div>
        </div>
      </div>

      {/* Discreet Accessible Skip Intro Control */}
      <button
        type="button"
        onClick={finishImmediately}
        aria-label="Skip opening introduction"
        className={`fixed bottom-6 right-6 z-20 border px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B5CF6] sm:bottom-8 sm:right-10 ${
          isExpanding
            ? "border-[#2A2A2E] bg-[#050505]/70 text-[#BDB7AE] hover:border-[#8B5CF6] hover:text-[#F5F1E8]"
            : "border-[#111111]/20 bg-[#F5F1E8]/80 text-[#111111]/75 hover:border-[#111111] hover:text-[#111111]"
        }`}
      >
        {INTRO_COPY.skipLabel}
      </button>
    </div>
  );
}
