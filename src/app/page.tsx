import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/hero/HeroSection";
import { EcosystemSection } from "@/components/sections/EcosystemSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ChallengesSection } from "@/components/sections/ChallengesSection";
import { ExpertiseSection } from "@/components/sections/ExpertiseSection";
import { ImpactSection } from "@/components/sections/ImpactSection";
import { JourneySection } from "@/components/sections/JourneySection";
import { UniversityAffiliationsSection } from "@/components/sections/UniversityAffiliationsSection";
import { MomentsSection } from "@/components/sections/MomentsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { InsightsSection } from "@/components/sections/InsightsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { EXPERTISE_AREAS } from "@/data/expertise";
import { SITE_CONFIG } from "@/data/site-config";

export default function HomePage() {
  const origin = SITE_CONFIG.url.replace(/\/$/, "");
  const homePageJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["ProfilePage", "WebPage"],
        "@id": `${origin}/#profilepage`,
        url: `${origin}/`,
        name: SITE_CONFIG.title,
        description: SITE_CONFIG.description,
        inLanguage: "en-IN",
        dateModified: SITE_CONFIG.lastUpdated,
        isPartOf: {
          "@id": `${origin}/#website`,
        },
        mainEntity: {
          "@id": `${origin}/#person`,
        },
        about: {
          "@id": `${origin}/#person`,
        },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${origin}/images/hero/prakash-hero-executive.webp`,
          width: 768,
          height: 960,
        },
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["#home h1", "#about-advisor-heading", "#expertise"],
        },
      },
      {
        "@type": "ProfessionalService",
        "@id": `${origin}/#advisory-services`,
        name: `${SITE_CONFIG.name} Advisory Services`,
        url: `${origin}/#expertise`,
        description:
          "Execution-focused startup mentoring, go-to-market strategy, founder advisory, and SME growth consulting in India.",
        provider: {
          "@id": `${origin}/#person`,
        },
        areaServed: [
          { "@type": "City", name: "Bengaluru" },
          { "@type": "Country", name: "India" },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Advisory & Mentoring Services",
          itemListElement: EXPERTISE_AREAS.map((area) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: area.title,
              description: `${area.summary} Key focus areas: ${area.services.join(", ")}.`,
              serviceType: area.title,
              provider: {
                "@id": `${origin}/#person`,
              },
            },
          })),
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homePageJsonLd) }}
      />
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <EcosystemSection />
        <AboutSection />
        <ChallengesSection />
        <ExpertiseSection />
        <ImpactSection />
        <JourneySection />
        <UniversityAffiliationsSection />
        <MomentsSection />
        <TestimonialsSection />
        <InsightsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
