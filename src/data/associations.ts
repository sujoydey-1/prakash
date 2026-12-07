export type AssociationCategory =
  | "Corporate Leadership"
  | "Startup & Ecosystem Mentorship"
  | "Academic & Institutional";

export interface Association {
  name: string;
  relationship: string;
  category: AssociationCategory;
}

export const ASSOCIATIONS_HEADER = {
  label: "PROFESSIONAL ASSOCIATIONS",
  heading: "Across Industry, Innovation and Entrepreneurship.",
  disclaimer:
    "Organisations listed reflect verified employment history, ecosystem mentorship, incubation coaching, and institutional affiliations — not commercial client endorsements.",
} as const;

export const ASSOCIATIONS: Association[] = [
  {
    name: "Geberit India",
    relationship: "Previous Corporate Leadership",
    category: "Corporate Leadership",
  },
  {
    name: "Ador Fontech",
    relationship: "Previous Marketing & Channel Leadership",
    category: "Corporate Leadership",
  },
  {
    name: "Best Advertising",
    relationship: "Foundational Regional & Marketing Leadership",
    category: "Corporate Leadership",
  },
  {
    name: "PW Institute of Innovation",
    relationship: "Entrepreneurship Initiatives Leadership",
    category: "Academic & Institutional",
  },
  {
    name: "Physics Wallah",
    relationship: "Entrepreneurship & Innovation Ecosystem",
    category: "Academic & Institutional",
  },
  {
    name: "AIC-IIIT Kottayam",
    relationship: "Incubator Mentorship Affiliation",
    category: "Academic & Institutional",
  },
  {
    name: "Wadhwani Foundation",
    relationship: "Startup Mentorship & Ecosystem Affiliation",
    category: "Startup & Ecosystem Mentorship",
  },
  {
    name: "NASSCOM",
    relationship: "Startup Mentorship Affiliation",
    category: "Startup & Ecosystem Mentorship",
  },
  {
    name: "MeitY",
    relationship: "Startup Ecosystem & Advisory Affiliation",
    category: "Startup & Ecosystem Mentorship",
  },
  {
    name: "C-CAMP",
    relationship: "Biotech & Deep-Tech Startup Mentorship",
    category: "Startup & Ecosystem Mentorship",
  },
  {
    name: "UnLtd India",
    relationship: "Social Enterprise Incubation Coach",
    category: "Startup & Ecosystem Mentorship",
  },
  {
    name: "Steinbeis Global Technology Accelerator",
    relationship: "Innovation & Accelerator Advisory",
    category: "Startup & Ecosystem Mentorship",
  },
  {
    name: "TiE Bangalore",
    relationship: "Startup Ecosystem & Founder Mentorship Network",
    category: "Startup & Ecosystem Mentorship",
  },
  {
    name: "iTNT Hub",
    relationship: "Innovation Ecosystem Mentorship Affiliation",
    category: "Startup & Ecosystem Mentorship",
  },
];
