import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PUBLISHED_ARTICLES } from "@/data/articles";
import { SITE_CONFIG } from "@/data/site-config";

export function generateStaticParams() {
  return PUBLISHED_ARTICLES.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = PUBLISHED_ARTICLES.find((item) => item.slug === slug);
  if (!article) return {};

  return {
    title: article.title,
    description: article.excerpt,
    alternates: {
      canonical: `/insights/${article.slug}`,
    },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      publishedTime: article.publishedAt,
      authors: [SITE_CONFIG.name],
    },
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = PUBLISHED_ARTICLES.find((item) => item.slug === slug);

  if (!article) {
    notFound();
  }

  const origin = SITE_CONFIG.url.replace(/\/$/, "");
  const articleUrl = `${origin}/insights/${article.slug}`;
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${articleUrl}#article`,
        headline: article.title,
        description: article.excerpt,
        datePublished: article.publishedAt,
        dateModified: article.publishedAt,
        mainEntityOfPage: articleUrl,
        inLanguage: "en-IN",
        author: {
          "@id": `${origin}/#person`,
        },
        publisher: {
          "@id": `${origin}/#person`,
        },
      },
      {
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
          {
            "@type": "ListItem",
            position: 3,
            name: article.title,
            item: articleUrl,
          },
        ],
      },
    ],
  };

  return (
    <>
      <Navbar />
      <main id="main-content" className="min-h-screen bg-[#050505] pt-28 pb-24 text-[#F5F1E8]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
        />

        <article className="mx-auto max-w-3xl px-6 lg:px-10">
          <Link
            href="/insights"
            prefetch={false}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#D9D6CF] hover:text-[#A78BFA]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Insights</span>
          </Link>

          <p className="mt-8 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#A78BFA]">
            {article.category} · {article.readTime}
          </p>

          <h1 className="mt-3 font-editorial text-4xl font-medium leading-tight sm:text-5xl">
            {article.title}
          </h1>

          <p className="mt-4 text-sm text-[#BDB7AE]">
            By {SITE_CONFIG.name} · {article.publishedAt}
          </p>

          <div className="mt-10 space-y-6 text-base leading-[1.82] text-[#F5F1E8]/90">
            {article.content.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
