export type MomentCategory =
  | "All"
  | "Startup Mentoring"
  | "Workshops"
  | "Ecosystem Events";

export interface MomentItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  category: Exclude<MomentCategory, "All">;
  aspectClass: string;
  objectPosition?: string;
}

export const MOMENTS_HEADER = {
  label: "MOMENTS AND MILESTONES",
  heading: "Sharing Knowledge. Inspiring Entrepreneurs.",
  subheading:
    "Authentic moments from founder mentoring sessions, entrepreneurship workshops, and technology ecosystem summits.",
} as const;

/**
 * Only authentic photographs supplied or approved by Prakash Nimbalkar
 * are included here. No stock photography is used.
 */
export const MOMENTS: MomentItem[] = [
  {
    id: "classroom-mentoring",
    src: "/images/prakash-mentoring-session.webp",
    alt: "Prakash Nimbalkar engaging directly with aspiring founders during an interactive mentoring session",
    title: "Founder Mentoring Session",
    caption:
      "Interactive mentoring guiding founders through problem framing and venture readiness.",
    category: "Startup Mentoring",
    aspectClass: "aspect-[4/3]",
    objectPosition: "object-[50%_58%]",
  },
  {
    id: "executive-keynote-dialogue",
    src: "/images/prakash-stage-keynote.webp",
    alt: "Prakash Nimbalkar addressing founders and institutional cohorts during a keynote dialogue",
    title: "Keynote & Founder Dialogue",
    caption:
      "Sharing practical frameworks on customer acquisition and disciplined business execution.",
    category: "Workshops",
    aspectClass: "aspect-[4/3]",
    objectPosition: "object-[50%_20%]",
  },
  {
    id: "startup-foundations-workshop",
    src: "/images/prakash-startup-foundations.webp",
    alt: "Prakash Nimbalkar presenting Startup Foundations: From Problem to Validating Your Idea",
    title: "Startup Foundations Workshop",
    caption:
      "Facilitating practical sessions on idea validation and viable business models.",
    category: "Workshops",
    aspectClass: "aspect-[4/3]",
    objectPosition: "object-[50%_52%]",
  },
  {
    id: "bengaluru-tech-summit-mentor",
    src: "/images/prakash-tech-summit.webp",
    alt: "Prakash Nimbalkar serving as Startup Mentor at Bengaluru Tech Summit",
    title: "Bengaluru Tech Summit — Mentor",
    caption:
      "Representing startup mentorship and ecosystem advisory at Bengaluru Tech Summit.",
    category: "Ecosystem Events",
    aspectClass: "aspect-[4/3]",
    objectPosition: "object-[50%_30%]",
  },
];
