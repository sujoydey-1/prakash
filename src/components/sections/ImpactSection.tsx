"use client";

import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, Calendar } from "lucide-react";
import {
  LEADERSHIP_HEADER,
  PUBLISHED_LEADERSHIP_CONTRIBUTIONS,
  type LeadershipContribution,
} from "@/data/impact";
import { SITE_CONFIG } from "@/data/site-config";
import { scrollToSection } from "@/lib/scroll";
import { Reveal } from "@/components/ui/Reveal";
import { PerspectiveTiltCard } from "@/components/ui/PerspectiveTiltCard";

function ContributionVisual({
  item,
}: {
  item: LeadershipContribution;
}) {
  if (item.image) {
    return (
      <PerspectiveTiltCard maxTiltDeg={2.2} className="group">
        <div className="overflow-hidden rounded-[14px] border border-black/10 bg-[#0F0F10] shadow-[0_18px_40px_-24px_rgba(0,0,0,0.28)] transition-shadow duration-500 group-hover:shadow-[0_22px_48px_-20px_rgba(0,0,0,0.34)]">
          <div className="relative h-[196px] w-full overflow-hidden bg-[#151517] sm:h-[225px] md:h-[250px] lg:h-[285px] xl:h-[310px]">
            <Image
              src={item.image.src}
              alt={item.image.alt}
              fill
              loading="lazy"
              sizes="(min-width: 1280px) 560px, (min-width: 1024px) 420px, (min-width: 768px) 340px, 100vw"
              style={{ objectPosition: item.image.objectPosition ?? "50% 50%" }}
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
            />
          </div>
        </div>
      </PerspectiveTiltCard>
    );
  }

  return (
    <PerspectiveTiltCard maxTiltDeg={2.2} className="group">
      <div className="overflow-hidden rounded-[14px] border border-black/12 bg-white shadow-[0_18px_40px_-24px_rgba(0,0,0,0.18)] transition-shadow duration-500 group-hover:shadow-[0_22px_48px_-20px_rgba(0,0,0,0.24)]">
        <div className="relative flex h-[144px] w-full items-center justify-center bg-gradient-to-br from-[#FFFFFF] via-[#FAF8F4] to-[#F3EFE6] px-5 py-5 sm:h-[176px] sm:px-6 sm:py-6 md:h-[205px] lg:h-[230px] xl:h-[248px]">
          {item.logo ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.logo.src}
                alt={item.logo.alt}
                loading="eager"
                className="max-h-[84px] w-auto max-w-[min(270px,88%)] object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03] md:max-h-[96px]"
              />
            </>
          ) : (
            <p className="font-editorial text-2xl tracking-[-0.02em] text-[#111111]">
              {item.organisation}
            </p>
          )}
        </div>
      </div>
    </PerspectiveTiltCard>
  );
}

export function ImpactSection() {
  return (
    <section
      id="impact"
      className="pn-section relative bg-[#F2EEE6] text-[#111111]"
    >
      <div className="pn-container">
        <Reveal>
          <div className="max-w-[min(100%,52rem)]">
            <p className="pn-eyebrow text-[#6E6A63]">
              {LEADERSHIP_HEADER.label}
            </p>
            <h2 className="pn-section-title mt-3 text-[#111111]">
              {LEADERSHIP_HEADER.heading}
            </h2>
            <p className="pn-body mt-3 max-w-[min(100%,46rem)] text-[#524E48]">
              {LEADERSHIP_HEADER.subheading}
            </p>
          </div>
        </Reveal>

        <div className="mt-8 divide-y divide-black/10 border-t border-black/10">
          {PUBLISHED_LEADERSHIP_CONTRIBUTIONS.map((item, idx) => {
            const isVisualRight = idx % 2 === 1;

            return (
              <Reveal key={item.slug} delayMs={50}>
                <article className="py-8 md:py-10">
                  <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-8 lg:gap-12 xl:gap-14">
                    <div
                      className={`mx-auto w-full max-w-[440px] min-w-0 md:col-span-5 md:max-w-none lg:col-span-5 xl:col-span-4 ${
                        isVisualRight ? "md:order-2" : "md:order-1"
                      }`}
                    >
                      <ContributionVisual item={item} />
                    </div>

                    <div
                      className={`min-w-0 md:col-span-7 lg:col-span-7 xl:col-span-8 ${
                        isVisualRight ? "md:order-1" : "md:order-2"
                      }`}
                    >
                      <div className="flex flex-wrap items-center gap-2.5">
                        {item.logo && item.image && (
                          <div className="inline-flex h-8 items-center rounded-md border border-black/10 bg-white px-2.5 py-1 shadow-[0_2px_8px_-4px_rgba(0,0,0,0.08)]">
                            <Image
                              src={item.logo.src}
                              alt={item.logo.alt}
                              width={112}
                              height={24}
                              className="h-4.5 w-auto object-contain"
                            />
                          </div>
                        )}
                        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#111111]">
                          {item.organisation}
                        </span>

                        <span
                          className="h-1 w-1 rounded-full bg-[#8B5CF6]"
                          aria-hidden="true"
                        />
                        <span className="text-xs font-medium text-[#5A564F]">
                          {item.roleTitle}
                        </span>
                      </div>

                      <h3 className="pn-subsection-title mt-2.5 text-[#111111]">
                        {item.headline}
                      </h3>

                      <p className="pn-body mt-2.5 max-w-[min(100%,50rem)] text-[#3E3B37]">
                        {item.narrative}
                      </p>

                      {item.highlights.length > 0 && (
                        <ul className="mt-3.5 max-w-[min(100%,50rem)] space-y-1.5">
                          {item.highlights.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-[#4E4A44]"
                            >
                              <span
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B5CF6]/80"
                                aria-hidden="true"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {item.metrics.length > 0 && (
                        <div
                          className={`mt-4 grid grid-cols-1 gap-2.5 border-t border-black/10 pt-4 sm:gap-3 ${
                            item.metrics.length === 1
                              ? ""
                              : "min-[380px]:grid-cols-2"
                          }`}
                        >
                          {item.metrics.map((metric) => {
                            const hasValue = Boolean(metric.value);
                            return (
                              <div
                                key={`${item.slug}-${metric.label}`}
                                className={`rounded-lg border border-black/8 bg-[#FAF8F4] px-4 py-3.5 transition-colors duration-300 hover:bg-white ${
                                  hasValue ? "" : "flex h-full flex-col justify-center py-4"
                                }`}
                              >
                                {hasValue && (
                                  <p className="font-editorial text-xl leading-tight tracking-[-0.015em] text-[#111111] lg:text-2xl">
                                    {metric.value}
                                  </p>
                                )}
                                <p
                                  className={
                                    hasValue
                                      ? "mt-2.5 text-[11px] font-medium uppercase tracking-[0.1em] text-[#3E3B37]"
                                      : "text-[13.5px] font-semibold leading-[1.35] tracking-[0.01em] text-[#111111] sm:text-[14px]"
                                  }
                                >
                                  {metric.label}
                                </p>
                                {metric.sublabel && (
                                  <p
                                    className={
                                      hasValue
                                        ? "mt-[7px] text-xs text-[#6E6A63]"
                                        : "mt-1.5 text-[13.5px] leading-[1.45] text-[#5A564F]"
                                    }
                                  >
                                    {metric.sublabel}
                                  </p>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Compact Bottom Consultation CTA Strip (bridges Impact to Journey cleanly) */}
        <div className="mt-6 rounded-[4px] border border-[#2A2A2E] bg-[#0F0F10] px-5 py-5 text-[#F5F1E8] sm:px-7 sm:py-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="min-w-0">
              <h3 className="font-editorial text-[24px] font-medium leading-[1.18] tracking-[-0.015em] text-[#F5F1E8] sm:text-[27px] lg:text-[28px]">
                Let&apos;s Build Your Next Growth Opportunity.
              </h3>
              <p className="mt-1.5 text-[15px] leading-[1.55] text-[#BDB7AE]">
                Practical experience. Strategic guidance. Sustainable growth.
              </p>
            </div>

            <div
              data-testid="impact-cta-group"
              className="flex shrink-0 flex-wrap items-center gap-3 sm:flex-nowrap"
            >
              <a
                href={SITE_CONFIG.links.topmate}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[44px] w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-[3px] bg-[#F5F1E8] px-4 text-[12px] font-semibold tracking-[0.02em] text-[#111111] transition-colors duration-200 hover:bg-white sm:h-[42px] sm:w-[184px]"
              >
                <Calendar className="h-[15px] w-[15px] shrink-0" aria-hidden="true" />
                <span>Book via Topmate</span>
                <ArrowUpRight className="h-[15px] w-[15px] shrink-0" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, "contact")}
                className="inline-flex h-[44px] w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-[3px] border border-[#F5F1E8]/30 bg-transparent px-4 text-[12px] font-semibold tracking-[0.02em] text-[#F5F1E8] transition-colors duration-200 hover:border-[#A78BFA]/70 hover:text-white sm:h-[42px] sm:w-[184px]"
              >
                <span>Connect With Me</span>
                <ArrowDownRight
                  className="h-[15px] w-[15px] shrink-0 text-[#A78BFA]"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
