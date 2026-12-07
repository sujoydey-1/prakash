export interface Testimonial {
  id: string;
  quote: string;
  authorName: string;
  authorRole: string;
  organisation: string;
  category:
    | "Startup Founder"
    | "Corporate Professional"
    | "Academic Leader"
    | "Ecosystem Partner";
  approved: boolean;
}

export const TESTIMONIALS_HEADER = {
  label: "PERSPECTIVES",
  heading: "Perspectives From People I've Worked With.",
} as const;

/**
 * Kept empty in production until authentic, approved recommendations
 * from founders, corporate peers, academic leaders, or ecosystem partners
 * are supplied. Do not add fictional entries.
 */
export const TESTIMONIALS: Testimonial[] = [];

export const PUBLISHED_TESTIMONIALS = TESTIMONIALS.filter((t) => t.approved);
