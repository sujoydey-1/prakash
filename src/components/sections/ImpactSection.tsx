"use client";

import Image from "next/image";
import {
  LEADERSHIP_HEADER,
  PUBLISHED_LEADERSHIP_CONTRIBUTIONS,
  type LeadershipContribution,
} from "@/data/impact";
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
        <div className="overflow-hidden rounded-[22px] border border-black/10 bg-[#0F0F10] shadow-[0_24px_54px_-28px_rgba(0,0,0,0.28)] transition-shadow duration-500 group-hover:shadow-[0_28px_62px_-24px_rgba(0,0,0,0.34)]">
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#151517]">
            <Image
              src={item.image.src}
              alt={item.image.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              style={{ objectPosition: item.image.objectPosition ?? "50% 50%" }}
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F0F10]/35 via-transparent to-transparent"
              aria-hidden="true"
            />
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-white/10 bg-[#0F0F10] px-5 py-3.5">
            <div className="flex items-center gap-2.5 min-w-0">
              <span
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#A78BFA]"
                aria-hidden="true"
              />
              <span className="truncate text-[11px] font-medium uppercase tracking-[0.18em] text-[#F5F1E8]">
                {item.organisation}
              </span>
            </div>
            <span className="hidden sm:inline-block shrink-0 text-[11px] tracking-[0.04em] text-[#BDB7AE]">
              {item.focusTag}
            </span>
          </div>
        </div>
      </PerspectiveTiltCard>
    );
  }

  return (
    <PerspectiveTiltCard maxTiltDeg={2.2} className="group">
      <div className="overflow-hidden rounded-[22px] border border-black/12 bg-white shadow-[0_22px_50px_-28px_rgba(0,0,0,0.2)] transition-shadow duration-500 group-hover:shadow-[0_26px_58px_-24px_rgba(0,0,0,0.26)]">
        <div className="relative flex aspect-[4/3] w-full flex-col justify-between bg-gradient-to-br from-[#FFFFFF] via-[#FAF8F4] to-[#F3EFE6] px-7 py-7 sm:px-9 sm:py-8">
          <div className="flex items-center justify-between gap-4">
            <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#6E6A63]">
              {item.focusTag}
            </span>
            <span
              className="h-px w-8 bg-[#8B5CF6]/65 transition-all duration-500 group-hover:w-12"
              aria-hidden="true"
            />
          </div>

          <div className="my-auto flex items-center justify-start py-4">
            {item.logo ? (
              <div className="relative h-16 sm:h-[74px] w-full max-w-[240px]">
                <Image
                  src={item.logo.src}
                  alt={item.logo.alt}
                  fill
                  sizes="240px"
                  className="object-contain object-left transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
              </div>
            ) : (
              <p className="font-serif text-3xl tracking-[-0.02em] text-[#111111]">
                {item.organisation}
              </p>
            )}
          </div>

          <div className="border-t border-black/8 pt-3.5">
            <p className="text-xs leading-relaxed text-[#5A564F]">
              {item.roleTitle}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-white/10 bg-[#0F0F10] px-5 py-3.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <span
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#A78BFA]"
              aria-hidden="true"
            />
            <span className="truncate text-[11px] font-medium uppercase tracking-[0.18em] text-[#F5F1E8]">
              {item.organisation}
            </span>
          </div>
          <span className="shrink-0 text-[11px] tracking-[0.04em] text-[#BDB7AE]">
            {item.metrics[0]?.value}
          </span>
        </div>
      </div>
    </PerspectiveTiltCard>
  );
}

export function ImpactSection() {
  return (
    <section
      id="impact"
      className="relative bg-[#F2EEE6] py-20 md:py-28 px-6 md:px-10 text-[#111111]"
    >
      <div className="mx-auto max-w-[1280px]">
        <Reveal>
          <div className="max-w-3xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#6E6A63]">
              {LEADERSHIP_HEADER.label}
            </p>
            <h2 className="mt-4 font-serif text-4xl sm:text-5xl md:text-[3.5rem] leading-[1.06] tracking-[-0.025em] text-[#111111] font-normal">
              {LEADERSHIP_HEADER.heading}
            </h2>
            <p className="mt-5 max-w-2xl text-base md:text-lg leading-relaxed text-[#524E48]">
              {LEADERSHIP_HEADER.subheading}
            </p>
          </div>
        </Reveal>

        <div className="mt-12 md:mt-16 border-t border-black/10 divide-y divide-black/10">
          {PUBLISHED_LEADERSHIP_CONTRIBUTIONS.map((item, idx) => {
            const isVisualRight = idx % 2 === 1;

            return (
              <Reveal key={item.slug} delayMs={60}>
                <article className="py-12 md:py-16">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
                    <div
                      className={`lg:col-span-5 ${
                        isVisualRight ? "lg:order-2" : "lg:order-1"
                      }`}
                    >
                      <ContributionVisual item={item} />
                    </div>

                    <div
                      className={`lg:col-span-7 ${
                        isVisualRight ? "lg:order-1" : "lg:order-2"
                      }`}
                    >
                      <div className="flex flex-wrap items-center gap-3">
                        {item.logo && item.image && (
                          <div className="inline-flex h-9 items-center rounded-lg border border-black/10 bg-white px-3 py-1.5 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.08)]">
                            <Image
                              src={item.logo.src}
                              alt={item.logo.alt}
                              width={112}
                              height={24}
                              className="h-5 w-auto object-contain"
                            />
                          </div>
                        )}
                        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#111111]">
                          {item.organisation}
                        </span>

                        <span
                          className="h-1 w-1 rounded-full bg-[#8B5CF6]"
                          aria-hidden="true"
                        />
                        <span className="text-xs font-medium tracking-[0.04em] text-[#5A564F]">
                          {item.roleTitle}
                        </span>
                      </div>

                      <h3 className="mt-4 font-serif text-3xl sm:text-4xl md:text-[2.5rem] leading-[1.12] tracking-[-0.02em] text-[#111111] font-normal">
                        {item.headline}
                      </h3>

                      <p className="mt-4 max-w-2xl text-base md:text-[1.0625rem] leading-[1.7] text-[#3E3B37]">
                        {item.narrative}
                      </p>

                      {item.highlights.length > 0 && (
                        <ul className="mt-5 space-y-2.5 max-w-2xl">
                          {item.highlights.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-3 text-sm md:text-[0.95rem] leading-relaxed text-[#4E4A44]"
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
                        <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-black/10 pt-6">
                          {item.metrics.map((metric) => (
                            <div
                              key={`${item.slug}-${metric.label}`}
                              className="rounded-xl border border-black/8 bg-[#FAF8F4] px-5 py-4 transition-colors duration-300 hover:bg-white"
                            >
                              <p className="font-serif text-2xl sm:text-[1.65rem] leading-tight tracking-[-0.015em] text-[#111111]">
                                {metric.value}
                              </p>
                              <p className="mt-1 text-xs font-medium uppercase tracking-[0.12em] text-[#3E3B37]">
                                {metric.label}
                              </p>
                              {metric.sublabel && (
                                <p className="mt-0.5 text-xs text-[#6E6A63]">
                                  {metric.sublabel}
                                </p>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
