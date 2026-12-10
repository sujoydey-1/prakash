import { INTRO_CONFIG } from "@/config/intro.config";

export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export interface SocialProfileItem {
  id: "linkedin" | "youtube" | "instagram";
  name: string;
  footerLabel: string;
  href: string;
  ariaLabel: string;
}

export const SOCIAL_PROFILES: readonly SocialProfileItem[] = [
  {
    id: "linkedin",
    name: "LinkedIn",
    footerLabel: "LinkedIn Profile",
    href: "https://www.linkedin.com/in/prakash-nimbalkar/",
    ariaLabel: "Open Prakash Nimbalkar's LinkedIn profile in a new tab",
  },
  {
    id: "youtube",
    name: "YouTube",
    footerLabel: "YouTube Channel",
    href: "https://www.youtube.com/@startupintellect",
    ariaLabel: "Open Prakash Nimbalkar's Startup Intellect YouTube channel in a new tab",
  },
  {
    id: "instagram",
    name: "Instagram",
    footerLabel: "Instagram",
    href: "https://www.instagram.com/nimbalprakash/",
    ariaLabel: "Open Prakash Nimbalkar's Instagram profile in a new tab",
  },
] as const;

export const SITE_CONFIG = {
  name: "Prakash Nimbalkar",
  shortName: "PN",
  title: "Prakash Nimbalkar | Business Coach & Startup Mentor",
  description:
    "Prakash Nimbalkar, business coach, startup mentor, strategic advisor and Certified Independent Director, with 25+ years of corporate experience.",
  ogTitle: "Prakash Nimbalkar | Business Coach & Startup Mentor",
  ogDescription:
    "Helping founders build revenue, strengthen growth strategies and scale sustainably.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://prakashnimbalkar.com").replace(/\/$/, ""),
  locale: "en_IN",
  location: "Bengaluru, India",
  email: "prakashnimbal@gmail.com",
  lastUpdated: "2026-12-10",
  links: {
    topmate: "https://topmate.io/prakash_nimbalkar/",
    linkedin: SOCIAL_PROFILES[0].href,
    youtube: SOCIAL_PROFILES[1].href,
    instagram: SOCIAL_PROFILES[2].href,
  },
  seoKeywords: [
    "Startup Strategy",
    "Founder Advisory",
    "Business Coaching",
    "Go-To-Market Strategy",
    "Customer Acquisition Strategy",
    "Marketing Strategy",
    "Brand Development",
    "Channel Development",
    "Sales Strategy",
    "Business Diversification",
    "Entrepreneurship Education",
    "Corporate Leadership",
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
