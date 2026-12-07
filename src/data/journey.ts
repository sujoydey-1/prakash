export interface JourneyChapter {
  id: string;
  chapter: string;
  period: string;
  title: string;
  subtitle: string;
  summary: string;
  organisations: {
    name: string;
    context: string;
    concurrent?: boolean;
  }[];
  highlights: string[];
  isConcurrentPhase?: boolean;
}

export const JOURNEY_HEADER = {
  label: "PROFESSIONAL JOURNEY",
  heading: "A Journey of Leadership, Learning and Impact.",
  subheading:
    "Spanning foundational marketing, over 25 years of corporate brand and distribution leadership, more than 10 years mentoring 1,000+ startups, and multi-campus entrepreneurship education.",
} as const;

export const JOURNEY_CHAPTERS: JourneyChapter[] = [
  {
    id: "chapter-01",
    chapter: "Chapter 01",
    period: "1996 – 2007",
    title: "Building the Foundation",
    subtitle: "Best Advertising",
    summary:
      "Regional leadership, advertising, marketing and business development — laying the commercial and brand-building groundwork across competitive markets.",
    organisations: [
      {
        name: "Best Advertising",
        context: "Advertising, client strategy & regional leadership",
      },
    ],
    highlights: [
      "Built foundational discipline across brand communication and commercial growth",
      "Led regional marketing and client business development engagements",
      "Developed cross-industry perspective on customer acquisition and market execution",
    ],
  },
  {
    id: "chapter-02",
    chapter: "Chapter 02",
    period: "2008 – 2017",
    title: "Corporate Leadership and Business Growth",
    subtitle: "Geberit India and Ador Fontech",
    summary:
      "Marketing leadership, distribution expansion, brand development, training and channel transformation at national scale.",
    organisations: [
      {
        name: "Geberit India",
        context: "Marketing leadership & national market development",
      },
      {
        name: "Ador Fontech",
        context: "Marketing enablement & channel leadership",
      },
    ],
    highlights: [
      "Scaled B2B brand positioning, trade marketing and commercial discipline across regional markets",
      "Translated early advertising grounding into enterprise market and distribution leadership",
      "Built structured partner enablement and field sales alignment across national networks",
    ],
  },
  {
    id: "chapter-03",
    chapter: "Chapter 03",
    period: "2017 Onwards",
    title: "Entrepreneurship and Startup Ecosystem",
    subtitle: "Concurrent Startup Mentorship & Ecosystem Advisory",
    summary:
      "Transitioned corporate leadership depth into founder coaching, startup mentorship, go-to-market advisory, and ecosystem building across concurrent engagements.",
    isConcurrentPhase: true,
    organisations: [
      {
        name: "Wadhwani Foundation",
        context: "Startup mentorship & founder development",
        concurrent: true,
      },
      {
        name: "NASSCOM",
        context: "Ecosystem mentoring & startup guidance",
        concurrent: true,
      },
      {
        name: "MeitY",
        context: "Startup Hub mentoring & venture advisory",
        concurrent: true,
      },
      {
        name: "Steinbeis Global Technology Accelerator",
        context: "Innovation & accelerator advisory",
        concurrent: true,
      },
    ],
    highlights: [
      "Mentored 1,000+ startups across incubators, accelerators and national entrepreneurship programmes",
      "Advised founders on customer discovery, positioning and commercially viable growth execution",
      "Worked concurrently across ecosystem institutions and early-stage venture initiatives",
    ],
  },
  {
    id: "chapter-04",
    chapter: "Chapter 04",
    period: "2025 Onwards",
    title: "Empowering the Next Generation",
    subtitle: "Concurrent Institutional & Incubation Engagements",
    summary:
      "Scaling entrepreneurship education across campuses while maintaining active incubation coaching and startup mentoring.",
    isConcurrentPhase: true,
    organisations: [
      {
        name: "PW Institute of Innovation",
        context: "Academic & ecosystem leadership in entrepreneurship",
        concurrent: true,
      },
      {
        name: "UnLtd India",
        context: "Social enterprise & founder incubation coaching",
        concurrent: true,
      },
      {
        name: "AIC-IIIT Kottayam",
        context: "Incubator mentorship & venture guidance",
        concurrent: true,
      },
    ],
    highlights: [
      "Embedding entrepreneurial thinking and founder readiness into academic institutions",
      "Supporting social and technology founders concurrently with incubation partners",
      "Bridging student innovation pipelines with market-tested validation and advisory frameworks",
    ],
  },
];
