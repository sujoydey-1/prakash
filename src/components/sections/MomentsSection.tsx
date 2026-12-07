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
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxItem(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxItem]);

  return (
    <section
      id="moments"
      className="relative bg-[#0F0F10] pt-14 pb-20 text-[#F5F1E8] lg:pt-16 lg:pb-24"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#A78BFA]">
                <span className="h-[1px] w-6 bg-[#8B5CF6]" aria-hidden="true" />
                {MOMENTS_HEADER.label}
              </p>
              <h2 className="mt-4 font-editorial text-4xl font-medium leading-[1.08] text-[#F5F1E8] sm:text-5xl">
                {MOMENTS_HEADER.heading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#BDB7AE] sm:text-lg">
                {MOMENTS_HEADER.subheading}
              </p>
            </div>

            {/* Category Filter */}
            <div
              role="group"
              aria-label="Filter moments by category"
              className="flex flex-wrap gap-2"
            >
              {FILTER_OPTIONS.map((opt) => {
                const active = filter === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setFilter(opt)}
                    className={`border px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] transition-all ${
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

        {/* Authentic Editorial Gallery — unobstructed photography with framed captions below */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-12">
          {visibleMoments.map((item, idx) => {
            const colSpanClass =
              filter === "All"
                ? item.aspectClass
                    .split(" ")
                    .find((c) => c.startsWith("md:col-span-")) ?? "md:col-span-6"
                : "md:col-span-6";

            return (
              <Reveal
                key={item.id}
                delayMs={idx * 70}
                className={colSpanClass}
              >
                <figure className="group flex h-full flex-col overflow-hidden border border-[#2A2A2E] bg-[#050505] transition-colors duration-300 hover:border-[#8B5CF6]/60">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#151517] md:aspect-auto md:h-[340px] lg:h-[370px]">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 768px) 100vw, 55vw"
                      className={`${item.objectPosition ?? "object-[50%_22%]"} object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]`}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/35 via-transparent to-transparent"
                    />

                    <button
                      type="button"
                      onClick={() => setLightboxItem(item)}
                      aria-label={`Expand photograph: ${item.title}`}
                      className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center border border-[#2A2A2E] bg-[#050505]/80 text-[#F5F1E8] backdrop-blur-sm transition-colors hover:border-[#8B5CF6] hover:text-[#A78BFA]"
                    >
                      <Expand className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  <figcaption className="flex-1 border-t border-[#2A2A2E]/80 bg-[#050505] p-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A78BFA]">
                      {item.category}
                    </p>
                    <h3 className="mt-1.5 font-editorial text-2xl font-medium text-[#F5F1E8]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#BDB7AE]">
                      {item.caption}
                    </p>
                  </figcaption>
                </figure>
              </Reveal>
            );
          })}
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
            className="relative w-full max-w-4xl border border-[#2A2A2E] bg-[#0F0F10] p-4 shadow-[0_24px_80px_-15px_rgba(139,92,246,0.3)] sm:p-6"
          >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close photograph lightbox"
                className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center border border-[#2A2A2E] bg-[#050505]/90 text-[#F5F1E8] hover:border-[#8B5CF6]"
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
