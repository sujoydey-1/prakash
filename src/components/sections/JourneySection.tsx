import React from "react";
import { ArrowUpRight, Building2, Compass, Globe } from "lucide-react";
import {
  JOURNEY_ENTRIES,
  JOURNEY_HEADER,
  PROFESSIONAL_CREDENTIALS,
} from "@/data/journey";
import { ORGANISATION_LOGOS } from "@/data/logos";
import { Reveal } from "@/components/ui/Reveal";

const CARD_ICONS = {
  Globe,
  Building2,
  Compass,
} as const;

function JourneyLogoTile({
  name,
  context,
}: {
  name: string;
  context: string;
}) {
  const asset = ORGANISATION_LOGOS[name];

  if (!asset?.logoSrc) {
    return (
      <span
        title={context}
        className="inline-flex h-[54px] items-center rounded-[4px] border border-[#2A2A2E] bg-[#0F0F10] px-4 text-[13px] font-medium tracking-[0.02em] text-[#D9D6CF]"
      >
        {name}
      </span>
    );
  }

  const isDarkSurface = asset.surface === "dark";

  return (
    <div
      title={context}
      className={`flex h-[54px] w-full max-w-[148px] items-center justify-center overflow-hidden rounded-[4px] border px-3 py-2 transition-colors duration-200 sm:h-[58px] ${
        isDarkSurface
          ? "border-[#2A2A2E] bg-[#0B0B0D] group-hover:border-[#8B5CF6]/45"
          : "border-[#2A2A2E]/35 bg-[#F5F1E8] group-hover:border-[#A78BFA]/60"
      }`}
    >
      {/* Using img preserves exact aspect ratio across SVG & raster brand marks */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset.logoSrc}
        alt={asset.alt || `${name} official logo`}
        loading="lazy"
        className="max-h-[38px] w-auto max-w-full object-contain"
      />
    </div>
  );
}

export function JourneySection() {
  return (
    <section
      id="journey"
      className="pn-section relative bg-[#0F0F10] text-[#F5F1E8]"
    >
      <div className="pn-container">
        {/* Section Introduction */}
        <Reveal className="max-w-[min(100%,52rem)]">
          <p className="pn-eyebrow inline-flex items-center gap-2.5 text-[#A78BFA]">
            <span className="h-[1px] w-6 bg-[#8B5CF6]" aria-hidden="true" />
            {JOURNEY_HEADER.label}
          </p>
          <h2 className="pn-section-title mt-3 leading-[1.16] text-[#F5F1E8]">
            {JOURNEY_HEADER.heading}
          </h2>
          <p className="pn-body mt-3.5 max-w-[min(100%,46rem)] text-[#BDB7AE]">
            {JOURNEY_HEADER.subheading}
          </p>
        </Reveal>

        {/* Three Balanced Executive Editorial Cards (no dates, chapters, or timeline spine) */}
        <div
          data-testid="journey-cards-grid"
          className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-9 lg:grid-cols-[repeat(3,minmax(0,1fr))] lg:gap-6"
        >
          {JOURNEY_ENTRIES.map((entry, index) => {
            const Icon = CARD_ICONS[entry.iconName];
            const isThirdTabletWide = index === 2 ? "md:col-span-2 lg:col-span-1" : "";
            const isSingleOrg = entry.organisations.length === 1;

            return (
              <Reveal
                key={entry.id}
                delayMs={index * 65}
                yOffset={10}
                className={`flex min-w-0 ${isThirdTabletWide}`}
              >
                <article
                  data-journey-card={entry.id}
                  className="group flex h-full w-full flex-col justify-between rounded-[4px] border border-[#2A2A2E] bg-[#151517] p-6 transition-all duration-250 hover:-translate-y-0.5 hover:border-[#8B5CF6]/60 hover:bg-[#18181B] lg:p-7"
                >
                  <div>
                    {/* 1. Restrained Icon */}
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-[3px] border border-[#2A2A2E] bg-[#0F0F10] text-[#D9D6CF] transition-colors duration-250 group-hover:border-[#8B5CF6]/60 group-hover:text-[#A78BFA]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>

                    {/* 2. Editorial Category Label */}
                    <p className="pn-eyebrow mt-5 text-[#A78BFA]">
                      {entry.eyebrow}
                    </p>

                    {/* 3. Career Heading */}
                    <h3 className="mt-2.5 font-editorial text-[24px] font-medium leading-[1.22] tracking-[-0.015em] text-[#F5F1E8] lg:min-h-[64px] lg:text-[26px]">
                      {entry.title}
                    </h3>

                    {/* 4. Concise Description */}
                    <p className="mt-3 text-[15px] leading-[1.6] text-[#BDB7AE]">
                      {entry.description}
                    </p>
                  </div>

                  {/* 5. Logo-Only Organisation Area */}
                  <div className="mt-6 border-t border-[#2A2A2E]/90 pt-5">
                    {isSingleOrg ? (
                      <div className="flex items-center">
                        <JourneyLogoTile
                          name={entry.organisations[0].name}
                          context={entry.organisations[0].context}
                        />
                      </div>
                    ) : (
                      <div
                        className={`grid gap-2.5 sm:gap-3 ${
                          entry.organisations.length === 4
                            ? "grid-cols-2 md:grid-cols-4 lg:grid-cols-2"
                            : entry.organisations.length === 3
                              ? "grid-cols-2 min-[400px]:grid-cols-3"
                              : "grid-cols-2"
                        }`}
                      >
                        {entry.organisations.map((org) => (
                          <JourneyLogoTile
                            key={org.name}
                            name={org.name}
                            context={org.context}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Separate Governance Credential & Independent Directors Databank Membership */}
        {PROFESSIONAL_CREDENTIALS.length > 0 && (
          <Reveal delayMs={70} className="mt-8 border-t border-[#2A2A2E] pt-7">
            <p className="pn-eyebrow inline-flex items-center gap-2.5 text-[#A78BFA]">
              <span className="h-[1px] w-6 bg-[#8B5CF6]" aria-hidden="true" />
              Professional Credentials &amp; Governance Membership
            </p>

            <div className="mt-4 space-y-4">
              {PROFESSIONAL_CREDENTIALS.map((cred) => {
                const logo = ORGANISATION_LOGOS[cred.organisation];
                return (
                  <div
                    key={cred.organisation}
                    className="flex flex-col gap-4 rounded-[4px] border border-[#2A2A2E] bg-[#151517] p-5 transition-colors duration-300 hover:border-[#8B5CF6]/55 sm:flex-row sm:items-center sm:justify-between lg:p-6"
                  >
                    <div className="flex min-w-0 items-start gap-4">
                      {logo?.logoSrc && (
                        <div className="inline-flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden border border-[#2A2A2E]/30 bg-white p-1.5">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={logo.logoSrc}
                            alt={logo.alt || `${cred.organisation} logo`}
                            loading="lazy"
                            className="h-full w-full object-contain"
                          />
                        </div>
                      )}

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="pn-card-title text-[#F5F1E8]">
                            {cred.organisation}
                          </h3>
                          <span className="border border-[#2A2A2E] bg-[#0F0F10] px-2.5 py-0.5 text-[12.5px] font-medium text-[#D9D6CF]">
                            {cred.duration}
                          </span>
                        </div>
                        <p className="mt-0.5 text-[15px] font-medium text-[#A78BFA]">
                          {cred.roleTitle}
                        </p>
                        <p className="pn-body-sm mt-2 max-w-[min(100%,54rem)] text-[#BDB7AE]">
                          {cred.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 flex-row items-center justify-between gap-3 border-t border-[#2A2A2E] pt-3 sm:flex-col sm:items-end sm:border-t-0 sm:pt-0">
                      <span className="pn-caption text-[#BDB7AE]">
                        {cred.location}
                      </span>
                      <a
                        href={cred.referenceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pn-btn-label inline-flex min-h-[44px] items-center gap-1 font-medium text-[#F5F1E8] transition-colors hover:text-[#A78BFA] md:min-h-0"
                      >
                        <span>Institution Profile</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
