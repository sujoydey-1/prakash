"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Expand, X } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import {
  MOMENTS,
  MOMENTS_HEADER,
  type MomentCategory,
  type MomentItem,
} from "@/data/moments";

const FILTER_OPTIONS: MomentCategory[] = [
  "All",
  "Startup Mentoring",
  "Workshops",
  "Ecosystem Events",
];

export function MomentsSection() {
  const [filter, setFilter] = useState<MomentCategory>("All");
  const [lightboxItem, setLightboxItem] = useState<MomentItem | null>(null);

  const visibleMoments =
    filter === "All"
      ? MOMENTS
      : MOMENTS.filter((m) => m.category === filter);

  useEffect(() => {
    if (!lightboxItem) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxItem(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxItem]);

  return (
    <section
      id="moments"
      className="pn-section relative bg-[#0F0F10] text-[#F5F1E8]"
    >
      <div className="pn-container">
        <Reveal>
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <p className="pn-eyebrow inline-flex items-center gap-2.5 text-[#A78BFA]">
                <span className="h-[1px] w-6 bg-[#8B5CF6]" aria-hidden="true" />
                {MOMENTS_HEADER.label}
              </p>
              <h2 className="pn-section-title mt-3 text-[#F5F1E8]">
                {MOMENTS_HEADER.heading}
              </h2>
              <p className="pn-body mt-3 text-[#BDB7AE]">
                {MOMENTS_HEADER.subheading}
              </p>
            </div>

            {/* Single-Row Category Filter */}
            <div
              role="group"
              aria-label="Filter moments by category"
              className="flex flex-wrap items-center gap-2 md:flex-nowrap"
            >
              {FILTER_OPTIONS.map((opt) => {
                const active = filter === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setFilter(opt)}
                    className={`min-h-[44px] whitespace-nowrap border px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.12em] transition-all md:min-h-0 ${
                      active
                        ? "border-[#F5F1E8] bg-[#F5F1E8] text-[#111111]"
                        : "border-[#2A2A2E] bg-[#151517] text-[#BDB7AE] hover:border-[#8B5CF6] hover:text-[#F5F1E8]"
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Compact 4-Column Desktop / 2-Column Tablet & Large-Phone Editorial Gallery */}
        <div className="mt-8 grid grid-cols-1 gap-5 min-[560px]:grid-cols-2 lg:grid-cols-4">
          {visibleMoments.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 55} className="min-w-0">
              <figure className="group flex h-full flex-col overflow-hidden border border-[#2A2A2E] bg-[#050505] transition-colors duration-300 hover:border-[#8B5CF6]/60">
                <div className="relative h-[190px] w-full overflow-hidden bg-[#151517] min-[430px]:h-[210px] sm:h-[205px] lg:h-[200px]">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    loading="lazy"
                    sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 100vw"
                    className={`${item.objectPosition ?? "object-[50%_25%]"} object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]`}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/35 via-transparent to-transparent"
                  />

                  <button
                    type="button"
                    onClick={() => setLightboxItem(item)}
                    aria-label={`Expand photograph: ${item.title}`}
                    className="absolute right-3 top-3 inline-flex h-11 w-11 items-center justify-center border border-[#2A2A2E] bg-[#050505]/80 text-[#F5F1E8] backdrop-blur-sm transition-colors hover:border-[#8B5CF6] hover:text-[#A78BFA] md:h-9 md:w-9"
                  >
                    <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>

                <figcaption className="flex-1 border-t border-[#2A2A2E]/80 bg-[#050505] p-4">
                  <p className="pn-eyebrow text-[#A78BFA]">
                    {item.category}
                  </p>
                  <h3 className="mt-1.5 font-editorial text-xl font-medium leading-snug text-[#F5F1E8]">
                    {item.title}
                  </h3>
                  <p className="pn-caption mt-1.5 text-[#BDB7AE]">
                    {item.caption}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox */}
      {lightboxItem && (
        <div
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050505]/92 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-caption-title"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[calc(100dvh-2rem)] w-full max-w-4xl overflow-y-auto border border-[#2A2A2E] bg-[#0F0F10] p-4 shadow-[0_24px_80px_-15px_rgba(139,92,246,0.3)] sm:p-6"
          >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close photograph lightbox"
                className="absolute right-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center border border-[#2A2A2E] bg-[#050505]/90 text-[#F5F1E8] hover:border-[#8B5CF6] md:h-10 md:w-10"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#050505]">
                <Image
                  src={lightboxItem.src}
                  alt={lightboxItem.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 900px"
                  className="object-contain"
                />
              </div>

              <div className="mt-4">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#A78BFA]">
                  {lightboxItem.category}
                </p>
                <h3
                  id="lightbox-caption-title"
                  className="mt-1 font-editorial text-2xl text-[#F5F1E8]"
                >
                  {lightboxItem.title}
                </h3>
                <p className="mt-1 text-sm text-[#BDB7AE]">
                  {lightboxItem.caption}
                </p>
              </div>
            </div>
          </div>
      )}
    </section>
  );
}
