"use client";

import React, { useEffect, useRef, useState } from "react";
import { ChevronDown, Layers } from "lucide-react";
import { JOURNEY_CHAPTERS, JOURNEY_HEADER } from "@/data/journey";
import { OrganisationBadge } from "@/components/brand/OrganisationBadge";
import { Reveal } from "@/components/ui/Reveal";

export function JourneySection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    "chapter-01": true,
    "chapter-04": true,
  });

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    let rafId: number | null = null;
    const updateLine = () => {
      rafId = null;
      const track = trackRef.current;
      const line = progressRef.current;
      if (!track || !line) return;

      const rect = track.getBoundingClientRect();
      const viewportAnchor = window.innerHeight * 0.72;
      const raw = (viewportAnchor - rect.top) / Math.max(1, rect.height);
      const clamped = Math.max(0.08, Math.min(1, raw));
      line.style.transform = `scaleY(${clamped.toFixed(4)})`;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateLine);
      }
    };

    updateLine();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="journey"
      className="relative bg-[#0F0F10] py-20 text-[#F5F1E8] lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        {/* Header */}
        <Reveal className="max-w-3xl">
          <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#A78BFA]">
            <span className="h-[1px] w-6 bg-[#8B5CF6]" aria-hidden="true" />
            {JOURNEY_HEADER.label}
          </p>
          <h2 className="mt-4 font-editorial text-4xl font-medium leading-[1.08] text-[#F5F1E8] sm:text-5xl">
            {JOURNEY_HEADER.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#BDB7AE] sm:text-lg">
            {JOURNEY_HEADER.subheading}
          </p>
        </Reveal>

        {/* Timeline Track */}
        <div ref={trackRef} className="journey-track relative mt-14 pl-8 md:pl-0">
          {/* Static Background Spine */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-3 top-2 w-[1px] bg-[#2A2A2E] md:left-1/2 md:-translate-x-1/2"
          />
          {/* Progressive Scroll-Animated Violet Line */}
          <div
            ref={progressRef}
            aria-hidden="true"
            style={{ transformOrigin: "top" }}
            className="absolute bottom-0 left-3 top-2 w-[2px] bg-gradient-to-b from-[#D9D6CF]/80 via-[#8B5CF6] to-[#A78BFA] transition-transform duration-75 md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-12 md:space-y-16">
            {JOURNEY_CHAPTERS.map((chapter, index) => {
              const isLeft = index % 2 === 0;
              const isExpanded = Boolean(expandedIds[chapter.id]);

              return (
                <Reveal
                  key={chapter.id}
                  delayMs={index * 60}
                  className="journey-card relative grid grid-cols-1 md:grid-cols-2 md:gap-14"
                >
                  {/* Node Marker */}
                  <div
                    aria-hidden="true"
                    className="absolute -left-[25px] top-6 z-10 flex h-4 w-4 items-center justify-center rounded-full border border-[#A78BFA] bg-[#050505] md:left-1/2 md:-translate-x-1/2"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#8B5CF6]" />
                  </div>

                  {/* Editorial Alternating Column Placement on Desktop */}
                  <div
                    className={`${
                      isLeft
                        ? "md:col-start-1 md:pr-6"
                        : "md:col-start-2 md:pl-6"
                    }`}
                  >
                    <article className="border border-[#2A2A2E] bg-[#151517] p-7 transition-all duration-300 hover:border-[#8B5CF6]/55 sm:p-8">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A78BFA]">
                          {chapter.chapter}
                        </span>
                        <span className="border border-[#2A2A2E] bg-[#0F0F10] px-3 py-1 text-xs font-medium text-[#D9D6CF]">
                          {chapter.period}
                        </span>
                      </div>

                      <h3 className="mt-4 font-editorial text-2xl font-medium text-[#F5F1E8] sm:text-3xl">
                        {chapter.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[#D9D6CF]">
                        {chapter.subtitle}
                      </p>

                      <p className="mt-4 text-sm leading-relaxed text-[#BDB7AE]">
                        {chapter.summary}
                      </p>

                      {chapter.isConcurrentPhase && (
                        <div className="mt-4 inline-flex items-center gap-2 border border-[#2A2A2E] bg-[#0F0F10] px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-[#D9D6CF]">
                          <Layers className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
                          <span>Concurrent Engagements</span>
                        </div>
                      )}

                      {/* Organisations Tags with Official Logos */}
                      <div className="mt-5 flex flex-wrap gap-2.5">
                        {chapter.organisations.map((org) => (
                          <OrganisationBadge
                            key={org.name}
                            name={org.name}
                            size="sm"
                            theme="dark"
                            title={org.context}
                          />
                        ))}
                      </div>

                      {/* Expandable Milestones */}
                      <div className="mt-6 border-t border-[#2A2A2E] pt-4">
                        <button
                          type="button"
                          onClick={() => toggleExpand(chapter.id)}
                          aria-expanded={isExpanded}
                          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5F1E8] transition-colors hover:text-[#A78BFA]"
                        >
                          <span>
                            {isExpanded ? "Hide Milestones" : "View Milestones"}
                          </span>
                          <ChevronDown
                            className={`h-4 w-4 text-[#A78BFA] transition-transform duration-300 ${
                              isExpanded ? "rotate-180" : ""
                            }`}
                            aria-hidden="true"
                          />
                        </button>

                        {isExpanded && (
                          <ul className="mt-4 space-y-2.5 text-sm text-[#BDB7AE]">
                            {chapter.highlights.map((item) => (
                              <li key={item} className="flex items-start gap-2.5">
                                <span
                                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B5CF6]"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </article>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
