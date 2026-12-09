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
import { SITE_CONFIG } from "@/data/site-config";

export default function HomePage() {
  const origin = SITE_CONFIG.url.replace(/\/$/, "");
  const homePageJsonLd = {
    "@context": "https://schema.org",
    "@type": ["ProfilePage", "WebPage"],
    "@id": `${origin}/#profilepage`,
    url: `${origin}/`,
    name: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    inLanguage: "en-IN",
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
      width: 2880,
      height: 3600,
    },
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
