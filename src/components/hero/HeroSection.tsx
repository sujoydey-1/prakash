"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { HERO_CONTENT } from "@/data/profile";
import { scrollToSection } from "@/lib/scroll";

const HERO_SILK_WAVES = [
  { d: "M-80 438 C 250 382, 520 500, 860 392 C 1075 322, 1265 362, 1510 296", width: "0.95", opacity: "0.78" },
  { d: "M-70 456 C 265 402, 535 518, 870 410 C 1085 340, 1275 380, 1510 318", width: "0.85", opacity: "0.85" },
  { d: "M-60 474 C 280 422, 550 536, 882 428 C 1095 358, 1285 398, 1510 340", width: "1.05", opacity: "0.95" },
  { d: "M-50 492 C 295 442, 565 554, 895 446 C 1105 376, 1295 416, 1510 362", width: "0.80", opacity: "0.82" },
  { d: "M-40 510 C 310 462, 580 572, 908 464 C 1115 394, 1305 434, 1510 384", width: "0.72", opacity: "0.72" },
  { d: "M-40 528 C 325 482, 595 590, 920 482 C 1125 412, 1315 452, 1510 406", width: "0.68", opacity: "0.64" },
  { d: "M-30 546 C 340 502, 610 608, 932 500 C 1135 430, 1325 470, 1510 428", width: "0.62", opacity: "0.52" },
  { d: "M-30 564 C 355 522, 625 626, 945 518 C 1145 448, 1335 488, 1510 450", width: "0.58", opacity: "0.42" },
  { d: "M120 398 C 410 362, 640 468, 940 368 C 1125 306, 1295 340, 1510 278", width: "0.65", opacity: "0.48" },
] as const;

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const primaryCtaRef = useRef<HTMLAnchorElement>(null);
  const heroScrollBgRef = useRef<HTMLDivElement>(null);
  const heroPointerBgRef = useRef<HTMLDivElement>(null);
  const isHeroVisibleRef = useRef(true);

  const canUseDesktopPointerFx = () =>
    typeof window !== "undefined" &&
    window.innerWidth >= 1024 &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Passive viewport tracking + scroll parallax strictly on background lighting (zero idle RAF loops off-screen)
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          isHeroVisibleRef.current = entry.isIntersecting;
        }
      },
      { threshold: 0.05 }
    );
    io.observe(section);

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      return () => io.disconnect();
    }

    let scrollRafId: number | null = null;
    const updateScrollGlow = () => {
      scrollRafId = null;
      if (!isHeroVisibleRef.current) return;
      const y = Math.min(window.scrollY, 720);
      const shift = (y * 0.025).toFixed(2);
      if (heroScrollBgRef.current) {
        heroScrollBgRef.current.style.transform = `translate3d(0, ${shift}px, 0)`;
      }
    };

    const onScroll = () => {
      if (!isHeroVisibleRef.current || scrollRafId !== null) return;
      scrollRafId = window.requestAnimationFrame(updateScrollGlow);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (scrollRafId !== null) window.cancelAnimationFrame(scrollRafId);
    };
  }, []);

  // Desktop-only damped background-lighting pointer parallax (portrait & copy stay 100% stationary)
  const pointerStateRef = useRef({
    targetX: 0,
    targetY: 0,
    currentX: 0,
    currentY: 0,
    rafId: null as number | null,
  });

  useEffect(() => {
    const state = pointerStateRef.current;
    return () => {
      if (state.rafId !== null) window.cancelAnimationFrame(state.rafId);
    };
  }, []);

  const stepBgParallax = () => {
    const state = pointerStateRef.current;
    const el = heroPointerBgRef.current;
    if (!el || !isHeroVisibleRef.current) {
      state.rafId = null;
      return;
    }

    state.currentX += (state.targetX - state.currentX) * 0.085;
    state.currentY += (state.targetY - state.currentY) * 0.085;

    const dx = Math.abs(state.targetX - state.currentX);
    const dy = Math.abs(state.targetY - state.currentY);

    if (dx < 0.04 && dy < 0.04) {
      state.currentX = state.targetX;
      state.currentY = state.targetY;
      el.style.transform = `translate3d(${state.currentX.toFixed(2)}px, ${state.currentY.toFixed(2)}px, 0)`;
      state.rafId = null;
      return;
    }

    el.style.transform = `translate3d(${state.currentX.toFixed(2)}px, ${state.currentY.toFixed(2)}px, 0)`;
    state.rafId = window.requestAnimationFrame(stepBgParallax);
  };

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || !canUseDesktopPointerFx() || !isHeroVisibleRef.current) {
      return;
    }
    const section = sectionRef.current;
    if (!section) return;
    const rect = section.getBoundingClientRect();
    const nx = Math.max(-0.5, Math.min(0.5, (e.clientX - rect.left) / rect.width - 0.5));
    const ny = Math.max(-0.5, Math.min(0.5, (e.clientY - rect.top) / rect.height - 0.5));

    const state = pointerStateRef.current;
    state.targetX = Number((nx * 12).toFixed(2)); // +/-6px max
    state.targetY = Number((ny * 10).toFixed(2)); // +/-5px max

    if (state.rafId === null) {
      state.rafId = window.requestAnimationFrame(stepBgParallax);
    }
  };

  const handleHeroPointerLeave = () => {
    const state = pointerStateRef.current;
    state.targetX = 0;
    state.targetY = 0;
    if (heroPointerBgRef.current && state.rafId === null && canUseDesktopPointerFx()) {
      state.rafId = window.requestAnimationFrame(stepBgParallax);
    }
  };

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
      ref={sectionRef}
      id="home"
      aria-label="Prakash Nimbalkar — Business Coach, Startup Mentor and Strategic Advisor"
      onPointerMove={handleHeroPointerMove}
      onPointerLeave={handleHeroPointerLeave}
      className="relative overflow-hidden bg-[#080809] pt-18 pb-6 min-[560px]:pt-20 md:pt-21 lg:pt-22 lg:pb-7"
    >
      {/* Signature background atmosphere: radial spotlight + violet arc + 9 silk-wave curves */}
      <div
        ref={heroScrollBgRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden will-change-transform motion-reduce:transform-none"
      >
        <div
          ref={heroPointerBgRef}
          className="absolute inset-0 will-change-transform motion-reduce:transform-none"
        >
          <div
            data-hero-bg-light
            className="absolute inset-0"
          >
            <div className="absolute -top-24 inset-x-0 h-[440px] bg-gradient-to-b from-[#111014]/90 via-[#080809]/40 to-transparent" />
            <div className="absolute -top-20 right-[-8%] h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(37,22,61,0.62)_0%,rgba(139,92,246,0.14)_38%,transparent_70%)] sm:right-[2%] lg:h-[680px] lg:w-[680px]" />
            <div className="hidden sm:block absolute bottom-[6%] left-[-6%] h-[360px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(37,22,61,0.34)_0%,transparent_68%)]" />
          </div>

          {/* 9 fine flowing silk-wave curves + subtle orbital arc converging toward portrait */}
          <svg
            data-hero-waves
            viewBox="0 0 1440 760"
            fill="none"
            preserveAspectRatio="xMidYMid slice"
            className="hidden sm:block absolute inset-0 h-full w-full"
          >
            <defs>
              <linearGradient id="pnHeroArcStroke" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0" />
                <stop offset="52%" stopColor="#A78BFA" stopOpacity="0.26" />
                <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="pnHeroSilkStroke" x1="0%" y1="50%" x2="100%" y2="50%">
                <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0" />
                <stop offset="34%" stopColor="#8B5CF6" stopOpacity="0.16" />
                <stop offset="76%" stopColor="#A78BFA" stopOpacity="0.34" />
                <stop offset="100%" stopColor="#A78BFA" stopOpacity="0" />
              </linearGradient>
            </defs>

            <circle
              data-hero-wave-path="0"
              pathLength={1}
              cx="1090"
              cy="355"
              r="330"
              stroke="url(#pnHeroArcStroke)"
              strokeWidth="1"
            />
            <circle
              data-hero-wave-path="1"
              pathLength={1}
              cx="1090"
              cy="355"
              r="438"
              stroke="url(#pnHeroArcStroke)"
              strokeWidth="0.85"
              strokeDasharray="6 10"
              opacity="0.7"
            />

            {HERO_SILK_WAVES.map((wave, idx) => (
              <path
                key={wave.d}
                data-hero-wave-path={String(Math.min(idx, 8))}
                pathLength={1}
                d={wave.d}
                stroke="url(#pnHeroSilkStroke)"
                strokeWidth={wave.width}
                opacity={wave.opacity}
              />
            ))}
          </svg>
        </div>
      </div>

      {/* Smooth dark gradient transitioning cleanly into Ecosystem section (#0B0B0D) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-[#0B0B0D]/90"
      />

      <div className="pn-container relative">
        {/* Balanced Two-Column Editorial Grid — 60:40 mobile, 55:45 tablet, 58:42 laptop, 55:45 desktop */}
        <div
          data-testid="hero-two-col-grid"
          className="grid grid-cols-[minmax(0,60fr)_minmax(0,40fr)] items-center gap-x-3 gap-y-4 min-[390px]:gap-x-3.5 min-[560px]:grid-cols-[minmax(0,55fr)_minmax(0,45fr)] min-[560px]:gap-x-5 min-[560px]:gap-y-0 md:grid-cols-[minmax(0,55fr)_minmax(0,45fr)] md:gap-x-7 lg:grid-cols-[minmax(0,58fr)_minmax(0,42fr)] lg:gap-x-8 xl:grid-cols-[minmax(0,55fr)_minmax(0,45fr)] xl:gap-x-9 2xl:gap-x-11"
        >
          {/* LEFT COLUMN: Eyebrow, Identity, 3-Line Masked Headline, Description with Violet Bar, IICA, CTAs */}
          <div data-hero-copy className="contents min-w-0 min-[560px]:block">
            <div data-hero-intro className="col-start-1 row-start-1 min-w-0">
              {/* Editorial Eyebrow (0.10s) */}
              <div
                data-hero-stagger="0"
                className="inline-flex items-center gap-2 font-sans text-[9.5px] font-medium uppercase leading-[1.35] tracking-[0.055em] text-[#A78BFA] min-[390px]:text-[10px] min-[390px]:tracking-[0.065em] min-[430px]:text-[10.5px] sm:gap-2.5 sm:text-[11.5px] sm:tracking-[0.13em] lg:text-[12px] lg:tracking-[0.15em] xl:text-[12.5px]"
              >
                <span
                  className="hidden h-px w-5 shrink-0 bg-[#8B5CF6] sm:inline-block lg:w-6"
                  aria-hidden="true"
                />
                <span>{HERO_CONTENT.label}</span>
              </div>

              {/* Authoritative Name & Designation (0.165s) */}
              <div data-hero-stagger="1">
                <p className="mt-2 font-editorial text-[20px] font-medium leading-[1.12] tracking-[-0.015em] text-[#F5F1E8] min-[390px]:text-[21px] min-[430px]:text-[22px] min-[560px]:mt-2.5 min-[560px]:text-[25px] md:text-[26px] lg:text-[28px] xl:text-[32px]">
                  {HERO_CONTENT.name}
                </p>

                <p className="mt-1 font-sans text-[12px] font-normal leading-[1.42] tracking-[0.01em] text-[#BDB7AE] min-[560px]:text-[13px] md:text-[13px] lg:text-[14px] xl:text-[15px]">
                  {HERO_CONTENT.designation}
                </p>
              </div>

              {/* Dominant 3-Line Masked Serif Headline (0.30s -> 0.54s, 120ms stagger) */}
              <h1 className="mt-2.5 font-editorial text-[17.5px] font-medium leading-[1.08] tracking-[-0.025em] text-[#F5F1E8] min-[360px]:text-[19.5px] min-[390px]:text-[21.5px] min-[430px]:text-[24px] min-[560px]:mt-3 min-[560px]:text-[36px] md:text-[40px] min-[900px]:text-[45px] lg:mt-3.5 lg:text-[clamp(52px,4.5vw,58px)] xl:text-[clamp(62px,4.6vw,70px)] lg:leading-[1.07]">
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

            {/* Supporting Paragraph, IICA Credential & Consultation Actions (1.00s -> 1.17s) */}
            <div
              data-hero-follow
              className="col-span-2 row-start-2 min-w-0 min-[560px]:col-auto min-[560px]:row-auto"
            >
              <div
                data-hero-stagger="2"
                className="mt-1.5 border-l-2 border-[#8B5CF6]/85 pl-3.5 sm:mt-4 sm:pl-4 lg:mt-5"
              >
                <p className="max-w-[580px] font-sans text-[15px] font-normal leading-[1.6] text-[#BDB7AE] md:text-[16px] lg:text-[16px] lg:leading-[1.62] xl:text-[18px]">
                  {HERO_CONTENT.description}
                </p>
              </div>

              {/* Verified Governance Credential — Official IICA Logo + Independent Director */}
              <div
                data-hero-stagger="3"
                className="mt-4 inline-flex items-center gap-3 sm:mt-5"
              >
                <span className="inline-flex h-[30px] shrink-0 items-center justify-center rounded-[4px] bg-white px-1.5 py-0.5 shadow-xs ring-1 ring-[#F5F1E8]/15 sm:h-[36px] lg:h-[38px]">
                  <Image
                    src={HERO_CONTENT.credentialLogo.src}
                    alt={HERO_CONTENT.credentialLogo.alt}
                    width={354}
                    height={252}
                    sizes="64px"
                    priority
                    className="h-full w-auto object-contain"
                  />
                </span>
                <p className="font-sans text-[16px] font-medium leading-[1.3] tracking-[0.01em] text-[#F5F1E8] md:text-[18px] lg:text-[19px]">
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

          {/* RIGHT COLUMN (~43% desktop/tablet, ~41% mobile Row 1): Static Framed Executive Office Portrait */}
          <div
            data-hero-portrait
            className="relative col-start-2 row-start-1 min-w-0"
          >
            {/* Soft radial violet spotlight behind portrait */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 rounded-full bg-[radial-gradient(ellipse_at_50%_46%,rgba(139,92,246,0.22)_0%,rgba(37,22,61,0.48)_42%,transparent_72%)] opacity-90"
            />
            <figure className="relative ml-auto w-full max-w-[136px] min-[390px]:max-w-[146px] min-[430px]:max-w-[160px] min-[560px]:max-w-[248px] md:max-w-[325px] lg:max-w-[395px] xl:max-w-[460px] 2xl:max-w-[495px]">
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
                  sizes="(min-width: 1536px) 495px, (min-width: 1280px) 460px, (min-width: 1024px) 395px, (min-width: 768px) 325px, (min-width: 560px) 248px, 160px"
                  className="object-cover object-top"
                />
                {/* Thin violet top & right edge highlights + soft bottom studio edge vignette */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#A78BFA]/55 to-transparent"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-0 w-px bg-gradient-to-b from-[#A78BFA]/35 via-transparent to-transparent"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080809]/40 via-transparent to-transparent"
                />
              </div>
              {/* Restrained ambient reflection directly beneath portrait frame */}
              <div
                data-hero-portrait-reflection
                aria-hidden="true"
                className="pointer-events-none mx-auto -mt-2 h-5 w-[82%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(167,139,250,0.22)_0%,rgba(139,92,246,0.08)_50%,transparent_75%)] blur-md"
              />
            </figure>
          </div>
        </div>

        {/* Integrated Credibility Strip with animated separator reveal + subtle staggered metrics (1.30s -> 1.98s) */}
        <div
          id="credibility"
          data-hero-stagger="5"
          aria-label="Key career credentials"
          className="relative mt-5 grid grid-cols-1 gap-3 border-t border-[#2A2A2E] border-b border-b-[#2A2A2E] py-3.5 min-[360px]:grid-cols-3 min-[360px]:gap-0 min-[360px]:divide-x min-[360px]:divide-[#2A2A2E] sm:mt-6 sm:py-4 lg:mt-6"
        >
          <span
            data-hero-cred-line
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#8B5CF6]/65 via-[#A78BFA]/30 to-transparent"
          />
          {HERO_CONTENT.stats.map((stat, idx) => (
            <div
              key={stat.label}
              data-hero-stat={String(idx)}
              className={
                idx === 0
                  ? "min-w-0 min-[360px]:pr-2.5 sm:pr-6 lg:pr-10"
                  : idx === HERO_CONTENT.stats.length - 1
                    ? "min-w-0 min-[360px]:pl-2.5 sm:pl-6 lg:pl-10"
                    : "min-w-0 min-[360px]:px-2.5 sm:px-6 lg:px-10"
              }
            >
              <p className="font-editorial text-[26px] font-medium leading-[1.08] tracking-[-0.02em] text-[#F5F1E8] tabular-nums min-[390px]:text-[28px] md:text-[34px] lg:text-[40px] xl:text-[44px]">
                {stat.value}
              </p>
              <p className="mt-1 font-sans text-[11px] font-medium leading-[1.35] tracking-[0.04em] text-[#BDB7AE] min-[410px]:text-[11.5px] sm:mt-1.5 sm:text-[12.5px]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
