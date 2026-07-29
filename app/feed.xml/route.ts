import { getLatestArticles, getSiteConfig } from "@/lib/queries";

export const revalidate = 300;

function escapeXml(value: string): string {
  return value.replace(/[<>&'"]/g, (c) =>
    ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" })[c]!
  );
}

export async function GET() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const [config, articles] = await Promise.all([getSiteConfig(), getLatestArticles(50)]);

  const items = articles
    .map((a) => {
      const url = `${siteUrl}/${a.categories?.slug ?? "nota"}/${a.slug}`;
      return `<item>
  <title>${escapeXml(a.titulo)}</title>
  <link>${url}</link>
  <guid>${url}</guid>
  <description>${escapeXml(a.bajada ?? "")}</description>
  <pubDate>${new Date(a.publicado_en).toUTCString()}</pubDate>
</item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
<channel>
  <title>${escapeXml(config.nombre_portal)}</title>
  <link>${siteUrl}</link>
  <description>${escapeXml(config.tagline)}</description>
  <language>es-ar</language>
  ${items}
</channel>
</rss>`;

  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
