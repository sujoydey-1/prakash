import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { INSIGHTS_HEADER, PUBLISHED_ARTICLES } from "@/data/articles";

/**
 * Reusable Insights & Thought Leadership Section.
 * Automatically stays hidden until at least one approved article
 * is published in src/data/articles.ts.
 */
export function InsightsSection() {
  if (PUBLISHED_ARTICLES.length === 0) {
    return null;
  }

  return (
    <section
      id="insights"
      className="relative bg-[#F2EEE6] py-24 text-[#111111] lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#5B21B6]">
              <span className="h-[1px] w-6 bg-[#8B5CF6]" aria-hidden="true" />
              {INSIGHTS_HEADER.label}
            </p>
            <h2 className="mt-4 font-editorial text-4xl font-medium leading-[1.08] sm:text-5xl">
              {INSIGHTS_HEADER.heading}
            </h2>
            <p className="mt-4 text-base text-[#4A4A52]">
              {INSIGHTS_HEADER.subheading}
            </p>
          </div>

          <Link
            href="/insights"
            prefetch={false}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#5B21B6] hover:text-[#111111]"
          >
            <span>All Insights</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PUBLISHED_ARTICLES.map((article) => (
            <article
              key={article.slug}
              className="flex flex-col justify-between border border-[#111111]/12 bg-white p-7 transition-colors hover:border-[#8B5CF6]"
            >
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5B21B6]">
                  {article.category}
                </span>
                <h3 className="mt-3 font-editorial text-2xl font-medium leading-snug text-[#111111]">
                  {article.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#4A4A52]">
                  {article.excerpt}
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-[#111111]/10 pt-4 text-xs text-[#4A4A52]">
                <span>{article.readTime}</span>
                <Link
                  href={`/insights/${article.slug}`}
                  prefetch={false}
                  className="inline-flex items-center gap-1 font-semibold uppercase tracking-[0.14em] text-[#111111] hover:text-[#5B21B6]"
                >
                  Read
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
