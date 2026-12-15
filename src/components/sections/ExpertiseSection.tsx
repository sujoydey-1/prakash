"use client";

import React, { useEffect, useState } from "react";
import {
  Compass,
  Target,
  Users,
  TrendingUp,
  ChevronDown,
  ArrowUpRight,
  CheckCircle2,
  X,
} from "lucide-react";
import {
  EXPERTISE_AREAS,
  EXPERTISE_HEADER,
  type ExpertiseArea,
} from "@/data/expertise";
import { scrollToSection } from "@/lib/scroll";
import { Reveal } from "@/components/ui/Reveal";
import { PerspectiveTiltCard } from "@/components/ui/PerspectiveTiltCard";

const ICON_MAP = {
  Compass,
  Target,
  Users,
  TrendingUp,
} as const;

const ROW_ONE_AREAS = EXPERTISE_AREAS.slice(0, 2);
const ROW_TWO_AREAS = EXPERTISE_AREAS.slice(2, 4);

interface ServiceDetailsPanelProps {
  area: ExpertiseArea | null;
  panelId?: string;
  onClose: () => void;
  onEnquire: (contactCategory: string) => void;
}

function ServiceDetailsContent({
  area,
  onClose,
  onEnquire,
}: {
  area: ExpertiseArea;
  onClose: () => void;
  onEnquire: (contactCategory: string) => void;
}) {
  return (
    <div className="border border-[#8B5CF6]/45 bg-[#151517] p-5 shadow-[0_18px_40px_-22px_rgba(0,0,0,0.8)] lg:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#2A2A2E] pb-3.5">
        <div className="flex min-w-0 items-center gap-3">
          <span className="font-editorial text-base text-[#A78BFA]">
            {area.number}
          </span>
          <span className="h-3.5 w-px bg-[#2A2A2E]" aria-hidden="true" />
          <h4 className="font-editorial text-[20px] font-medium leading-tight text-[#F5F1E8] lg:text-[22px]">
            {area.title}
          </h4>
          <span className="hidden text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#A78BFA]/90 sm:inline">
            · Included Services
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-3 sm:gap-4">
          <a
            href="#contact"
            onClick={(e) => {
              onEnquire(area.contactCategory);
              scrollToSection(e, "contact");
            }}
            className="pn-btn-label inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap text-[#F5F1E8] transition-colors duration-200 hover:text-[#A78BFA] md:min-h-[34px]"
          >
            <span>
              Enquire
              <span className="hidden sm:inline"> About {area.title}</span>
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${area.title} services`}
            className="inline-flex h-11 w-11 items-center justify-center border border-[#2A2A2E] bg-[#0F0F10] text-[#BDB7AE] transition-colors duration-200 hover:border-[#8B5CF6] hover:text-[#F5F1E8] md:h-8 md:w-8"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <p className="mt-3 text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#A78BFA] sm:hidden">
        Included Services
      </p>

      <ul className="mt-4 grid grid-cols-1 gap-x-8 gap-y-2.5 md:grid-cols-2">
        {area.services.map((service) => (
          <li
            key={service}
            className="flex items-start gap-2.5 text-[15px] leading-[1.55] text-[#F5F1E8]/92"
          >
            <CheckCircle2
              className="mt-1 h-4 w-4 shrink-0 text-[#A78BFA]"
              aria-hidden="true"
            />
            <span>{service}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function RowExpansionDrawer({
  area,
  panelId,
  onClose,
  onEnquire,
}: ServiceDetailsPanelProps) {
  const [cachedArea, setCachedArea] = useState<ExpertiseArea | null>(area);
  if (area && cachedArea?.id !== area.id) {
    setCachedArea(area);
  }

  const isOpen = Boolean(area);
  const displayArea = area ?? cachedArea;

  return (
    <div
      id={panelId}
      role={isOpen ? "region" : undefined}
      aria-label={displayArea && isOpen ? `${displayArea.title} included services` : undefined}
      aria-hidden={!isOpen}
      data-testid={isOpen && area ? `expertise-drawer-${area.id}` : undefined}
      onTransitionEnd={(e) => {
        if (e.propertyName === "grid-template-rows" && !area) {
          setCachedArea(null);
        }
      }}
      className={`grid transition-[grid-template-rows,opacity,margin-top,visibility] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
        isOpen
          ? "visible mt-4 grid-rows-[1fr] opacity-100 lg:mt-5"
          : "pointer-events-none invisible mt-0 grid-rows-[0fr] opacity-0"
      }`}
    >
      <div className="overflow-hidden">
        {displayArea && (
          <ServiceDetailsContent
            area={displayArea}
            onClose={onClose}
            onEnquire={onEnquire}
          />
        )}
      </div>
    </div>
  );
}

export function ExpertiseSection() {
  const [activeServiceId, setActiveServiceId] = useState<string | null>(null);
  const [isDesktopOrTablet, setIsDesktopOrTablet] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const sync = () => setIsDesktopOrTablet(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!activeServiceId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveServiceId(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeServiceId]);

  const toggleCard = (id: string) => {
    setActiveServiceId((prev) => (prev === id ? null : id));
  };

  const handleEnquire = (contactCategory: string) => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("pn:select-interest", { detail: contactCategory })
      );
    }
  };

  const rowOneActiveArea =
    ROW_ONE_AREAS.find((area) => area.id === activeServiceId) ?? null;
  const rowTwoActiveArea =
    ROW_TWO_AREAS.find((area) => area.id === activeServiceId) ?? null;

  const renderCard = (area: ExpertiseArea, idx: number) => {
    const Icon = ICON_MAP[area.iconName];
    const isExpanded = activeServiceId === area.id;
    const panelId = `expertise-services-${area.id}`;

    return (
      <div key={area.id} className="flex min-w-0 flex-col">
        <Reveal delayMs={idx * 45} className="flex h-full min-w-0 flex-1">
          <PerspectiveTiltCard maxTiltDeg={2.2} className="flex h-full w-full">
            <article
              data-expertise-card={area.id}
              className={`group flex h-full w-full flex-col justify-between border bg-[#151517] p-5 transition-colors duration-200 lg:p-6 xl:p-7 ${
                isExpanded
                  ? "border-[#8B5CF6]/75 bg-[#18181B]"
                  : "border-[#2A2A2E] hover:border-[#8B5CF6]/65 hover:shadow-[0_18px_42px_-16px_rgba(139,92,246,0.3)]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex h-10 w-10 shrink-0 items-center justify-center border bg-[#0F0F10] transition-colors duration-200 ${
                      isExpanded
                        ? "border-[#8B5CF6]/70 text-[#A78BFA]"
                        : "border-[#2A2A2E] text-[#D9D6CF] group-hover:border-[#8B5CF6]/60 group-hover:text-[#A78BFA]"
                    }`}
                  >
                    <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <span className="font-editorial text-lg text-[#D9D6CF]/75">
                    {area.number}
                  </span>
                </div>

                <h3 className="pn-card-title mt-4 text-[#F5F1E8]">
                  {area.title}
                </h3>

                <p className="pn-body-sm mt-2.5 text-[#BDB7AE]">
                  {area.summary}
                </p>
              </div>

              {/* Aligned Card Footer Actions */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#2A2A2E] pt-3">
                <button
                  type="button"
                  data-expertise-toggle={area.id}
                  onClick={() => toggleCard(area.id)}
                  aria-expanded={isExpanded}
                  aria-controls={isExpanded ? panelId : undefined}
                  className="pn-btn-label inline-flex min-h-[44px] items-center gap-1.5 py-1.5 text-[#F5F1E8] transition-colors duration-200 hover:text-[#A78BFA] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B5CF6] md:min-h-[36px]"
                >
                  <span>{isExpanded ? "Hide Services" : "View Services"}</span>
                  <ChevronDown
                    className={`h-4 w-4 text-[#A78BFA] transition-transform duration-250 ${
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
                  className="pn-btn-label inline-flex min-h-[44px] items-center gap-1.5 py-1.5 font-medium text-[#D9D6CF] transition-colors duration-200 hover:text-[#A78BFA] md:min-h-[36px]"
                >
                  <span>Enquire</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-[#A78BFA]"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </article>
          </PerspectiveTiltCard>
        </Reveal>

        {/* Mobile Expansion Panel: directly beneath the selected card */}
        {!isDesktopOrTablet && (
          <RowExpansionDrawer
            area={isExpanded ? area : null}
            panelId={isExpanded ? panelId : undefined}
            onClose={() => setActiveServiceId(null)}
            onEnquire={handleEnquire}
          />
        )}
      </div>
    );
  };

  return (
    <section
      id="expertise"
      className="pn-section relative border-t border-[#2A2A2E] bg-[#0F0F10] text-[#F5F1E8]"
    >
      <div className="pn-container">
        {/* Section Header */}
        <Reveal className="max-w-[min(100%,52rem)]">
          <p className="pn-eyebrow inline-flex items-center gap-2.5 text-[#A78BFA]">
            <span className="h-[1px] w-6 bg-[#8B5CF6]" aria-hidden="true" />
            {EXPERTISE_HEADER.label}
          </p>
          <h2 className="pn-section-title mt-3 text-[#F5F1E8]">
            {EXPERTISE_HEADER.heading}
          </h2>
          <p className="pn-body mt-3 text-[#BDB7AE]">
            {EXPERTISE_HEADER.subheading}
          </p>
        </Reveal>

        {/* Balanced 2 × 2 Desktop Grid: Row 1 (2 Cards) + Dedicated Row 1 Service Drawer */}
        <div className="mt-8">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-5 xl:gap-6">
            {ROW_ONE_AREAS.map((area, idx) => renderCard(area, idx))}
          </div>

          {isDesktopOrTablet && (
            <RowExpansionDrawer
              area={rowOneActiveArea}
              panelId={
                rowOneActiveArea
                  ? `expertise-services-${rowOneActiveArea.id}`
                  : undefined
              }
              onClose={() => setActiveServiceId(null)}
              onEnquire={handleEnquire}
            />
          )}
        </div>

        {/* Row 2 (2 Cards) + Dedicated Row 2 Service Drawer */}
        <div className="mt-4 lg:mt-5 xl:mt-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-5 xl:gap-6">
            {ROW_TWO_AREAS.map((area, idx) => renderCard(area, idx + 2))}
          </div>

          {isDesktopOrTablet && (
            <RowExpansionDrawer
              area={rowTwoActiveArea}
              panelId={
                rowTwoActiveArea
                  ? `expertise-services-${rowTwoActiveArea.id}`
                  : undefined
              }
              onClose={() => setActiveServiceId(null)}
              onEnquire={handleEnquire}
            />
          )}
        </div>
      </div>
    </section>
  );
}
