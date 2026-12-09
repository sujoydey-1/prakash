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
      className="relative overflow-x-clip bg-[#050505] pt-18 pb-7 min-[560px]:pt-20 md:pt-22 lg:pt-24 lg:pb-9"
    >
      {/* Subtle top surface contrast (palette-locked obsidian) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[360px] bg-gradient-to-b from-[#0F0F10]/60 via-transparent to-transparent"
      />

      <div className="pn-container relative">
        {/* Balanced 55:45 Executive Editorial Grid — Portrait stays on the RIGHT across mobile, tablet, and desktop */}
        <div
          data-testid="hero-two-col-grid"
          className="grid grid-cols-[minmax(0,1.34fr)_minmax(0,1fr)] items-center gap-x-3.5 gap-y-4 min-[390px]:gap-x-4 min-[560px]:grid-cols-[minmax(0,1.22fr)_minmax(0,1fr)] min-[560px]:gap-x-6 min-[560px]:gap-y-0 md:gap-x-8 lg:gap-x-12"
        >
          {/* LEFT COLUMN (~55% desktop/tablet, ~57% mobile Row 1): Editorial Identity, H1, Value Prop & Actions */}
          <div data-hero-copy className="contents min-w-0 min-[560px]:block">
            <div data-hero-intro className="col-start-1 row-start-1 min-w-0">
              {/* Editorial Eyebrow */}
              <div
                data-hero-stagger="0"
                className="inline-flex items-center gap-2 font-sans text-[10px] font-medium uppercase leading-[1.35] tracking-[0.12em] text-[#A78BFA] sm:gap-2.5 sm:text-[11.5px] lg:text-[12px] lg:tracking-[0.15em]"
              >
                <span
                  className="hidden h-px w-5 shrink-0 bg-[#8B5CF6] sm:inline-block lg:w-6"
                  aria-hidden="true"
                />
                <span>{HERO_CONTENT.label}</span>
              </div>

              {/* Prominent Executive Name & Designation */}
              <p
                data-hero-stagger="1"
                className="mt-2 font-editorial text-[22px] font-medium leading-[1.12] tracking-[-0.015em] text-[#F5F1E8] min-[390px]:text-[24px] min-[560px]:mt-2.5 min-[560px]:text-[28px] md:text-[31px] lg:text-[clamp(32px,2.4vw,38px)]"
              >
                {HERO_CONTENT.name}
              </p>

              <p
                data-hero-stagger="1"
                className="mt-1 font-sans text-[11.5px] font-normal leading-[1.42] tracking-[0.01em] text-[#BDB7AE] min-[390px]:text-[12px] min-[560px]:text-[13px] md:text-[13.5px] lg:text-[14.5px]"
              >
                {HERO_CONTENT.designation}
              </p>

              {/* Dominant Serif Headline (Single Page H1) */}
              <h1 className="mt-2.5 font-editorial text-[25px] font-medium leading-[1.06] tracking-[-0.025em] text-[#F5F1E8] min-[360px]:text-[27px] min-[390px]:text-[29px] min-[430px]:text-[31px] min-[560px]:mt-3.5 min-[560px]:text-[36px] md:text-[42px] min-[900px]:text-[46px] lg:text-[clamp(48px,4vw,62px)] lg:leading-[1.04]">
                <span className="block pb-0.5">
                  <span data-hero-line="0" className="block">
                    {HERO_CONTENT.headlineLine1}
                  </span>
                </span>
                <span className="block pb-0.5">
                  <span
                    data-hero-line="1"
                    className="block font-normal italic text-[#F2EEE6]/95"
                  >
                    {HERO_CONTENT.headlineLine2}
                  </span>
                </span>
              </h1>
            </div>

            {/* Supporting Paragraph, IICA Credential & Consultation Actions */}
            <div
              data-hero-follow
              className="col-span-2 row-start-2 min-w-0 min-[560px]:col-auto min-[560px]:row-auto"
            >
              <p
                data-hero-stagger="2"
                className="mt-1 max-w-[620px] font-sans text-[15px] font-normal leading-[1.6] text-[#D1CCC3] min-[560px]:mt-4 min-[560px]:text-[15.5px] md:text-[16px] lg:mt-5 lg:text-[17px] lg:leading-[1.62]"
              >
                {HERO_CONTENT.description}
              </p>

              {/* Verified Governance Credential */}
              <div
                data-hero-stagger="3"
                className="mt-3.5 border-l-2 border-[#8B5CF6]/80 pl-3 sm:mt-4 sm:pl-3.5"
              >
                <p className="font-sans text-[11px] font-medium uppercase leading-[1.4] tracking-[0.11em] text-[#D9D6CF] sm:text-[12px] sm:tracking-[0.13em]">
                  {HERO_CONTENT.credential}
                </p>
              </div>

              {/* Balanced Compact CTAs */}
              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 sm:mt-6">
                <a
                  href={HERO_CONTENT.primaryCta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-[46px] items-center justify-center gap-2 rounded-[5px] bg-[#F5F1E8] px-5 font-sans text-[13px] font-medium tracking-[0.02em] text-[#111111] transition-colors duration-200 hover:bg-white lg:h-[48px] lg:px-6 lg:text-[13.5px]"
                >
                  <span>{HERO_CONTENT.primaryCta.label}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={HERO_CONTENT.secondaryCta.href}
                  onClick={(e) => scrollToSection(e, "expertise")}
                  className="group inline-flex min-h-[46px] items-center gap-1.5 border-b border-[#2A2A2E] py-1 font-sans text-[13px] font-medium tracking-[0.02em] text-[#F5F1E8]/90 transition-colors duration-200 hover:border-[#A78BFA] hover:text-white lg:min-h-[48px] lg:text-[13.5px]"
                >
                  <span>{HERO_CONTENT.secondaryCta.label}</span>
                  <ArrowDownRight
                    className="h-4 w-4 text-[#A78BFA] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5 motion-reduce:transform-none"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN (~45% desktop/tablet, ~43% mobile Row 1): Unboxed Editorial 4:5 Portrait */}
          <div data-hero-portrait className="col-start-2 row-start-1 min-w-0">
            <figure className="ml-auto w-full max-w-[164px] min-[560px]:max-w-[250px] md:max-w-[330px] lg:max-w-[405px] xl:max-w-[455px] 2xl:max-w-[495px]">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[8px] bg-[#151517] ring-1 ring-[#F5F1E8]/10">
                <Image
                  src={HERO_CONTENT.portrait.src}
                  alt={HERO_CONTENT.portrait.alt}
                  fill
                  priority
                  sizes="(min-width: 1536px) 495px, (min-width: 1280px) 455px, (min-width: 1024px) 405px, (min-width: 768px) 330px, (min-width: 560px) 250px, 164px"
                  className="object-cover object-top"
                />
              </div>
            </figure>
          </div>
        </div>

        {/* Integrated Credibility Strip directly beneath Hero Content */}
        <div
          id="credibility"
          data-hero-stagger="4"
          aria-label="Key career credentials"
          className="mt-5 grid grid-cols-1 gap-3 border-y border-[#2A2A2E] py-3.5 min-[360px]:grid-cols-3 min-[360px]:gap-0 min-[360px]:divide-x min-[360px]:divide-[#2A2A2E] sm:mt-6 sm:py-4 lg:mt-7"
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
              <p className="font-editorial text-[24px] font-medium leading-[1.08] tracking-[-0.02em] text-[#F5F1E8] min-[410px]:text-[27px] sm:text-[clamp(34px,2.8vw,42px)]">
                {stat.value}
              </p>
              <p className="mt-1 font-sans text-[10.5px] font-medium leading-[1.35] tracking-[0.04em] text-[#BDB7AE] min-[410px]:text-[11px] sm:mt-1.5 sm:text-[12.5px]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
