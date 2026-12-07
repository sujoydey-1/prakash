"use client";

import React, { useState } from "react";
import {
  Compass,
  Target,
  Megaphone,
  Users,
  TrendingUp,
  ChevronDown,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";
import { EXPERTISE_AREAS, EXPERTISE_HEADER } from "@/data/expertise";
import { scrollToSection } from "@/lib/scroll";
import { Reveal } from "@/components/ui/Reveal";
import { PerspectiveTiltCard } from "@/components/ui/PerspectiveTiltCard";

const ICON_MAP = {
  Compass,
  Target,
  Megaphone,
  Users,
  TrendingUp,
} as const;

export function ExpertiseSection() {
  const [expandedIds, setExpandedIds] = useState<string[]>([]);

  const toggleCard = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleEnquire = (contactCategory: string) => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("pn:select-interest", { detail: contactCategory })
      );
    }
  };

  return (
    <section
      id="expertise"
      className="relative border-t border-[#2A2A2E] bg-[#0F0F10] py-20 text-[#F5F1E8] lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        {/* Section Header */}
        <Reveal className="max-w-3xl">
          <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#A78BFA]">
            <span className="h-[1px] w-6 bg-[#8B5CF6]" aria-hidden="true" />
            {EXPERTISE_HEADER.label}
          </p>
          <h2 className="mt-4 font-editorial text-4xl font-medium leading-[1.08] text-[#F5F1E8] sm:text-5xl">
            {EXPERTISE_HEADER.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#BDB7AE] sm:text-lg">
            {EXPERTISE_HEADER.subheading}
          </p>
        </Reveal>

        {/* 5 Interactive Numbered Service Cards with Restrained Perspective Depth */}
        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
          {EXPERTISE_AREAS.map((area, idx) => {
            const Icon = ICON_MAP[area.iconName];
            const isExpanded = expandedIds.includes(area.id);
            const panelId = `expertise-services-${area.id}`;
            const gridSpan =
              idx < 3 ? "lg:col-span-2" : "lg:col-span-3";

            return (
              <Reveal key={area.id} delayMs={idx * 55} className={`flex ${gridSpan}`}>
                <PerspectiveTiltCard maxTiltDeg={2.5} className="flex w-full">
                  <article className="group flex w-full flex-col justify-between border border-[#2A2A2E] bg-[#151517] p-7 transition-all duration-200 hover:border-[#8B5CF6]/70 hover:shadow-[0_18px_42px_-16px_rgba(139,92,246,0.35)]">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center border border-[#2A2A2E] bg-[#0F0F10] text-[#D9D6CF] transition-colors duration-300 group-hover:border-[#8B5CF6]/60 group-hover:text-[#A78BFA]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-editorial text-xl text-[#D9D6CF]/75">
                      {area.number}
                    </span>
                  </div>

                  <h3 className="mt-6 font-editorial text-2xl font-medium text-[#F5F1E8] sm:text-[1.75rem]">
                    {area.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#BDB7AE] sm:text-[15px]">
                    {area.summary}
                  </p>
                </div>

                {/* Expandable Service Details */}
                <div className="mt-6">
                  {isExpanded && (
                    <div id={panelId} className="overflow-hidden">
                      <div className="border-t border-[#2A2A2E] pb-5 pt-5">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A78BFA]">
                          Included Services
                        </p>
                        <ul className="mt-3 space-y-2 text-sm text-[#F5F1E8]/90">
                          {area.services.map((service) => (
                            <li
                              key={service}
                              className="flex items-start gap-2.5"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#A78BFA]"
                                aria-hidden="true"
                              />
                              <span>{service}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}

                  {/* Interactive Footer Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#2A2A2E] pt-4">
                    <button
                      type="button"
                      onClick={() => toggleCard(area.id)}
                      aria-expanded={isExpanded}
                      aria-controls={panelId}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5F1E8] transition-colors hover:text-[#A78BFA] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B5CF6]"
                    >
                      <span>{isExpanded ? "Hide Services" : "View Services"}</span>
                      <ChevronDown
                        className={`h-4 w-4 text-[#A78BFA] transition-transform duration-200 ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <a
                      href="#contact"
                      onClick={(e) => {
                        handleEnquire(area.contactCategory);
                        scrollToSection(e, "contact");
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-[#D9D6CF] transition-colors hover:text-[#A78BFA]"
                    >
                      <span>Enquire</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 text-[#A78BFA]"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>
              </article>
                </PerspectiveTiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
