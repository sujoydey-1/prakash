"use client";

import React from "react";
import Image from "next/image";
import { ArrowDownRight } from "lucide-react";
import { ABOUT_CONTENT } from "@/data/profile";
import { scrollToSection } from "@/lib/scroll";
import { Reveal } from "@/components/ui/Reveal";

export function AboutSection() {
  const headingLines = ABOUT_CONTENT.heading.split("\n");

  return (
    <section
      id="about"
      aria-labelledby="about-advisor-heading"
      className="relative bg-[#F2EEE6] py-20 text-[#111111] lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Authentic Classroom Mentoring Portrait */}
          <div className="lg:col-span-5">
            <Reveal>
              <figure className="overflow-hidden border border-[#111111]/15 bg-[#0F0F10] shadow-[0_24px_60px_-20px_rgba(5,5,5,0.22)]">
                <div className="relative aspect-[1001/1080] w-full overflow-hidden">
                  <Image
                    src={ABOUT_CONTENT.image.src}
                    alt={ABOUT_CONTENT.image.alt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 460px"
                    className="object-cover object-top"
                  />
                </div>
              </figure>
              <p className="mt-3.5 text-xs leading-relaxed text-[#4A4A52]">
                {ABOUT_CONTENT.image.caption}
              </p>
            </Reveal>
          </div>

          {/* Right: Meet Your Strategic Advisor Narrative */}
          <div className="lg:col-span-7">
            <Reveal delayMs={70}>
              <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#5B21B6]">
                <span className="h-[1px] w-6 bg-[#8B5CF6]" aria-hidden="true" />
                {ABOUT_CONTENT.label}
              </p>

              <h2
                id="about-advisor-heading"
                className="mt-4 font-editorial text-4xl font-medium leading-[1.06] text-[#111111] sm:text-5xl lg:text-[3.25rem]"
              >
                {headingLines.map((line, idx) => (
                  <React.Fragment key={line}>
                    {idx > 0 && <br />}
                    <span>{line}</span>
                  </React.Fragment>
                ))}
              </h2>

              <div className="mt-7 space-y-5 text-base leading-[1.78] text-[#27272A] sm:text-[17px]">
                {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {/* Signature & Action */}
              <div className="mt-9 border-t border-[#111111]/12 pt-7">
                <p className="font-editorial text-2xl font-medium tracking-[0.01em] text-[#111111]">
                  {ABOUT_CONTENT.signature}
                </p>

                <div className="mt-5">
                  <a
                    href={ABOUT_CONTENT.cta.href}
                    onClick={(e) => scrollToSection(e, "journey")}
                    className="group inline-flex items-center gap-2.5 border border-[#111111]/25 bg-white/80 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#111111] transition-all duration-200 hover:border-[#5B21B6] hover:bg-white hover:text-[#5B21B6]"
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
