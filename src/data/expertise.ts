export interface ExpertiseArea {
  id: string;
  number: string;
  title: string;
  summary: string;
  services: string[];
  /**
   * Maps each Expertise card to the canonical Area of Interest dropdown option in #contact.
   * Merged category "Go-To-Market, Marketing & Branding" maps to "Go-To-Market Strategy"
   * while preserving all 6 original Contact form dropdown options.
   */
  contactCategory:
    | "Startup Strategy"
    | "Go-To-Market Strategy"
    | "Marketing & Branding"
    | "Founder Advisory"
    | "SME & Business Growth";
  iconName: "Compass" | "Target" | "Users" | "TrendingUp";
}

export const EXPERTISE_HEADER = {
  label: "EXPERTISE & SERVICES",
  heading: "Practical Strategies. Sustainable Growth.",
  subheading:
    "Execution-focused guidance for founders, entrepreneurs and growing businesses at every stage of their journey.",
} as const;

export const EXPERTISE_AREAS: ExpertiseArea[] = [
  {
    id: "startup-strategy",
    number: "01",
    title: "Startup Strategy",
    summary:
      "Helping founders build strong business foundations, validate opportunities and develop sustainable growth strategies.",
    services: [
      "Business Model Validation",
      "Revenue Model Design",
      "Market Entry Strategy",
      "Competition Analysis",
      "Growth Planning",
    ],
    contactCategory: "Startup Strategy",
    iconName: "Compass",
  },
  {
    id: "go-to-market-marketing-branding",
    number: "02",
    title: "Go-To-Market, Marketing & Branding",
    summary:
      "Helping businesses identify the right customers, establish effective market positioning, develop acquisition strategies and build scalable sales and marketing systems.",
    services: [
      "Customer Discovery",
      "Target Market Selection",
      "Pricing Strategy",
      "Sales Funnel Design",
      "Lead Generation Framework",
      "Customer Acquisition Strategy",
      "Brand Positioning",
      "Marketing Strategy",
      "Content Strategy",
      "Digital Marketing Direction",
      "Founder Personal Branding",
      "Channel Development",
    ],
    contactCategory: "Go-To-Market Strategy",
    iconName: "Target",
  },
  {
    id: "founder-advisory",
    number: "03",
    title: "Founder Advisory",
    summary:
      "Supporting entrepreneurs in strategic decision-making, leadership development and effective business execution.",
    services: [
      "Strategic Decision Making",
      "Growth Challenges",
      "Team Building",
      "Leadership Coaching",
      "Startup Roadmap Planning",
      "Accountability & Execution Reviews",
    ],
    contactCategory: "Founder Advisory",
    iconName: "Users",
  },
  {
    id: "smes-and-growing-businesses",
    number: "04",
    title: "SMEs & Growing Businesses",
    summary:
      "Helping established and growing businesses explore new opportunities, diversify their operations, strengthen distribution networks and achieve sustainable revenue growth.",
    services: [
      "Business Expansion Strategy",
      "Business Diversification Strategy",
      "Channel Development",
      "Dealer & Partner Network Growth",
      "Marketing Transformation",
      "Revenue Growth Initiatives",
      "Strategic Planning Workshops",
    ],
    contactCategory: "SME & Business Growth",
    iconName: "TrendingUp",
  },
];
