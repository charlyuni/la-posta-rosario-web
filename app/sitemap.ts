import type { MetadataRoute } from "next";
import { getCategories, getLatestArticles } from "@/lib/queries";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const [categories, articles] = await Promise.all([getCategories(), getLatestArticles(500)]);

  const home: MetadataRoute.Sitemap = [{ url: siteUrl, changeFrequency: "hourly", priority: 1 }];

  const categoryEntries: MetadataRoute.Sitemap = categories.map((c) => ({
    url: `${siteUrl}/${c.slug}`,
    changeFrequency: "hourly",
    priority: 0.7,
  }));

  const articleEntries: MetadataRoute.Sitemap = articles.map((a) => ({
    url: `${siteUrl}/${a.categories?.slug ?? "nota"}/${a.slug}`,
    lastModified: a.actualizado_en,
    changeFrequency: "daily",
    priority: 0.9,
  }));

  const legales: MetadataRoute.Sitemap = ["quienes-somos", "privacidad", "terminos"].map((p) => ({
    url: `${siteUrl}/${p}`,
    changeFrequency: "yearly",
    priority: 0.2,
  }));

  return [...home, ...categoryEntries, ...articleEntries, ...legales];
}
