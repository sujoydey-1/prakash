"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { MOMENTS, MOMENTS_HEADER, type MomentItem } from "@/data/moments";

function MomentEditorialCard({
  item,
  featured,
  eager,
  onOpen,
  registerTrigger,
}: {
  item: MomentItem;
  featured?: boolean;
  eager?: boolean;
  onOpen: (item: MomentItem) => void;
  registerTrigger: (id: string, el: HTMLButtonElement | null) => void;
}) {
  return (
    <figure className="group flex flex-col">
      <div
        className={`relative w-full overflow-hidden rounded-[6px] bg-[#151517] ring-1 ring-[#F5F1E8]/10 transition-all duration-300 group-hover:ring-[#8B5CF6]/55 ${
          featured ? "aspect-[16/10]" : "aspect-[4/3]"
        }`}
      >
        <Image
          src={item.src}
          alt={item.alt}
          fill
          loading={eager ? "eager" : "lazy"}
          sizes={
            featured
              ? "(min-width: 1280px) 620px, (min-width: 768px) 46vw, 100vw"
              : "(min-width: 1024px) 420px, (min-width: 520px) 46vw, 100vw"
          }
          className={`${item.objectPosition ?? "object-[50%_22%]"} object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transform-none`}
        />

        {/* Subtle hover depth + accessible full-card button trigger */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/30 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
        <button
          ref={(el) => registerTrigger(item.id, el)}
          type="button"
          onClick={() => onOpen(item)}
          aria-label={`View full photograph: ${item.title}`}
          className="absolute inset-0 z-10 flex items-end justify-end p-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#8B5CF6]"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 items-center justify-center rounded-[4px] bg-[#050505]/75 text-[#F5F1E8] opacity-80 ring-1 ring-[#F5F1E8]/20 transition-opacity duration-200 md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100"
          >
            <Expand className="h-3.5 w-3.5" />
          </span>
        </button>
      </div>

      <figcaption className="mt-3.5">
        <h3 className="font-editorial text-[20px] font-medium leading-[1.25] tracking-[-0.01em] text-[#F5F1E8] sm:text-[21px] lg:text-[22px]">
          {item.title}
        </h3>
        <p className="mt-1.5 font-sans text-[13.5px] font-normal leading-[1.58] text-[#BDB7AE] sm:text-[14px]">
          {item.description}
        </p>
      </figcaption>
    </figure>
  );
}

export function MomentsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [eagerImages, setEagerImages] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<MomentItem | null>(null);
  const triggerMapRef = useRef<Map<string, HTMLButtonElement>>(new Map());
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastOpenedIdRef = useRef<string | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || eagerImages) return;

    const unlock = () => {
      setEagerImages(true);
      io.disconnect();
      window.removeEventListener("scroll", onScrollCheck);
    };

    const onScrollCheck = () => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 900) {
        unlock();
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          unlock();
        }
      },
      { rootMargin: "900px 0px" }
    );

    io.observe(el);
    window.addEventListener("scroll", onScrollCheck, { passive: true });
    onScrollCheck();

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScrollCheck);
    };
  }, [eagerImages]);

  const featuredMoments = MOMENTS.filter((m) => m.featured);
  const secondaryMoments = MOMENTS.filter((m) => !m.featured);

  const registerTrigger = useCallback(
    (id: string, el: HTMLButtonElement | null) => {
      if (el) triggerMapRef.current.set(id, el);
      else triggerMapRef.current.delete(id);
    },
    []
  );

  const openLightbox = useCallback((item: MomentItem) => {
    lastOpenedIdRef.current = item.id;
    setLightboxItem(item);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxItem(null);
    const id = lastOpenedIdRef.current;
    if (id) {
      requestAnimationFrame(() => {
        triggerMapRef.current.get(id)?.focus();
      });
    }
  }, []);

  const stepLightbox = useCallback(
    (delta: number) => {
      if (!lightboxItem) return;
      const idx = MOMENTS.findIndex((m) => m.id === lightboxItem.id);
      if (idx === -1) return;
      const next = MOMENTS[(idx + delta + MOMENTS.length) % MOMENTS.length];
      lastOpenedIdRef.current = next.id;
      setLightboxItem(next);
    },
    [lightboxItem]
  );

  useEffect(() => {
    if (!lightboxItem) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        stepLightbox(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepLightbox(-1);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxItem, closeLightbox, stepLightbox]);

  const activeIndex = lightboxItem
    ? MOMENTS.findIndex((m) => m.id === lightboxItem.id)
    : -1;

  return (
    <section
      ref={sectionRef}
      id="moments"
      aria-labelledby="moments-milestones-heading"
      className="pn-section relative bg-[#0F0F10] text-[#F5F1E8]"
    >
      <div className="pn-container">
        <Reveal>
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2.5 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-[#A78BFA] sm:text-[12px]">
              <span className="h-[1px] w-6 bg-[#8B5CF6]" aria-hidden="true" />
              {MOMENTS_HEADER.label}
            </p>
            <h2
              id="moments-milestones-heading"
              className="mt-3 font-editorial text-[30px] font-medium leading-[1.12] tracking-[-0.02em] text-[#F5F1E8] sm:text-[36px] lg:text-[clamp(38px,3vw,46px)]"
            >
              {MOMENTS_HEADER.heading}
            </h2>
            <p className="mt-3 font-sans text-[15px] leading-[1.6] text-[#BDB7AE] sm:text-[16px] lg:text-[17px]">
              {MOMENTS_HEADER.subheading}
            </p>
          </div>
        </Reveal>

        {/* Row 1: Two Featured Editorial Photography Cards */}
        <div
          data-testid="moments-featured-grid"
          className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-10 lg:gap-7"
        >
          {featuredMoments.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 55} className="min-w-0">
              <MomentEditorialCard
                item={item}
                featured
                eager={eagerImages}
                onOpen={openLightbox}
                registerTrigger={registerTrigger}
              />
            </Reveal>
          ))}
        </div>

        {/* Rows 2 & 3: Balanced 3-Column Desktop / 2-Column Tablet Photography Grid */}
        <div
          data-testid="moments-editorial-grid"
          className="mt-7 grid grid-cols-1 gap-6 min-[520px]:grid-cols-2 lg:mt-8 lg:grid-cols-3 lg:gap-7"
        >
          {secondaryMoments.map((item, idx) => (
            <Reveal key={item.id} delayMs={(idx % 3) * 55} className="min-w-0">
              <MomentEditorialCard
                item={item}
                eager={eagerImages}
                onOpen={openLightbox}
                registerTrigger={registerTrigger}
              />
            </Reveal>
          ))}
        </div>
      </div>

      {/* Accessible Uncropped Editorial Lightbox */}
      {lightboxItem && (
        <div
          onClick={closeLightbox}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050505]/92 p-3 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-caption-title"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[calc(100dvh-1.5rem)] w-full max-w-4xl overflow-y-auto rounded-[6px] border border-[#2A2A2E] bg-[#0F0F10] p-4 shadow-[0_24px_60px_rgba(0,0,0,0.85)] sm:p-6"
          >
            <div className="mb-3 flex items-center justify-between gap-4">
              <span className="font-sans text-[12px] tracking-[0.08em] text-[#BDB7AE]">
                {activeIndex + 1} / {MOMENTS.length}
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepLightbox(-1)}
                  aria-label="Previous photograph"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-[#2A2A2E] bg-[#151517] text-[#F5F1E8] transition-colors hover:border-[#8B5CF6] hover:text-white"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => stepLightbox(1)}
                  aria-label="Next photograph"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-[#2A2A2E] bg-[#151517] text-[#F5F1E8] transition-colors hover:border-[#8B5CF6] hover:text-white"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close photograph lightbox"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-[#2A2A2E] bg-[#151517] text-[#F5F1E8] transition-colors hover:border-[#8B5CF6] hover:text-white"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-[#050505]">
              <Image
                src={lightboxItem.src}
                alt={lightboxItem.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 900px"
                className="object-contain"
              />
            </div>

            <div className="mt-4">
              <h3
                id="lightbox-caption-title"
                className="font-editorial text-[22px] font-medium leading-snug text-[#F5F1E8] sm:text-[24px]"
              >
                {lightboxItem.title}
              </h3>
              <p className="mt-1.5 font-sans text-[14px] leading-[1.6] text-[#BDB7AE]">
                {lightboxItem.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
