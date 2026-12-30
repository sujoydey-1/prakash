import { EXPERTISE_AREAS } from "@/data/expertise";
import { PUBLISHED_LEADERSHIP_CONTRIBUTIONS } from "@/data/impact";
import { JOURNEY_ENTRIES, PROFESSIONAL_CREDENTIALS } from "@/data/journey";
import { ABOUT_CONTENT, HERO_CONTENT } from "@/data/profile";
import { SITE_CONFIG } from "@/data/site-config";
import { UNIVERSITY_AFFILIATIONS } from "@/data/university-affiliations";

export const dynamic = "force-static";

export function GET() {
  const origin = SITE_CONFIG.url.replace(/\/$/, "");
  const credential = PROFESSIONAL_CREDENTIALS[0];

  const lines: string[] = [
    `# ${SITE_CONFIG.name}`,
    "",
    `> ${SITE_CONFIG.description}`,
    "",
    "## Canonical Resources",
    `- Official Website: ${origin}/`,
    `- Privacy Policy: ${origin}/privacy`,
    `- Sitemap (XML): ${origin}/sitemap.xml`,
    `- Sitemap (Text): ${origin}/sitemap.txt`,
    `- AI Profile Guide: ${origin}/llms.txt`,
    "",
    "## Key Profile Sections",
    `- Executive Introduction & Credentials: ${origin}/#home`,
    `- Ecosystem Associations: ${origin}/#ecosystem`,
    `- About Prakash Nimbalkar: ${origin}/#about`,
    `- Founder Challenges Addressed: ${origin}/#challenges`,
    `- Areas of Expertise & Services: ${origin}/#expertise`,
    `- Leadership in Action: ${origin}/#impact`,
    `- Professional Journey: ${origin}/#journey`,
    `- Academic & Institutional Affiliations: ${origin}/#university-affiliations`,
    `- Moments & Milestones: ${origin}/#moments`,
    `- Advisory Inquiries & Strategy Call: ${origin}/#contact`,
    "",
    "## Overview",
    ...ABOUT_CONTENT.paragraphs.map((paragraph) => `- ${paragraph}`),
    "",
    "## Career Highlights",
    ...HERO_CONTENT.stats.map((stat) => `- ${stat.value} ${stat.label}`),
    ...(credential
      ? [
          `- ${credential.roleTitle} — ${credential.organisation} (${credential.duration})`,
        ]
      : []),
    "",
    "## Advisory & Expertise Pillars",
    ...EXPERTISE_AREAS.flatMap((area) => [
      `### ${area.title}`,
      `${area.summary}`,
      `Services: ${area.services.join(", ")}.`,
      "",
    ]),
    "## Selected Leadership & Ecosystem Contributions",
    ...PUBLISHED_LEADERSHIP_CONTRIBUTIONS.map(
      (item) => `- ${item.organisation} (${item.roleTitle}): ${item.narrative}`
    ),
    "",
    "## Professional Journey",
    ...JOURNEY_ENTRIES.map(
      (entry) =>
        `- ${entry.eyebrow} — ${entry.title}: ${entry.description} (${entry.organisations.map((org) => org.name).join(", ")})`
    ),
    "",
    "## Academic & Institutional Affiliations",
    ...UNIVERSITY_AFFILIATIONS.map((inst) => `- ${inst.name}`),
    "",
    "## Official Profiles & Consultation",
    `- Book a Strategy Call (Topmate): ${SITE_CONFIG.links.topmate}`,
    `- LinkedIn: ${SITE_CONFIG.links.linkedin}`,
    `- YouTube: ${SITE_CONFIG.links.youtube}`,
    `- Instagram: ${SITE_CONFIG.links.instagram}`,
    `- Direct Email: ${SITE_CONFIG.email}`,
    `- Location: ${SITE_CONFIG.location}`,
    "",
  ];

  return new Response(lines.join("\n"), {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
