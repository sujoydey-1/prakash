import React from "react";
import Link from "next/link";
import { ArrowUpRight, Linkedin, Mail } from "lucide-react";
import { BASE_NAV_ITEMS, SITE_CONFIG } from "@/data/site-config";
import { PUBLISHED_ARTICLES } from "@/data/articles";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const baseWithAffiliations = [
    ...BASE_NAV_ITEMS.slice(0, 5),
    {
      label: "University Affiliations",
      href: "/#university-affiliations",
      id: "university-affiliations",
    },
    ...BASE_NAV_ITEMS.slice(5),
  ];

  const quickNav =
    PUBLISHED_ARTICLES.length > 0
      ? [
          ...baseWithAffiliations.slice(0, 6),
          { label: "Insights", href: "/#insights", id: "insights" },
          baseWithAffiliations[6],
        ]
      : baseWithAffiliations;

  return (
    <footer className="border-t border-[#2A2A2E] bg-[#050505] text-[#F5F1E8]">
      <div className="mx-auto max-w-7xl px-6 pt-12 pb-8 sm:px-10 lg:px-12 lg:pt-14 lg:pb-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8 lg:gap-12">
          {/* Editorial Wordmark & Positioning Column */}
          <div className="md:col-span-12 lg:col-span-5">
            <p className="font-editorial text-[1.75rem] font-medium leading-none tracking-[0.01em] text-[#F5F1E8]">
              {SITE_CONFIG.name}
            </p>
            <p className="mt-2.5 text-[11px] font-medium uppercase tracking-[0.15em] text-[#D9D6CF]">
              Business Coach · Startup Mentor · Strategic Advisor
            </p>
            <p className="mt-4 max-w-sm text-sm leading-[1.7] text-[#BDB7AE]">
              Helping founders acquire customers, build revenue and scale
              sustainably through 25+ years of corporate experience and
              mentorship of 1,000+ startups.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-5 lg:col-span-3">
            <h3 className="mb-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D9D6CF]">
              Navigation
            </h3>
            <ul className="space-y-2 text-sm text-[#BDB7AE]">
              {quickNav.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    prefetch={false}
                    className="inline-block leading-snug transition-colors hover:text-[#F5F1E8]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Channels Column */}
          <div className="md:col-span-7 lg:col-span-4">
            <h3 className="mb-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D9D6CF]">
              Connect
            </h3>
            <ul className="space-y-3 text-sm text-[#BDB7AE]">
              <li>
                <a
                  href={SITE_CONFIG.links.topmate}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#F5F1E8] transition-colors hover:text-[#A78BFA]"
                >
                  <span>Book a Consultation on Topmate</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#A78BFA]" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#F5F1E8]"
                >
                  <Linkedin className="h-4 w-4 shrink-0 text-[#A78BFA]" aria-hidden="true" />
                  <span>LinkedIn Profile</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#F5F1E8]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#A78BFA]" aria-hidden="true" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Compact Bottom Legal Bar */}
        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#2A2A2E] pt-6 text-xs text-[#BDB7AE] sm:flex-row sm:items-center">
          <p>
            © {currentYear} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span>{SITE_CONFIG.location}</span>
            <Link
              href="/privacy"
              prefetch={false}
              className="transition-colors hover:text-[#F5F1E8]"
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
