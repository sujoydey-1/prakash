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
      className="relative overflow-x-clip bg-[#050505] pt-20 pb-8 sm:pt-22 lg:pt-24 lg:pb-10"
    >
      {/* Subtle tonal obsidian surface contrast (strictly palette-locked) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[440px] bg-gradient-to-b from-[#0F0F10]/65 via-transparent to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        {/* Compact Two-Column Editorial Grid (~58% Left Copy / ~42% Right Portrait) */}
        <div
          data-testid="hero-two-col-grid"
          className="grid grid-cols-1 items-center gap-8 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] md:gap-8 lg:grid-cols-[minmax(0,1.38fr)_minmax(0,1fr)] lg:gap-10 xl:gap-12"
        >
          {/* LEFT COLUMN (~57% desktop): Editorial Copy, Identity & Conversion */}
          <div data-hero-copy className="min-w-0">
            {/* Editorial Label */}
            <div
              data-hero-stagger="0"
              className="inline-flex items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A78BFA] sm:text-[11px] sm:tracking-[0.24em]"
            >
              <span className="h-px w-6 bg-[#8B5CF6]" aria-hidden="true" />
              <span>{HERO_CONTENT.label}</span>
            </div>

            {/* Expressive Serif Display Headline with Italic Second-Line Emphasis */}
            <h1 className="mt-4 font-editorial text-[clamp(2rem,3.4vw,3.25rem)] font-medium leading-[1.08] tracking-[-0.025em] text-[#F5F1E8]">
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

            {/* Concise Supporting Description */}
            <p
              data-hero-stagger="1"
              className="mt-4 max-w-lg text-[15px] leading-[1.58] text-[#BDB7AE] sm:mt-5 sm:text-base lg:text-[16.5px]"
            >
              {HERO_CONTENT.description}
            </p>

            {/* Executive Identity Signature & Designation */}
            <div
              data-hero-stagger="2"
              className="mt-5 border-l border-[#8B5CF6]/70 pl-3.5 sm:mt-6 sm:pl-4"
            >
              <p className="font-editorial text-[1.6rem] font-medium leading-tight tracking-[0.01em] text-[#F5F1E8] sm:text-[1.85rem]">
                {HERO_CONTENT.name}
              </p>
              <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.12em] text-[#BDB7AE] sm:text-xs">
                {HERO_CONTENT.designation}
              </p>
            </div>

            {/* Compact Primary CTA + Secondary Text Anchor */}
            <div
              data-hero-stagger="3"
              className="mt-5 flex flex-wrap items-center gap-x-7 gap-y-3 sm:mt-6"
            >
              <a
                href={HERO_CONTENT.primaryCta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[46px] items-center justify-center gap-2 bg-[#F5F1E8] px-6 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#111111] transition-all duration-200 hover:bg-white hover:shadow-[0_0_24px_-6px_rgba(139,92,246,0.45)]"
              >
                <span>{HERO_CONTENT.primaryCta.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href={HERO_CONTENT.secondaryCta.href}
                onClick={(e) => scrollToSection(e, "about")}
                className="group inline-flex items-center gap-2 border-b border-[#2A2A2E] pb-1 text-[11.5px] font-medium uppercase tracking-[0.16em] text-[#F5F1E8]/90 transition-colors duration-200 hover:border-[#A78BFA] hover:text-[#F5F1E8]"
              >
                <span>{HERO_CONTENT.secondaryCta.label}</span>
                <ArrowDownRight
                  className="h-3.5 w-3.5 text-[#A78BFA] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* RIGHT COLUMN (~42% desktop): Authentic Static Editorial Photograph (3:4) */}
          <div data-hero-portrait className="min-w-0">
            <figure className="mx-auto w-full max-w-[300px] sm:max-w-[330px] md:ml-auto md:mr-0 md:max-w-[285px] lg:max-w-[335px] xl:max-w-[360px]">
              <div className="relative border border-[#2A2A2E] bg-[#0F0F10] p-1.5 shadow-[0_24px_64px_-24px_rgba(0,0,0,0.9)]">
                {/* Subtle violet top-edge hairline accent */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#A78BFA]/45 to-transparent"
                />

                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#151517]">
                  <Image
                    src={HERO_CONTENT.portrait.src}
                    alt={HERO_CONTENT.portrait.alt}
                    fill
                    priority
                    sizes="(min-width: 1280px) 360px, (min-width: 1024px) 335px, (min-width: 768px) 285px, (min-width: 640px) 330px, 85vw"
                    className="object-cover object-center"
                  />
                  {/* Subtle edge vignette anchored to bottom frame */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#050505]/40 via-transparent to-transparent"
                  />
                </div>
              </div>

              <figcaption className="mt-2 flex items-center justify-between gap-4 border-b border-[#2A2A2E]/70 pb-1.5 text-[10.5px] uppercase tracking-[0.16em] text-[#BDB7AE]">
                <span>{HERO_CONTENT.portrait.caption}</span>
                <span className="hidden text-[#A78BFA]/90 sm:inline">Bengaluru</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Horizontal Editorial Credibility Strip — always placed below the complete two-column hero grid */}
        <div
          id="credibility"
          data-hero-stagger="4"
          aria-label="Key career credentials"
          className="mt-7 grid grid-cols-1 gap-5 border-y border-[#2A2A2E] py-5 sm:mt-8 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-[#2A2A2E]"
        >
          {HERO_CONTENT.stats.map((stat, idx) => (
            <div
              key={stat.label}
              className={
                idx === 0
                  ? "sm:pr-6 lg:pr-10"
                  : idx === HERO_CONTENT.stats.length - 1
                    ? "sm:pl-6 lg:pl-10"
                    : "sm:px-6 lg:px-10"
              }
            >
              <p className="font-editorial text-3xl font-medium tracking-tight text-[#F5F1E8] [font-variant-numeric:lining-nums_tabular-nums] sm:text-[2.25rem] sm:leading-none">
                {stat.value}
              </p>
              <p className="mt-2 text-[10.5px] font-medium uppercase tracking-[0.16em] text-[#BDB7AE] sm:text-[11px]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
