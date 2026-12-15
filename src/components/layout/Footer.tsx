import React from "react";
import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { BASE_NAV_ITEMS, SITE_CONFIG, SOCIAL_PROFILES } from "@/data/site-config";
import { PUBLISHED_ARTICLES } from "@/data/articles";
import { SocialBrandIcon } from "@/components/social/SocialProfileLinks";
import { PageContainer } from "@/components/layout/PageContainer";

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
      <PageContainer className="pt-10 pb-7 lg:pt-12 lg:pb-8">
        <div className="grid grid-cols-1 gap-8 min-[560px]:grid-cols-2 md:grid-cols-12 md:gap-8 lg:gap-12">
          {/* Column One: Wordmark & Concise Professional Identity */}
          <div className="min-w-0 min-[560px]:col-span-2 md:col-span-5">
            <p className="pn-person-name text-[#F5F1E8]">
              {SITE_CONFIG.name}
            </p>
            <p className="pn-designation mt-2 text-[#D9D6CF]">
              Business Coach · Startup Mentor · Strategic Advisor
            </p>
            <p className="pn-footer-text mt-3 max-w-[min(100%,28rem)] text-[#BDB7AE]">
              Executive advisory on customer acquisition, go-to-market
              execution, and sustainable revenue growth.
            </p>
          </div>

          {/* Column Two: Navigation */}
          <div className="min-w-0 md:col-span-3">
            <h3 className="pn-eyebrow mb-3 text-[#D9D6CF]">
              Navigation
            </h3>
            <ul className="pn-footer-text space-y-1.5 text-[#BDB7AE]">
              {quickNav.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    prefetch={false}
                    className="inline-block py-1 leading-snug transition-colors hover:text-[#F5F1E8] md:py-0"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column Three: Connect */}
          <div className="min-w-0 md:col-span-4">
            <h3 className="pn-eyebrow mb-3 text-[#D9D6CF]">
              Connect
            </h3>
            <ul className="pn-footer-text space-y-2.5 text-[#BDB7AE]">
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
              {SOCIAL_PROFILES.map((profile) => (
                <li key={profile.id}>
                  <a
                    href={profile.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={profile.ariaLabel}
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-[#F5F1E8] focus-visible:rounded focus-visible:text-[#F5F1E8]"
                  >
                    <SocialBrandIcon
                      platform={profile.id}
                      className="h-[19px] w-[19px] shrink-0"
                    />
                    <span>{profile.footerLabel}</span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#F5F1E8] focus-visible:rounded focus-visible:text-[#F5F1E8]"
                >
                  <Mail className="h-[18px] w-[18px] shrink-0 text-[#A78BFA]" aria-hidden="true" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Compact Bottom Legal Bar */}
        <div className="pn-footer-text mt-8 flex flex-col items-start justify-between gap-3 border-t border-[#2A2A2E] pt-5 text-[#BDB7AE] sm:flex-row sm:items-center">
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
      </PageContainer>
    </footer>
  );
}
