"use client";

import React from "react";
import Image from "next/image";
import { ArrowDownRight } from "lucide-react";
import { ABOUT_CONTENT } from "@/data/profile";
import { scrollToSection } from "@/lib/scroll";
import { Reveal } from "@/components/ui/Reveal";
import { SocialProfileRow } from "@/components/social/SocialProfileLinks";

export function AboutSection() {
  const headingLines = ABOUT_CONTENT.heading.split("\n");

  return (
    <section
      id="about"
      aria-labelledby="about-advisor-heading"
      className="pn-section relative bg-[#F2EEE6] text-[#111111]"
    >
      <div className="pn-container">
        <div className="grid grid-cols-1 items-center gap-6 min-[600px]:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] min-[600px]:items-start min-[600px]:gap-7 md:gap-9 lg:items-center lg:gap-12">
          {/* Left (~42% desktop & tablet): Authentic Workshop Mentoring Portrait */}
          <div className="min-w-0">
            <Reveal>
              <figure className="mx-auto w-full max-w-[235px] overflow-hidden border border-[#111111]/15 bg-[#0F0F10] shadow-[0_20px_50px_-20px_rgba(5,5,5,0.22)] sm:max-w-[270px] min-[600px]:mx-0 md:max-w-[335px] lg:max-w-[360px]">
                <div className="relative aspect-[4/5] max-h-[375px] w-full overflow-hidden">
                  <Image
                    src={ABOUT_CONTENT.image.src}
                    alt={ABOUT_CONTENT.image.alt}
                    fill
                    loading="lazy"
                    sizes="(min-width: 1024px) 360px, (min-width: 768px) 335px, (min-width: 600px) 240px, 235px"
                    className="object-cover object-[50%_14%]"
                  />
                </div>
              </figure>
              <p className="pn-caption mx-auto mt-3 max-w-[235px] text-[#4A4A52] sm:max-w-[270px] min-[600px]:mx-0 md:max-w-[335px] lg:max-w-[360px]">
                {ABOUT_CONTENT.image.caption}
              </p>
            </Reveal>
          </div>

          {/* Right (~58% desktop): Meet Your Strategic Advisor Narrative */}
          <div className="min-w-0">
            <Reveal delayMs={70}>
              <p className="pn-eyebrow inline-flex items-center gap-2.5 text-[#5B21B6]">
                <span className="h-[1px] w-6 bg-[#8B5CF6]" aria-hidden="true" />
                {ABOUT_CONTENT.label}
              </p>

              <h2
                id="about-advisor-heading"
                className="pn-section-title mt-3 text-[#111111]"
              >
                {headingLines.map((line, idx) => (
                  <React.Fragment key={line}>
                    {idx > 0 && <br />}
                    <span>{line}</span>
                  </React.Fragment>
                ))}
              </h2>

              <div className="pn-body mt-4 space-y-3.5 text-[#27272A]">
                {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <SocialProfileRow label="CONNECT & EXPLORE" />

              {/* Signature & Action */}
              <div className="mt-5 border-t border-[#111111]/12 pt-4">
                <p className="pn-person-name text-[#111111]">
                  {ABOUT_CONTENT.signature}
                </p>

                <div className="mt-3.5">
                  <a
                    href={ABOUT_CONTENT.cta.href}
                    onClick={(e) => scrollToSection(e, "journey")}
                    className="pn-btn-label group inline-flex h-[44px] items-center gap-2.5 border border-[#111111]/25 bg-white/80 px-5 text-[#111111] transition-all duration-200 hover:border-[#5B21B6] hover:bg-white hover:text-[#5B21B6]"
                  >
                    <span>{ABOUT_CONTENT.cta.label}</span>
                    <ArrowDownRight
                      className="h-4 w-4 text-[#5B21B6] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
