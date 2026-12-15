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
      className="pn-section-compact relative overflow-x-clip border-t border-[#2A2A2E] bg-[#050505] text-[#F5F1E8]"
    >
      {/* Balanced Editorial Header Container (Static) */}
      <div className="pn-container">
        <Reveal>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-[min(100%,48rem)]">
              <p className="pn-eyebrow inline-flex items-center gap-2.5 text-[#A78BFA]">
                <span className="h-[1px] w-6 bg-[#8B5CF6]" aria-hidden="true" />
                {UNIVERSITY_AFFILIATIONS_HEADER.label}
              </p>
              <h2
                id="university-affiliations-heading"
                className="pn-section-title mt-2 text-[#F5F1E8]"
              >
                {UNIVERSITY_AFFILIATIONS_HEADER.heading}
              </h2>
              <p className="pn-body mt-2.5 text-[#BDB7AE]">
                {UNIVERSITY_AFFILIATIONS_HEADER.description}
              </p>
            </div>

            <p className="pn-eyebrow shrink-0 font-medium text-[#BDB7AE]/90 lg:pb-1">
              {UNIVERSITY_AFFILIATIONS_HEADER.credibilityLine}
            </p>
          </div>
        </Reveal>
      </div>

      {/* Full-Bleed Viewport-Width Cinematic University Marquee */}
      <div className="mt-6 w-full">
        <CinematicLogoMarquee
          rows={UNIVERSITY_ROWS}
          ariaLabel={UNIVERSITY_AFFILIATIONS_HEADER.sectionName}
        />
      </div>
    </section>
  );
}
