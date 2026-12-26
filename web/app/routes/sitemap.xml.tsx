import { format } from "date-fns";

const BASE_URL = "https://zimbabwegoldexchangerates.icep0ps.dev";

export async function loader() {
  const today = format(new Date(), "yyyy-MM-dd");
  const staticPages = [
    {
      loc: `${BASE_URL}/`,
      lastmod: today,
      changefreq: "daily",
      priority: "1.0",
    },
    {
      loc: `${BASE_URL}/history`,
      lastmod: today,
      changefreq: "daily",
      priority: "0.8",
    },
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${staticPages
  .map(
    (page) => `  <url>
    <loc>${page.loc}</loc>
    <lastmod>${page.lastmod}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
