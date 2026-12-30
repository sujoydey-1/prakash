import { getSitemapEntries } from "@/lib/sitemap-entries";

export const dynamic = "force-static";

export function GET() {
  const body = `${getSitemapEntries().map((entry) => entry.url).join("\n")}\n`;
  return new Response(body, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
