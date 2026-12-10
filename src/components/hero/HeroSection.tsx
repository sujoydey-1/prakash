"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { HERO_CONTENT } from "@/data/profile";
import { scrollToSection } from "@/lib/scroll";

function parseStatTarget(value: string): {
  target: number;
  suffix: string;
} {
  const numeric = Number(value.replace(/[^0-9]/g, "")) || 0;
  const suffix = value.replace(/[0-9,.\s]/g, "");
  return { target: numeric, suffix };
}

function AnimatedHeroStat({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const animatedOnceRef = useRef(false);
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || animatedOnceRef.current) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) {
      animatedOnceRef.current = true;
      return;
    }

    const { target, suffix } = parseStatTarget(value);
    if (target <= 0) return;

    let rafId: number | null = null;
    let inViewport = false;
    let isCancelled = false;

    const runCountUp = () => {
      if (animatedOnceRef.current || isCancelled) return;
      animatedOnceRef.current = true;

      const durationMs = 1100;
      const startTime = performance.now();

      const step = (now: number) => {
        if (isCancelled) return;
        const progress = Math.min(1, (now - startTime) / durationMs);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(eased * target);
        setDisplayValue(`${current.toLocaleString("en-US")}${suffix}`);

        if (progress < 1) {
          rafId = window.requestAnimationFrame(step);
        } else {
          setDisplayValue(value);
        }
      };

      setDisplayValue(`0${suffix}`);
      rafId = window.requestAnimationFrame(step);
    };

    const canStartNow = () =>
      document.documentElement.dataset.pnIntro !== "active";

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            inViewport = true;
            if (canStartNow()) {
              runCountUp();
              io.disconnect();
            }
            break;
          }
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);

    const mo = new MutationObserver(() => {
      if (inViewport && canStartNow()) {
        runCountUp();
        io.disconnect();
        mo.disconnect();
      }
    });
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-pn-intro"],
    });

    return () => {
      isCancelled = true;
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      io.disconnect();
      mo.disconnect();
    };
  }, [value]);

  return (
    <div ref={containerRef}>
      <p
        aria-label={`${value} ${label}`}
        className="font-editorial text-[24px] font-medium leading-[1.08] tracking-[-0.02em] text-[#F5F1E8] tabular-nums min-[410px]:text-[27px] sm:text-[clamp(36px,2.8vw,44px)]"
      >
        <span className="relative inline-block">
          <span className="invisible select-none" aria-hidden="true">
            {value}
          </span>
          <span className="sr-only">{value}</span>
          <span className="absolute inset-0" aria-hidden="true">
            {displayValue}
          </span>
        </span>
      </p>
      <p className="mt-1 font-sans text-[11px] font-medium leading-[1.35] tracking-[0.04em] text-[#BDB7AE] min-[410px]:text-[11.5px] sm:mt-1.5 sm:text-[12.5px]">
        {label}
      </p>
    </div>
  );
}

export function HeroSection() {
  const primaryCtaRef = useRef<HTMLAnchorElement>(null);
  const heroBgGlowRef = useRef<HTMLDivElement>(null);

  // Subtle background-light scroll parallax (portrait position & dimensions remain fixed)
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let rafId: number | null = null;
    const updateScrollGlow = () => {
      rafId = null;
      const y = Math.min(window.scrollY, 720);
      const shift = (y * 0.028).toFixed(2);
      if (heroBgGlowRef.current) {
        heroBgGlowRef.current.style.transform = `translate3d(0, ${shift}px, 0)`;
      }
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateScrollGlow);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const canUseDesktopPointerFx = () =>
    typeof window !== "undefined" &&
    window.innerWidth >= 1024 &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const handleMagneticMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== "mouse" || !canUseDesktopPointerFx()) return;
    const el = primaryCtaRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    const tx = Math.max(-3.5, Math.min(3.5, relX * 7));
    const ty = Math.max(-3.5, Math.min(3.5, relY * 7));
    el.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
  };

  const handleMagneticLeave = () => {
    const el = primaryCtaRef.current;
    if (!el) return;
    el.style.transform = "translate3d(0, 0, 0)";
  };

  return (
    <section
      id="home"
      aria-label="Prakash Nimbalkar — Business Coach, Startup Mentor and Strategic Advisor"
      className="relative overflow-hidden bg-[#080809] pt-18 pb-7 min-[560px]:pt-20 md:pt-22 lg:pt-24 lg:pb-8"
    >
      {/* Ambient architectural lighting plane + restrained deep-violet studio glow */}
      <div
        ref={heroBgGlowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden will-change-transform motion-reduce:transform-none"
      >
        <div className="absolute -top-24 inset-x-0 h-[440px] bg-gradient-to-b from-[#111014]/90 via-[#080809]/40 to-transparent" />
        <div className="absolute -top-20 right-[-8%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(37,22,61,0.58)_0%,rgba(139,92,246,0.12)_38%,transparent_70%)] sm:right-[2%] lg:h-[660px] lg:w-[660px]" />
        <div className="hidden sm:block absolute bottom-[8%] left-[-6%] h-[360px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(37,22,61,0.32)_0%,transparent_68%)]" />

        {/* Subtle architectural violet arc behind right-side portrait */}
        <svg
          viewBox="0 0 1440 760"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          className="pn-hero-wave-layer hidden sm:block absolute inset-0 h-full w-full opacity-90"
        >
          <defs>
            <linearGradient id="pnHeroArcStroke" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0" />
              <stop offset="52%" stopColor="#A78BFA" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="pnHeroWaveStroke" x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0" />
              <stop offset="38%" stopColor="#8B5CF6" stopOpacity="0.18" />
              <stop offset="78%" stopColor="#A78BFA" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#A78BFA" stopOpacity="0" />
            </linearGradient>
          </defs>
          <circle
            cx="1090"
            cy="355"
            r="330"
            stroke="url(#pnHeroArcStroke)"
            strokeWidth="1"
          />
          <circle
            cx="1090"
            cy="355"
            r="435"
            stroke="url(#pnHeroArcStroke)"
            strokeWidth="0.85"
            strokeDasharray="6 10"
          />
          <path
            d="M-60 470 C 260 410, 520 535, 860 420 C 1070 348, 1260 390, 1500 320"
            stroke="url(#pnHeroWaveStroke)"
            strokeWidth="1"
          />
          <path
            d="M-40 508 C 300 455, 560 562, 880 452 C 1100 378, 1270 426, 1500 365"
            stroke="url(#pnHeroWaveStroke)"
            strokeWidth="0.75"
            opacity="0.75"
          />
        </svg>
      </div>

      {/* Smooth dark gradient transitioning cleanly into Ecosystem section (#0B0B0D) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-[#0B0B0D]/90"
      />

      <div className="pn-container relative">
        {/* Balanced Two-Column Editorial Grid — Portrait stays on the RIGHT across mobile, tablet, laptop, and desktop */}
        <div
          data-testid="hero-two-col-grid"
          className="grid grid-cols-[minmax(0,1.44fr)_minmax(0,1fr)] items-center gap-x-3 gap-y-4 min-[390px]:gap-x-3.5 min-[560px]:grid-cols-[minmax(0,1.24fr)_minmax(0,1fr)] min-[560px]:gap-x-6 min-[560px]:gap-y-0 md:grid-cols-[minmax(0,1.28fr)_minmax(0,0.96fr)] md:gap-x-8 lg:gap-x-10 xl:gap-x-12"
        >
          {/* LEFT COLUMN (~57% desktop/tablet): Eyebrow, Identity, 3-Line Masked Headline, Description with Violet Bar, IICA, CTAs */}
          <div data-hero-copy className="contents min-w-0 min-[560px]:block">
            <div data-hero-intro className="col-start-1 row-start-1 min-w-0">
              {/* Editorial Eyebrow */}
              <div
                data-hero-stagger="0"
                className="inline-flex items-center gap-2 font-sans text-[9.5px] font-medium uppercase leading-[1.35] tracking-[0.07em] text-[#A78BFA] min-[390px]:text-[10px] min-[390px]:tracking-[0.09em] sm:gap-2.5 sm:text-[11px] sm:tracking-[0.13em] lg:text-[12px] lg:tracking-[0.15em] xl:text-[12.5px]"
              >
                <span
                  className="hidden h-px w-5 shrink-0 bg-[#8B5CF6] sm:inline-block lg:w-6"
                  aria-hidden="true"
                />
                <span>{HERO_CONTENT.label}</span>
              </div>

              {/* Authoritative Name & Designation */}
              <div data-hero-stagger="1">
                <p className="mt-2 font-editorial text-[19px] font-medium leading-[1.12] tracking-[-0.015em] text-[#F5F1E8] min-[390px]:text-[21px] min-[430px]:text-[22px] min-[560px]:mt-2.5 min-[560px]:text-[25px] md:text-[26px] lg:text-[29px] xl:text-[clamp(30px,2.15vw,34px)]">
                  {HERO_CONTENT.name}
                </p>

                <p className="mt-1 font-sans text-[11.5px] font-normal leading-[1.42] tracking-[0.01em] text-[#BDBBC2] min-[390px]:text-[12px] min-[430px]:text-[12.5px] min-[560px]:text-[13px] md:text-[13.5px] lg:text-[14.5px] xl:text-[15.5px]">
                  {HERO_CONTENT.designation}
                </p>
              </div>

              {/* Dominant 3-Line Masked Serif Headline (Single Page H1) */}
              <h1 className="mt-2.5 font-editorial text-[19px] font-medium leading-[1.07] tracking-[-0.025em] text-[#F5F1E8] min-[360px]:text-[21.5px] min-[390px]:text-[23px] min-[430px]:text-[26px] min-[560px]:mt-3 min-[560px]:text-[36px] md:text-[40px] min-[900px]:text-[44px] lg:mt-3.5 lg:text-[clamp(46px,3.8vw,56px)] xl:text-[clamp(58px,4.1vw,68px)] lg:leading-[1.07]">
                <span className="block overflow-hidden pb-[0.05em]">
                  <span data-hero-line="0" className="block">
                    {HERO_CONTENT.headlineLine1}
                  </span>
                </span>
                <span className="block overflow-hidden pb-[0.05em]">
                  <span data-hero-line="1" className="block">
                    {HERO_CONTENT.headlineLine2}
                  </span>
                </span>
                <span className="block overflow-hidden pb-[0.08em]">
                  <span
                    data-hero-line="2"
                    className="block bg-gradient-to-r from-[#F5F1E8] via-[#E4DBFA] to-[#A78BFA] bg-clip-text font-normal italic text-transparent"
                  >
                    {HERO_CONTENT.headlineLine3}
                  </span>
                </span>
              </h1>
            </div>

            {/* Supporting Paragraph with Thin Violet Accent Line, IICA Credential & Consultation Actions */}
            <div
              data-hero-follow
              className="col-span-2 row-start-2 min-w-0 min-[560px]:col-auto min-[560px]:row-auto"
            >
              <div
                data-hero-stagger="2"
                className="mt-1.5 border-l-2 border-[#8B5CF6]/85 pl-3.5 sm:mt-4 sm:pl-4 lg:mt-5"
              >
                <p className="max-w-[560px] font-sans text-[14px] font-normal leading-[1.6] text-[#BDBBC2] min-[390px]:text-[14.5px] min-[560px]:text-[15px] md:text-[15.5px] lg:text-[16.5px] lg:leading-[1.62] xl:text-[17.5px]">
                  {HERO_CONTENT.description}
                </p>
              </div>

              {/* Verified Governance Credential */}
              <div
                data-hero-stagger="3"
                className="mt-3.5 inline-flex items-center gap-2 sm:mt-4"
              >
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B5CF6]"
                />
                <p className="font-sans text-[12px] font-medium leading-[1.4] tracking-[0.04em] text-[#D8D4CC] sm:text-[13px] lg:text-[14px]">
                  {HERO_CONTENT.credential}
                </p>
              </div>

              {/* Balanced Compact CTAs */}
              <div
                data-hero-stagger="4"
                className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3 sm:mt-5 lg:mt-6"
              >
                <a
                  ref={primaryCtaRef}
                  href={HERO_CONTENT.primaryCta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onPointerMove={handleMagneticMove}
                  onPointerLeave={handleMagneticLeave}
                  className="group inline-flex h-[44px] items-center justify-center gap-2 rounded-[6px] bg-[#F5F1E8] px-5 font-sans text-[13px] font-medium tracking-[0.015em] text-[#111111] transition-[background-color,transform] duration-200 ease-out hover:bg-white motion-reduce:transform-none lg:h-[48px] lg:px-6 lg:text-[14px]"
                >
                  <span>{HERO_CONTENT.primaryCta.label}</span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-[3px] group-hover:-translate-y-[3px] motion-reduce:transform-none"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={HERO_CONTENT.secondaryCta.href}
                  onClick={(e) => scrollToSection(e, "expertise")}
                  className="group relative inline-flex min-h-[44px] items-center gap-1.5 py-2 font-sans text-[13px] font-medium tracking-[0.015em] text-[#F5F1E8]/90 transition-colors duration-200 hover:text-white lg:min-h-[48px] lg:text-[14px]"
                >
                  <span>{HERO_CONTENT.secondaryCta.label}</span>
                  <ArrowDownRight
                    className="h-4 w-4 text-[#A78BFA] transition-transform duration-200 ease-out group-hover:translate-x-[3.5px] group-hover:translate-y-[3.5px] motion-reduce:transform-none"
                    aria-hidden="true"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-2 h-px bg-[#2A2A2E]"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-2 h-px origin-left scale-x-0 bg-[#A78BFA] transition-transform duration-300 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
                  />
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN (~43% desktop/tablet, ~41% mobile Row 1): Framed Executive Office Portrait */}
          <div
            data-hero-portrait
            className="relative col-start-2 row-start-1 min-w-0"
          >
            {/* Soft ambient violet glow underneath & behind portrait frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-5 rounded-full bg-[radial-gradient(ellipse_at_50%_46%,rgba(139,92,246,0.20)_0%,rgba(37,22,61,0.45)_42%,transparent_72%)] opacity-90"
            />
            <figure className="relative ml-auto w-full max-w-[138px] min-[390px]:max-w-[148px] min-[430px]:max-w-[160px] min-[560px]:max-w-[245px] md:max-w-[320px] lg:max-w-[390px] xl:max-w-[440px] 2xl:max-w-[475px]">
              <div
                data-hero-portrait-clip
                className="relative aspect-[4/5] w-full overflow-hidden rounded-[12px] border border-[#A78BFA]/25 bg-[#111014] shadow-[0_24px_70px_-18px_rgba(37,22,61,0.75),0_0_40px_-14px_rgba(139,92,246,0.22)] ring-1 ring-inset ring-[#F5F1E8]/10"
              >
                <Image
                  data-hero-portrait-img
                  src={HERO_CONTENT.portrait.src}
                  alt={HERO_CONTENT.portrait.alt}
                  fill
                  priority
                  sizes="(min-width: 1536px) 475px, (min-width: 1280px) 440px, (min-width: 1024px) 390px, (min-width: 768px) 320px, (min-width: 560px) 245px, 160px"
                  className="object-cover object-top"
                />
                {/* Restrained violet top rim & subtle bottom studio edge vignette */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#A78BFA]/45 to-transparent"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080809]/40 via-transparent to-transparent"
                />
              </div>
            </figure>
          </div>
        </div>

        {/* Integrated Credibility Strip directly beneath Hero Content with subtle violet top highlight */}
        <div
          id="credibility"
          data-hero-stagger="5"
          aria-label="Key career credentials"
          className="relative mt-5 grid grid-cols-1 gap-3 border-t border-[#2A2A2E] border-b border-b-[#2A2A2E] py-3.5 min-[360px]:grid-cols-3 min-[360px]:gap-0 min-[360px]:divide-x min-[360px]:divide-[#2A2A2E] sm:mt-6 sm:py-4 lg:mt-6"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#8B5CF6]/55 via-[#A78BFA]/25 to-transparent"
          />
          {HERO_CONTENT.stats.map((stat, idx) => (
            <div
              key={stat.label}
              className={
                idx === 0
                  ? "min-w-0 min-[360px]:pr-2.5 sm:pr-6 lg:pr-10"
                  : idx === HERO_CONTENT.stats.length - 1
                    ? "min-w-0 min-[360px]:pl-2.5 sm:pl-6 lg:pl-10"
                    : "min-w-0 min-[360px]:px-2.5 sm:px-6 lg:px-10"
              }
            >
              <AnimatedHeroStat value={stat.value} label={stat.label} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
