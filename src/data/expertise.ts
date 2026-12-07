export interface ExpertiseArea {
  id: string;
  number: string;
  title: string;
  summary: string;
  services: string[];
  contactCategory:
    | "Startup Strategy"
    | "Go-To-Market Strategy"
    | "Marketing & Branding"
    | "Founder Advisory"
    | "SME & Business Growth";
  iconName:
    | "Compass"
    | "Target"
    | "Megaphone"
    | "Users"
    | "TrendingUp";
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
      "Helping founders build strong business foundations and identify sustainable growth opportunities.",
    services: [
      "Business Model Validation",
      "Revenue Model Design",
      "Market Entry Strategy",
      "Competitive Positioning",
      "Growth Planning",
    ],
    contactCategory: "Startup Strategy",
    iconName: "Compass",
  },
  {
    id: "go-to-market-strategy",
    number: "02",
    title: "Go-To-Market Strategy",
    summary:
      "Helping businesses identify the right customers, build effective acquisition strategies and create repeatable sales processes.",
    services: [
      "Customer Discovery",
      "Target Market Selection",
      "Pricing Strategy",
      "Sales Funnel Design",
      "Lead Generation Framework",
      "Customer Acquisition Planning",
    ],
    contactCategory: "Go-To-Market Strategy",
    iconName: "Target",
  },
  {
    id: "marketing-and-branding",
    number: "03",
    title: "Marketing & Branding",
    summary:
      "Helping businesses establish clear market positioning and develop effective marketing strategies.",
    services: [
      "Brand Positioning",
      "Marketing Strategy",
      "Content Strategy",
      "Digital Marketing Direction",
      "Founder Personal Branding",
      "Channel Marketing",
    ],
    contactCategory: "Marketing & Branding",
    iconName: "Megaphone",
  },
  {
    id: "founder-advisory",
    number: "04",
    title: "Founder Advisory",
    summary:
      "Providing strategic guidance, leadership development and execution support to founders.",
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
    number: "05",
    title: "SMEs & Growing Businesses",
    summary:
      "Supporting established and growing businesses in developing scalable strategies for expansion and revenue growth.",
    services: [
      "Business Expansion Strategy",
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
