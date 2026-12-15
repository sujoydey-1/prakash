import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SITE_CONFIG } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy disclosures for ${SITE_CONFIG.name}'s personal brand and advisory website.`,
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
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
        name: "Privacy Policy",
        item: `${origin}/privacy`,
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
        <div className="pn-container">
          <div className="max-w-3xl">
          <Link
            href="/"
            prefetch={false}
            className="pn-btn-label inline-flex items-center gap-2 text-[#D9D6CF] hover:text-[#A78BFA]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <h1 className="pn-section-title mt-8 text-[#F5F1E8]">
            Privacy Policy
          </h1>
          <p className="pn-caption mt-3 text-[#BDB7AE]">
            Last updated: {new Date().getFullYear()}
          </p>

          <div className="pn-body mt-8 space-y-6 text-[#BDB7AE]">
            <section className="space-y-2">
              <h2 className="pn-subsection-title text-[#F5F1E8]">
                1. Information Collected
              </h2>
              <p>
                When you submit the contact inquiry form on this website, we
                collect the details you voluntarily provide: your full name,
                email address, organisation name (optional), area of interest,
                and message.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="pn-subsection-title text-[#F5F1E8]">
                2. How Information Is Used
              </h2>
              <p>
                Submitted inquiry details are used solely to respond to your
                business coaching, startup mentoring, strategic advisory, or
                speaking request. Your personal data is never sold or shared
                with third-party marketing lists.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="pn-subsection-title text-[#F5F1E8]">
                3. External Booking &amp; Links
              </h2>
              <p>
                Consultation scheduling via Topmate and external profile links
                (such as LinkedIn, YouTube, and Instagram) are governed by the
                respective privacy policies of those third-party platforms.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="pn-subsection-title text-[#F5F1E8]">
                4. Contact
              </h2>
              <p>
                For questions or requests regarding your inquiry information,
                contact{" "}
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="text-[#A78BFA] underline underline-offset-4"
                >
                  {SITE_CONFIG.email}
                </a>
                .
              </p>
            </section>
          </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
