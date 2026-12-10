import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { INSIGHTS_HEADER, PUBLISHED_ARTICLES } from "@/data/articles";
import { SITE_CONFIG } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Insights and Perspectives",
  description:
    "Articles and thought leadership by Prakash Nimbalkar on business strategy, startup mentoring, go-to-market execution, and leadership.",
  alternates: {
    canonical: "/insights",
  },
  robots:
    PUBLISHED_ARTICLES.length > 0
      ? { index: true, follow: true }
      : { index: false, follow: true },
};

export default function InsightsIndexPage() {
  const origin = SITE_CONFIG.url.replace(/\/$/, "");
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${origin}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Insights",
        item: `${origin}/insights`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Navbar />
      <main id="main-content" className="min-h-screen bg-[#050505] pt-28 pb-24 text-[#F5F1E8]">
        <div className="mx-auto max-w-5xl px-6 lg:px-10">
          <Link
            href="/"
            prefetch={false}
            className="pn-btn-label inline-flex items-center gap-2 text-[#D9D6CF] hover:text-[#A78BFA]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <p className="pn-eyebrow mt-8 text-[#A78BFA]">
            {INSIGHTS_HEADER.label}
          </p>
          <h1 className="pn-section-title mt-3 text-[#F5F1E8]">
            {INSIGHTS_HEADER.heading}
          </h1>
          <p className="pn-body mt-4 max-w-2xl text-[#BDB7AE]">
            {INSIGHTS_HEADER.subheading}
          </p>

          {PUBLISHED_ARTICLES.length === 0 ? (
            <div className="mt-10 border border-[#2A2A2E] bg-[#151517] p-7">
              <h2 className="pn-subsection-title text-[#F5F1E8]">
                Editorial Publications Coming Soon
              </h2>
              <p className="pn-body-sm mt-3 max-w-xl text-[#BDB7AE]">
                Approved essays and repurposed LinkedIn perspectives authored by
                Prakash Nimbalkar will be published here once finalized.
              </p>
            </div>
          ) : (
            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
              {PUBLISHED_ARTICLES.map((article) => (
                <article
                  key={article.slug}
                  className="flex flex-col justify-between border border-[#2A2A2E] bg-[#151517] p-7"
                >
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A78BFA]">
                      {article.category}
                    </span>
                    <h2 className="mt-3 font-editorial text-2xl text-[#F5F1E8]">
                      {article.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#BDB7AE]">
                      {article.excerpt}
                    </p>
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-[#2A2A2E] pt-4 text-xs text-[#BDB7AE]">
                    <span>{article.publishedAt}</span>
                    <Link
                      href={`/insights/${article.slug}`}
                      prefetch={false}
                      className="inline-flex items-center gap-1 font-semibold uppercase tracking-[0.14em] text-[#F5F1E8] hover:text-[#A78BFA]"
                    >
                      Read Article
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
