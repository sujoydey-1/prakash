export interface JourneyEntry {
  id: string;
  eyebrow: string;
  iconName: "Globe" | "Building2" | "Compass";
  /** Canonical period preserved in underlying data; not displayed in the 3-card editorial view */
  period: string;
  title: string;
  description: string;
  organisations: {
    name: string;
    context: string;
  }[];
}

export const JOURNEY_HEADER = {
  label: "PROFESSIONAL JOURNEY",
  heading: "A Journey of Leadership, Learning and Impact.",
  subheading:
    "From international marketing experience and corporate leadership to founder mentorship and entrepreneurial development.",
} as const;

export const JOURNEY_ENTRIES: JourneyEntry[] = [
  {
    id: "early-career",
    eyebrow: "THE FOUNDATION",
    iconName: "Globe",
    period: "1996 – 2000",
    title: "Building the Foundation in the Middle East.",
    description:
      "Built a strong foundation in advertising, marketing and brand communication through his experience at Best Advertising in the Middle East, working on advertising initiatives for leading brands including Bombay Dyeing, Allen Solly and Peter England.",
    organisations: [
      {
        name: "Bombay Dyeing",
        context:
          "Bombay Dyeing — Brand advertising initiatives at Best Advertising",
      },
      {
        name: "Allen Solly",
        context:
          "Allen Solly — Brand advertising initiatives at Best Advertising",
      },
      {
        name: "Peter England",
        context:
          "Peter England — Brand advertising initiatives at Best Advertising",
      },
    ],
  },
  {
    id: "corporate-leadership",
    eyebrow: "CORPORATE LEADERSHIP",
    iconName: "Building2",
    period: "2008 – 2017",
    title: "Corporate Leadership & Business Growth.",
    description:
      "Contributed to corporate marketing, brand development, nationwide distribution expansion and channel capability building, including supporting Geberit's launch and market development in India.",
    organisations: [
      {
        name: "Geberit India",
        context: "Geberit India — Market development, India launch support & national distribution",
      },
      {
        name: "Ador Fontech",
        context: "Ador Fontech — Marketing & channel sales training",
      },
      {
        name: "iSteel Forever",
        context: "iSteel Forever — Corporate & brand association",
      },
    ],
  },
  {
    id: "entrepreneurship-ecosystem",
    eyebrow: "ENTREPRENEURSHIP & ADVISORY",
    iconName: "Compass",
    period: "2017 – Present",
    title: "Empowering Founders. Building Businesses.",
    description:
      "Bringing corporate experience into founder coaching, business strategy, go-to-market advisory and entrepreneurship ecosystem development.",
    organisations: [
      {
        name: "Wadhwani Foundation",
        context: "Wadhwani Foundation — Startup mentorship & venture development",
      },
      {
        name: "NASSCOM",
        context: "nasscom startups — Startup mentoring & ecosystem advisory",
      },
      {
        name: "MeitY",
        context: "MeitY — Startup Hub mentoring & ecosystem programmes",
      },
      {
        name: "Steinbeis Global Technology Accelerator",
        context: "Steinbeis Global Technology Accelerator — Innovation & accelerator advisory",
      },
    ],
  },
];

export interface ProfessionalCredential {
  organisation: string;
  shortName: string;
  roleTitle: string;
  duration: string;
  location: string;
  description: string;
  referenceUrl: string;
}

export const PROFESSIONAL_CREDENTIALS: ProfessionalCredential[] = [
  {
    organisation: "Indian Institute of Corporate Affairs",
    shortName: "IICA",
    roleTitle: "Certified Independent Director · Databank Member",
    duration: "July 2026 – Present",
    location: "Bengaluru, Karnataka, India",
    description:
      "Empanelled member of the Independent Directors Databank (IICA), certified and eligible to serve as an Independent Director or Non-Executive Director (NED).",
    referenceUrl: "https://www.linkedin.com/school/13348212/",
  },
];
