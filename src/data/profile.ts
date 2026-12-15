export const HERO_CONTENT = {
  label: "STRATEGY · LEADERSHIP · GROWTH",
  name: "Prakash Nimbalkar",
  designation: "Business Coach · Startup Mentor · Strategic Advisor",
  credential: "Certified Independent Director",
  credentialLogo: {
    src: "/logos/iica.webp",
    alt: "Indian Institute of Corporate Affairs (IICA) official logo",
  },
  headlineLine1: "Building Businesses.",
  headlineLine2: "Empowering Founders.",
  headlineLine3: "Creating Impact.",
  description:
    "Transforming corporate experience into actionable strategies for customer acquisition, revenue growth and sustainable business expansion.",
  primaryCta: {
    label: "Book a Strategy Call",
    href: "https://topmate.io/prakash_nimbalkar/",
  },
  secondaryCta: {
    label: "Explore My Expertise",
    href: "#expertise",
  },
  portrait: {
    src: "/images/hero/prakash-hero-executive.webp",
    alt: "Prakash Nimbalkar — Business Coach, Startup Mentor, Strategic Advisor and Certified Independent Director in a black suit in an executive office",
    caption: "Executive Advisory",
  },
  stats: [
    { value: "1,000+", label: "Startups Mentored" },
    { value: "25+", label: "Years of Corporate Experience" },
    { value: "10+", label: "Years in the Startup Ecosystem" },
  ],
} as const;

export const CHALLENGES_CONTENT = {
  label: "FOUNDER CHALLENGES",
  heading: "Great Ideas Need Great Execution.",
  subheading:
    "Building a business requires more than a promising idea. Sustainable growth depends on finding the right customers, creating effective strategies and executing consistently.",
  items: [
    {
      number: "01",
      title: "Finding the right customers",
      icon: "Users" as const,
    },
    {
      number: "02",
      title: "Positioning products effectively",
      icon: "Target" as const,
    },
    {
      number: "03",
      title: "Creating a scalable GTM strategy",
      icon: "Compass" as const,
    },
    {
      number: "04",
      title: "Building a repeatable sales process",
      icon: "Repeat" as const,
    },
    {
      number: "05",
      title: "Generating sustainable revenue",
      icon: "TrendingUp" as const,
    },
    {
      number: "06",
      title: "Converting early traction into growth",
      icon: "BarChart3" as const,
    },
  ],
} as const;

export const ABOUT_CONTENT = {
  label: "MEET YOUR STRATEGIC ADVISOR",
  heading: "Corporate Experience.\nEntrepreneurial Thinking.",
  paragraphs: [
    "With more than 25 years of corporate experience and over a decade in the startup ecosystem, I help founders transform business ideas into practical growth strategies.",
    "Having mentored more than 1,000 startups, my approach combines market-tested corporate execution with founder-focused guidance. I am also a Certified Independent Director and a member of the Independent Directors Databank maintained by the Indian Institute of Corporate Affairs.",
    "My focus is simple: helping businesses find the right customers, build repeatable sales processes and create sustainable revenue.",
  ],
  signature: "Prakash Nimbalkar",
  cta: {
    label: "Explore My Professional Journey",
    href: "#journey",
  },
  image: {
    src: "/images/about/prakash-about-library.webp",
    alt: "Prakash Nimbalkar holding an open book in an executive study library setting",
    caption:
      "Combining 25+ years of corporate leadership with structured founder mentoring.",
  },
} as const;
