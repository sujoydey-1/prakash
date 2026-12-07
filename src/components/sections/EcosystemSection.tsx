"use client";

import React from "react";
import { ORGANISATION_LOGOS } from "@/data/logos";
import { Reveal } from "@/components/ui/Reveal";
import {
  CinematicLogoMarquee,
  type MarqueeLogoItem,
  type MarqueeRowConfig,
} from "@/components/ui/CinematicLogoMarquee";

function buildEcosystemItem(
  registryKey: string,
  displayName?: string
): MarqueeLogoItem {
  const asset = ORGANISATION_LOGOS[registryKey];
  return {
    id: registryKey.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    name: displayName || registryKey,
    logoSrc: asset?.logoSrc,
    alt: asset?.alt || `${registryKey} logo`,
    surface: asset?.surface,
    shortMark: displayName || registryKey,
  };
}

const ECOSYSTEM_ROWS: readonly MarqueeRowConfig[] = [
  {
    id: "ecosystem-single",
    direction: "rtl",
    speedPxPerSec: 44,
    tiltVariant: "forward",
    items: [
      buildEcosystemItem("NASSCOM"),
      buildEcosystemItem("MeitY"),
      buildEcosystemItem("Wadhwani Foundation"),
      buildEcosystemItem("C-CAMP"),
      buildEcosystemItem("PW Institute of Innovation"),
      buildEcosystemItem("UnLtd India"),
      buildEcosystemItem("AIC-IIIT Kottayam"),
      buildEcosystemItem("Steinbeis Global Technology Accelerator", "Steinbeis"),
      buildEcosystemItem("TiE Bangalore"),
      buildEcosystemItem("iTNT Hub"),
    ],
  },
];

export function EcosystemSection() {
  return (
    <section
      id="ecosystem"
      aria-labelledby="ecosystem-experience-heading"
      className="relative overflow-x-clip border-b border-[#2A2A2E] bg-[#0B0B0D] py-12 md:py-14"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <Reveal>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#A78BFA]">
                <span className="h-[1px] w-6 bg-[#8B5CF6]" aria-hidden="true" />
                Ecosystem Recognition
              </p>
              <h2
                id="ecosystem-experience-heading"
                className="mt-2 font-editorial text-2xl font-medium tracking-tight text-[#F5F1E8] sm:text-[1.75rem]"
              >
                Experience Across Leading Entrepreneurship Ecosystems
              </h2>
            </div>

            <p className="text-xs text-[#BDB7AE]">
              Verified startup mentoring, incubation &amp; ecosystem programmes
            </p>
          </div>
        </Reveal>
      </div>

      {/* Full-Bleed Viewport-Width Cinematic Logo Marquee */}
      <div className="mt-7 w-full">
        <CinematicLogoMarquee
          rows={ECOSYSTEM_ROWS}
          ariaLabel="Entrepreneurship ecosystem organisations associated with Prakash Nimbalkar"
        />
      </div>
    </section>
  );
}
