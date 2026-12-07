import { INTRO_CONFIG } from "@/config/intro.config";

export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export const SITE_CONFIG = {
  name: "Prakash Nimbalkar",
  shortName: "PN",
  title: "Prakash Nimbalkar | Business Coach, Startup Mentor & GTM Advisor",
  description:
    "Prakash Nimbalkar is a business coach, startup mentor and strategic advisor with over 25 years of corporate experience and more than 1,000 startups mentored, helping founders acquire customers, develop go-to-market strategies and build sustainable revenue.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://prakashnimbalkar.com",
  locale: "en_IN",
  location: "Bengaluru, India",
  email: "prakashnimbal@gmail.com",
  links: {
    topmate: "https://topmate.io/prakash_nimbalkar/",
    linkedin: "https://www.linkedin.com/in/prakash-nimbalkar/",
  },
  seoKeywords: [
    "Prakash Nimbalkar",
    "Prakash Nimbalkar Business Coach",
    "Startup Mentor",
    "Go-To-Market Strategy Consultant",
    "Founder Advisor",
    "Business Growth Consultant",
    "Startup Revenue Strategy",
    "SME Business Growth",
    "Customer Acquisition Strategy",
  ],
  /**
   * Feature flags for sections that require verified/approved content
   * before appearing in production.
   */
  features: {
    showVerificationNotesInDev: false,
    enableAnalytics: Boolean(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID),
    gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "",
    intro: INTRO_CONFIG,
  },
} as const;

export const BASE_NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/#home", id: "home" },
  { label: "About", href: "/#about", id: "about" },
  { label: "Expertise", href: "/#expertise", id: "expertise" },
  { label: "Impact", href: "/#impact", id: "impact" },
  { label: "Journey", href: "/#journey", id: "journey" },
  { label: "Contact", href: "/#contact", id: "contact" },
];
