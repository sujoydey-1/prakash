import React from "react";
import { Quote } from "lucide-react";
import { PUBLISHED_TESTIMONIALS, TESTIMONIALS_HEADER } from "@/data/testimonials";

/**
 * Reusable Testimonial Section.
 * Automatically stays hidden from production until authentic, approved
 * recommendations are added to src/data/testimonials.ts.
 */
export function TestimonialsSection() {
  if (PUBLISHED_TESTIMONIALS.length === 0) {
    return null;
  }

  return (
    <section
      id="testimonials"
      className="relative bg-[#050505] py-24 text-[#F5F1E8] lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#A78BFA]">
            <span className="h-[1px] w-6 bg-[#8B5CF6]" aria-hidden="true" />
            {TESTIMONIALS_HEADER.label}
          </p>
          <h2 className="mt-4 font-editorial text-4xl font-medium leading-[1.08] sm:text-5xl">
            {TESTIMONIALS_HEADER.heading}
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PUBLISHED_TESTIMONIALS.map((item) => (
            <blockquote
              key={item.id}
              className="flex flex-col justify-between border border-[#2A2A2E] bg-[#151517] p-7"
            >
              <div>
                <Quote className="mb-4 h-5 w-5 text-[#A78BFA]" aria-hidden="true" />
                <p className="text-sm leading-relaxed text-[#F5F1E8]/90 sm:text-base">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <footer className="mt-6 border-t border-[#2A2A2E] pt-4">
                <p className="font-editorial text-lg text-[#F5F1E8]">
                  {item.authorName}
                </p>
                <p className="text-xs text-[#BDB7AE]">
                  {item.authorRole}, {item.organisation}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
