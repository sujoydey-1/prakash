export interface MomentItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  description: string;
  featured?: boolean;
  objectPosition?: string;
}

export const MOMENTS_HEADER = {
  label: "MOMENTS & MILESTONES",
  heading: "Leadership Beyond the Boardroom.",
  subheading:
    "A glimpse into founder conversations, entrepreneurial learning, industry engagements and knowledge-sharing experiences.",
} as const;

/**
 * Curated executive photography showcase.
 * Zero filters, zero duplicate poses, zero unverified affiliations.
 */
export const MOMENTS: MomentItem[] = [
  // Featured Editorial Row (2 Cards — 16:10)
  {
    id: "founder-engagement-mentoring",
    src: "/images/gallery/founder-engagement-mentoring.webp",
    alt: "Prakash Nimbalkar engaging with young student innovators and founders while reviewing a hardware prototype",
    title: "Founder Engagement & Mentoring",
    description:
      "Hands-on mentoring conversations helping early-stage founders connect product ideas with real customer needs.",
    featured: true,
    objectPosition: "object-[50%_20%]",
  },
  {
    id: "entrepreneurship-education",
    src: "/images/gallery/entrepreneurship-education.webp",
    alt: "Prakash Nimbalkar leading an entrepreneurship case study classroom session on startup investment evaluation",
    title: "Entrepreneurship Education",
    description:
      "Connecting academic learning with practical business thinking and entrepreneurial execution.",
    featured: true,
    objectPosition: "object-[50%_20%]",
  },

  // Balanced Secondary Editorial Rows (6 Cards — 4:3)
  {
    id: "workshops-masterclasses",
    src: "/images/gallery/workshops-masterclasses.webp",
    alt: "Prakash Nimbalkar facilitating a Startup Foundations workshop on validating ideas and business models",
    title: "Workshops & Masterclasses",
    description:
      "Facilitating practical sessions on problem discovery, idea validation and repeatable go-to-market strategy.",
    objectPosition: "object-[50%_25%]",
  },
  {
    id: "speaking-knowledge-sharing",
    src: "/images/gallery/speaking-knowledge-sharing.webp",
    alt: "Prakash Nimbalkar speaking with a microphone on stage while addressing an audience of founders",
    title: "Speaking & Knowledge Sharing",
    description:
      "Sharing actionable lessons from corporate leadership, customer acquisition and business expansion.",
    objectPosition: "object-[50%_18%]",
  },
  {
    id: "industry-ecosystem-engagement",
    src: "/images/gallery/industry-ecosystem-engagement.webp",
    alt: "Prakash Nimbalkar wearing a Startup Mentor pass at an industry and technology summit",
    title: "Industry & Ecosystem Engagement",
    description:
      "Participating in startup summits and founder mentoring dialogues across India's entrepreneurship ecosystem.",
    objectPosition: "object-[50%_20%]",
  },
  {
    id: "innovation-entrepreneurial-development",
    src: "/images/gallery/innovation-entrepreneurial-development.webp",
    alt: "Prakash Nimbalkar discussing an innovation workbench prototype closely with young builders",
    title: "Innovation & Entrepreneurial Development",
    description:
      "Supporting emerging student teams as they move from early hardware concepts to structured validation.",
    objectPosition: "object-[50%_20%]",
  },
  {
    id: "founder-auditorium-stage",
    src: "/images/gallery/founder-auditorium-stage.webp",
    alt: "Prakash Nimbalkar delivering a keynote presentation on stage during a founder community session",
    title: "Leadership & Keynote Dialogues",
    description:
      "Addressing founder cohorts on building resilient customer pipelines and disciplined commercial execution.",
    objectPosition: "object-[50%_22%]",
  },
  {
    id: "strategic-advisory",
    src: "/images/gallery/strategic-advisory.webp",
    alt: "Prakash Nimbalkar holding a business phone conversation in an executive workspace",
    title: "Strategic Advisory",
    description:
      "Partnering with founders and SME leaders on market positioning, sales repeatability and sustainable growth.",
    objectPosition: "object-[50%_18%]",
  },
];
