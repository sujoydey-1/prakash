export interface LeadershipMetric {
  value: string;
  label: string;
  sublabel?: string;
}

export interface LeadershipContribution {
  slug: string;
  organisation: string;
  roleTitle: string;
  headline: string;
  narrative: string;
  highlights: string[];
  metrics: LeadershipMetric[];
  logo?: {
    src: string;
    alt: string;
    surface: "light" | "dark";
  };
  image?: {
    src: string;
    alt: string;
    objectPosition?: string;
  };
  focusTag: string;
  published: boolean;
}

export const LEADERSHIP_HEADER = {
  label: "EXPERIENCE · LEADERSHIP · IMPACT",
  heading: "Leadership in Action.",
  subheading:
    "A journey of building businesses, developing markets, strengthening organisations and empowering the next generation of entrepreneurs.",
} as const;

export const LEADERSHIP_CONTRIBUTIONS: LeadershipContribution[] = [
  {
    slug: "geberit-india",
    organisation: "Geberit India",
    roleTitle: "Corporate Marketing & Business Development",
    headline: "Supporting Geberit's Entry into the Indian Market.",
    narrative:
      "Supported Geberit's launch in India through strategic marketing, brand development, channel expansion and distribution network development, contributing to the company's market presence and business growth.",
    highlights: [
      "Support for Geberit's launch in India.",
      "Nationwide distribution network of 350+ dealers.",
      "Strategic marketing and brand development.",
      "Channel development and market expansion.",
    ],
    metrics: [
      {
        value: "350+",
        label: "Dealers Across India",
        sublabel: "National distribution footprint",
      },
      {
        value: "India Market Entry",
        label: "Launch & Business Development Support",
      },
    ],
    logo: {
      src: "/logos/geberit-india.svg",
      alt: "Geberit India official logo",
      surface: "light",
    },
    focusTag: "Corporate Marketing & Business Development",
    published: true,
  },
  {
    slug: "ador-fontech",
    organisation: "Ador Fontech",
    roleTitle: "Sales & Channel Leadership",
    headline: "Strengthening Sales. Building Capabilities.",
    narrative:
      "Led marketing enablement and structured capability-building initiatives that strengthened channel execution, partner readiness and field alignment alongside sustained channel growth.",
    highlights: [
      "Supported channel transformation as channel sales share grew from 20% to 45% between 2013 and 2015.",
      "Conducted and enabled channel sales training programmes involving 500+ members across the ecosystem.",
    ],
    metrics: [
      {
        value: "20% → 45%",
        label: "Channel Sales Share (2013–2015)",
        sublabel: "Observed alongside broader channel initiatives",
      },
      {
        value: "500+ Members",
        label: "Channel Sales Training",
        sublabel: "Capability-building across partner teams",
      },
    ],
    logo: {
      src: "/logos/ador-fontech-historical.webp",
      alt: "Ador Fontech official logo",
      surface: "light",
    },
    focusTag: "Channel Transformation & Enablement",
    published: true,
  },
  {
    slug: "liftoff-program",
    organisation: "Liftoff Program",
    roleTitle: "Early-Stage Founder Development",
    headline: "Developing the Next Generation of Founders.",
    narrative:
      "Mentored early-stage entrepreneurs on business model clarity, market validation and go-to-market execution — helping founders convert raw ideas into disciplined, customer-ready ventures.",
    highlights: [
      "Guided early-stage teams across problem discovery, value proposition design and repeatable GTM strategy.",
      "Coached founders to validate real customer demand before scaling operations.",
    ],
    metrics: [
      {
        value: "600+",
        label: "Startups Mentored",
        sublabel: "Across 11 cohorts",
      },
      {
        value: "11 Cohorts",
        label: "Program Cohorts",
        sublabel: "Structured founder development",
      },
    ],
    image: {
      src: "/images/impact/founder-engagement-session.webp",
      alt: "Prakash Nimbalkar discussing venture validation and execution sheets during a founder engagement session",
      objectPosition: "50% 25%",
    },
    focusTag: "Founder Mentorship & Venture Readiness",
    published: true,
  },
  {
    slug: "pw-institute-of-innovation",
    organisation: "PW Institute of Innovation",
    roleTitle: "Entrepreneurship Education & Ecosystem Development",
    headline: "Building an Entrepreneurial Culture.",
    narrative:
      "Shaping campus entrepreneurship through institutional E-Cell development, structured venture competitions and hands-on founder mentoring — bridging academic learning with practical market execution.",
    highlights: [
      "Advancing entrepreneurship education, E-Cell initiatives and student startup pipelines across four campuses.",
      "Connecting emerging student founders with structured validation frameworks and industry perspective.",
    ],
    metrics: [
      {
        value: "4 Campuses",
        label: "Institutional Footprint",
        sublabel: "Multi-campus entrepreneurship ecosystem",
      },
      {
        value: "E-Cell & Ventures",
        label: "Ecosystem Initiatives",
        sublabel: "Competitions, workshops & mentoring",
      },
    ],
    logo: {
      src: "/logos/pw-institute-of-innovation.webp",
      alt: "PW Institute of Innovation official logo",
      surface: "light",
    },
    image: {
      src: "/images/impact/keynote-leadership-session.webp",
      alt: "Prakash Nimbalkar speaking with a microphone during an entrepreneurship and founder leadership keynote",
      objectPosition: "50% 25%",
    },
    focusTag: "Campus Innovation & E-Cells",
    published: true,
  },
  {
    slug: "investors-dilemma-draft",
    organisation: "Investor's Dilemma",
    roleTitle: "Unpublished Draft — Pending Role & Description Approval",
    headline: "Investor's Dilemma Initiative.",
    narrative:
      "Reserved unpublished draft pending accurate description and approval of Prakash Nimbalkar's specific role.",
    highlights: [],
    metrics: [],
    focusTag: "Pending Verification",
    published: false,
  },
];

export const PUBLISHED_LEADERSHIP_CONTRIBUTIONS = LEADERSHIP_CONTRIBUTIONS.filter(
  (item) => item.published
);
