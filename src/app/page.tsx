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

export default function HomePage() {
  return (
    <>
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
