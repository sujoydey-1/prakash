"use client";

import React from "react";
import Image from "next/image";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { HERO_CONTENT } from "@/data/profile";
import { scrollToSection } from "@/lib/scroll";

export function HeroSection() {
  return (
    <section
      id="home"
      aria-label="Prakash Nimbalkar — Business Coach, Startup Mentor and Strategic Advisor"
      className="relative overflow-x-clip bg-[#050505] pt-18 pb-7 min-[560px]:pt-20 md:pt-22 lg:pt-24 lg:pb-10"
    >
      {/* Subtle tonal obsidian surface contrast (strictly palette-locked) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-gradient-to-b from-[#0F0F10]/65 via-transparent to-transparent"
      />

      <div className="pn-container relative">
        {/* Permanent Two-Column Editorial Grid: Portrait stays on the RIGHT across mobile, tablet, and desktop */}
        <div
          data-testid="hero-two-col-grid"
          className="grid grid-cols-[minmax(0,1.42fr)_minmax(0,1fr)] items-center gap-x-3 gap-y-4 min-[390px]:gap-x-3.5 min-[560px]:grid-cols-[minmax(0,1.38fr)_minmax(0,1fr)] min-[560px]:gap-x-6 min-[560px]:gap-y-0 md:gap-8 lg:gap-12"
        >
          {/* LEFT COLUMN (~58–60%): Editorial Copy, Identity & Conversion (contents on <560px lets CTA row span full width below) */}
          <div data-hero-copy className="contents min-w-0 min-[560px]:block">
            <div data-hero-intro className="col-start-1 row-start-1 min-w-0">
              {/* Editorial Label */}
              <div
                data-hero-stagger="0"
                className="pn-eyebrow inline-flex items-center gap-2 text-[9.5px] tracking-[0.12em] text-[#A78BFA] min-[390px]:text-[10px] sm:gap-2.5 sm:text-[11px] sm:tracking-[0.16em]"
              >
                <span className="hidden h-px w-5 bg-[#8B5CF6] sm:inline-block lg:w-6" aria-hidden="true" />
                <span>{HERO_CONTENT.label}</span>
              </div>

              {/* Expressive Serif Display Headline */}
              <h1 className="pn-hero-title mt-2.5 text-[22px] leading-[1.12] text-[#F5F1E8] min-[360px]:text-[24px] min-[390px]:text-[25.5px] min-[430px]:text-[27px] min-[560px]:mt-3 min-[560px]:text-[30px] md:mt-3.5 md:text-[34px] min-[820px]:text-[36px] lg:text-[clamp(30px,3.6vw,54px)] lg:leading-[1.09]">
                <span className="block overflow-hidden pb-0.5">
                  <span data-hero-line="0" className="block">
                    {HERO_CONTENT.headlineLine1}
                  </span>
                </span>
                <span className="block overflow-hidden pb-0.5">
                  <span
                    data-hero-line="1"
                    className="block font-normal italic text-[#F2EEE6]/95"
                  >
                    {HERO_CONTENT.headlineLine2}
                  </span>
                </span>
              </h1>

              {/* Executive Identity Signature & Designation */}
              <div
                data-hero-stagger="2"
                className="mt-3 border-l border-[#8B5CF6]/70 pl-2.5 min-[560px]:hidden"
              >
                <p className="pn-person-name text-[18.5px] leading-[1.18] text-[#F5F1E8] min-[390px]:text-[20px]">
                  {HERO_CONTENT.name}
                </p>
                <p className="mt-0.5 font-sans text-[10.5px] font-medium uppercase leading-[1.35] tracking-[0.07em] text-[#BDB7AE] min-[390px]:text-[11px]">
                  {HERO_CONTENT.designation}
                </p>
                <p className="mt-0.5 font-sans text-[10px] font-medium uppercase leading-[1.35] tracking-[0.08em] text-[#A78BFA]/90 min-[390px]:text-[10.5px]">
                  {HERO_CONTENT.credential}
                </p>
              </div>
            </div>

            {/* Supporting Description, Desktop/Tablet Identity & CTAs */}
            <div data-hero-follow className="col-span-2 row-start-2 min-w-0 min-[560px]:col-auto min-[560px]:row-auto">
              <p
                data-hero-stagger="1"
                className="pn-body max-w-xl text-[14px] leading-[1.55] text-[#BDB7AE] min-[560px]:mt-4 min-[560px]:text-[15px] md:mt-5 md:text-[clamp(15px,1.1vw,16.5px)] md:leading-[1.62] lg:max-w-[600px]"
              >
                {HERO_CONTENT.description}
              </p>

              {/* Desktop / Tablet Identity Signature */}
              <div
                data-hero-stagger="2"
                className="mt-4 hidden border-l border-[#8B5CF6]/70 pl-3.5 min-[560px]:block sm:mt-5 sm:pl-4"
              >
                <p className="pn-person-name text-[24px] text-[#F5F1E8] md:text-[26px] lg:text-[clamp(24px,2vw,31px)]">
                  {HERO_CONTENT.name}
                </p>
                <p className="pn-designation mt-1 text-[#BDB7AE]">
                  {HERO_CONTENT.designation}
                </p>
                <p className="pn-designation mt-1 text-[#A78BFA]/90">
                  {HERO_CONTENT.credential}
                </p>
              </div>

              {/* Compact Primary CTA + Secondary Text Anchor */}
              <div
                data-hero-stagger="3"
                className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3 min-[560px]:mt-5 sm:gap-x-6"
              >
                <a
                  href={HERO_CONTENT.primaryCta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pn-btn-label inline-flex h-[44px] items-center justify-center gap-2 bg-[#F5F1E8] px-4 text-[11.5px] text-[#111111] transition-all duration-200 hover:bg-white hover:shadow-[0_0_24px_-6px_rgba(139,92,246,0.45)] sm:h-[46px] sm:px-5 sm:text-[12px]"
                >
                  <span>{HERO_CONTENT.primaryCta.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <a
                  href={HERO_CONTENT.secondaryCta.href}
                  onClick={(e) => scrollToSection(e, "about")}
                  className="pn-btn-label group inline-flex min-h-[44px] items-center gap-1.5 border-b border-[#2A2A2E] py-1 text-[11px] text-[#F5F1E8]/90 transition-colors duration-200 hover:border-[#A78BFA] hover:text-[#F5F1E8] sm:gap-2 sm:text-[12px] md:min-h-[38px]"
                >
                  <span>{HERO_CONTENT.secondaryCta.label}</span>
                  <ArrowDownRight
                    className="h-3.5 w-3.5 text-[#A78BFA] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN (~40–42%): Authentic Static Editorial Photograph (3:4) */}
          <div data-hero-portrait className="col-start-2 row-start-1 min-w-0">
            <figure className="ml-auto w-full max-w-[168px] min-[560px]:max-w-[235px] md:max-w-[310px] lg:mx-auto lg:max-w-[355px] xl:max-w-[374px]">
              <div className="relative border border-[#2A2A2E] bg-[#0F0F10] p-1 shadow-[0_24px_64px_-24px_rgba(0,0,0,0.9)] sm:p-1.5">
                {/* Subtle violet top-edge hairline accent */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-[#A78BFA]/45 to-transparent sm:inset-x-6"
                />

                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#151517]">
                  <Image
                    src={HERO_CONTENT.portrait.src}
                    alt={HERO_CONTENT.portrait.alt}
                    fill
                    priority
                    sizes="(min-width: 1280px) 374px, (min-width: 1024px) 355px, (min-width: 768px) 310px, (min-width: 560px) 235px, 168px"
                    className="object-cover object-center"
                  />
                  {/* Subtle edge vignette anchored to bottom frame */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#050505]/35 via-transparent to-transparent sm:h-10"
                  />
                </div>
              </div>
            </figure>
          </div>
        </div>

        {/* Horizontal Editorial Credibility Strip — compact 3-column layout across mobile (360px+), tablet, and desktop */}
        <div
          id="credibility"
          data-hero-stagger="4"
          aria-label="Key career credentials"
          className="mt-5 grid grid-cols-1 gap-3 border-y border-[#2A2A2E] py-3.5 min-[360px]:grid-cols-3 min-[360px]:gap-0 min-[360px]:divide-x min-[360px]:divide-[#2A2A2E] sm:mt-7 sm:py-4"
        >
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
              <p className="pn-stat-value text-[22px] text-[#F5F1E8] min-[410px]:text-[25px] sm:text-[clamp(32px,2.75vw,42px)]">
                {stat.value}
              </p>
              <p className="pn-stat-label mt-1.5 text-[9.5px] leading-[1.3] tracking-[0.06em] text-[#BDB7AE] min-[410px]:text-[10.5px] sm:mt-2 sm:text-[12px] sm:tracking-[0.14em]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
