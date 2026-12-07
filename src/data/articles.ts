export interface Article {
  slug: string;
  title: string;
  category:
    | "Business Strategy"
    | "Startup Mentoring"
    | "Entrepreneurship"
    | "Leadership"
    | "Go-to-Market Strategy"
    | "Marketing & Brand Development";
  excerpt: string;
  publishedAt: string;
  readTime: string;
  sourceNote?: string;
  content: string[];
  approved: boolean;
}

export const INSIGHTS_HEADER = {
  label: "INSIGHTS AND THOUGHT LEADERSHIP",
  heading: "Ideas, Insights and Perspectives.",
  subheading:
    "Reflections on business strategy, go-to-market execution, startup mentorship, and corporate leadership.",
} as const;

/**
 * Proposed editorial roadmap topics (for internal reference only — not published):
 * - Why Businesses Need Strategy Before Scale
 * - From Business Idea to Market Validation
 * - Building an Effective Go-to-Market Strategy
 * - Lessons From 25 Years of Corporate Leadership
 * - Building Brands That Customers Trust
 * - Common Mistakes Early-Stage Founders Make
 *
 * Per editorial policy, the Insights section remains hidden until at least
 * one approved article written or authorized by Prakash Nimbalkar is added.
 */
export const ARTICLES: Article[] = [];

export const PUBLISHED_ARTICLES = ARTICLES.filter((a) => a.approved);
