"use client";

import React from "react";
import { ORGANISATION_LOGOS } from "@/data/logos";
import {
  UNIVERSITY_AFFILIATIONS,
  UNIVERSITY_AFFILIATIONS_HEADER,
} from "@/data/university-affiliations";
import { Reveal } from "@/components/ui/Reveal";
import {
  CinematicLogoMarquee,
  type MarqueeRowConfig,
} from "@/components/ui/CinematicLogoMarquee";

const UNIVERSITY_ROWS: readonly MarqueeRowConfig[] = [
  {
    id: "university-single",
    direction: "rtl",
    speedPxPerSec: 44,
    tiltVariant: "forward",
    items: UNIVERSITY_AFFILIATIONS.map((institution) => {
      const asset = ORGANISATION_LOGOS[institution.name];
      const needsInlineName = institution.name === "Alliance University";
      return {
        id: institution.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        name: institution.name,
        location: institution.location || undefined,
        logoSrc: asset?.logoSrc,
        alt: asset?.alt || `${institution.name} official logo`,
        surface: asset?.surface,
        showInlineLabel: needsInlineName,
      };
    }),
  },
];

export function UniversityAffiliationsSection() {
  return (
    <section
      id="university-affiliations"
      aria-label={UNIVERSITY_AFFILIATIONS_HEADER.sectionName}
      className="relative overflow-x-clip border-t border-[#2A2A2E] bg-[#050505] py-12 text-[#F5F1E8] md:py-16"
    >
      {/* Balanced Editorial Header Container (Static) */}
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <Reveal>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#A78BFA]">
                <span className="h-[1px] w-6 bg-[#8B5CF6]" aria-hidden="true" />
                {UNIVERSITY_AFFILIATIONS_HEADER.label}
              </p>
              <h2
                id="university-affiliations-heading"
                className="mt-2.5 font-editorial text-3xl font-medium leading-[1.1] tracking-tight text-[#F5F1E8] sm:text-4xl"
              >
                {UNIVERSITY_AFFILIATIONS_HEADER.heading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#BDB7AE] sm:text-base">
                {UNIVERSITY_AFFILIATIONS_HEADER.description}
              </p>
            </div>

            <p className="shrink-0 text-xs font-medium uppercase tracking-[0.18em] text-[#BDB7AE]/90 lg:pb-1">
              {UNIVERSITY_AFFILIATIONS_HEADER.credibilityLine}
            </p>
          </div>
        </Reveal>
      </div>

      {/* Full-Bleed Viewport-Width Cinematic University Marquee */}
      <div className="mt-8 w-full">
        <CinematicLogoMarquee
          rows={UNIVERSITY_ROWS}
          ariaLabel={UNIVERSITY_AFFILIATIONS_HEADER.sectionName}
        />
      </div>
    </section>
  );
}
