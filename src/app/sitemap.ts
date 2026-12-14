import type { MetadataRoute } from "next";
import { portfolioConfig } from "@/config/portfolio";
import { journalArticles } from "@/config/journal";
import { absoluteUrl } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baselineDate = new Date("2026-12-14T00:00:00.000Z");

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl("/"),
      lastModified: baselineDate,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: absoluteUrl("/profile"),
      lastModified: baselineDate,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/skills"),
      lastModified: baselineDate,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: absoluteUrl("/approach"),
      lastModified: baselineDate,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: absoluteUrl("/works"),
      lastModified: baselineDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/journal"),
      lastModified: baselineDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/contact"),
      lastModified: baselineDate,
      changeFrequency: "yearly",
      priority: 0.75,
    },
    {
      url: absoluteUrl("/privacy"),
      lastModified: baselineDate,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const projectRoutes: MetadataRoute.Sitemap = portfolioConfig.projects.map(
    (project) => ({
      url: absoluteUrl(`/works/${project.slug}`),
      lastModified: baselineDate,
      changeFrequency: "monthly",
      priority: 0.8,
    })
  );

  const articleRoutes: MetadataRoute.Sitemap = journalArticles.map(
    (article) => ({
      url: absoluteUrl(`/journal/${article.slug}`),
      lastModified: new Date(article.updatedAt ?? article.publishedAt),
      changeFrequency: "monthly",
      priority: 0.75,
    })
  );

  return [...staticRoutes, ...projectRoutes, ...articleRoutes];
}
