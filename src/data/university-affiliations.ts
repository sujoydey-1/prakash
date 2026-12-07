export interface UniversityAffiliation {
  name: string;
  location: string;
}

export const UNIVERSITY_AFFILIATIONS_HEADER = {
  sectionName: "University & Institute Affiliations",
  label: "ACADEMIC & INSTITUTIONAL ENGAGEMENT",
  heading: "Bridging Academia & Industry.",
  description:
    "Sharing real-world business experience with the next generation of leaders and entrepreneurs through academic and institutional engagement.",
  credibilityLine: "6 Academic & Institutional Affiliations",
} as const;

export const UNIVERSITY_AFFILIATIONS: readonly UniversityAffiliation[] = [
  {
    name: "Mount Carmel College",
    location: "Bengaluru, Karnataka",
  },
  {
    name: "Ramaiah Institute of Management",
    location: "Bengaluru, Karnataka",
  },
  {
    name: "CMS Business School",
    location: "Bengaluru, Karnataka",
  },
  {
    name: "Alliance University",
    location: "Bengaluru, Karnataka",
  },
  {
    name: "MBA ESG",
    location: "",
  },
  {
    name: "University of Kashmir",
    location: "Srinagar, Jammu and Kashmir",
  },
] as const;
