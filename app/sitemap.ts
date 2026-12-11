import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/siteConfig";
import { servicesData } from "@/data/services";
import { hireRolesData } from "@/data/hire";
import { industriesData } from "@/data/industries";
import { blogPostsData, caseStudiesData, solutionsData } from "@/data/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const now = new Date();

  const staticRoutes: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }> = [
    { path: "", changeFrequency: "weekly", priority: 1.0 },
    { path: "/services", changeFrequency: "weekly", priority: 0.9 },
    { path: "/solutions", changeFrequency: "weekly", priority: 0.9 },
    { path: "/industries", changeFrequency: "weekly", priority: 0.9 },
    { path: "/estimate-project", changeFrequency: "monthly", priority: 0.9 },
    { path: "/about", changeFrequency: "monthly", priority: 0.8 },
    { path: "/case-studies", changeFrequency: "monthly", priority: 0.8 },
    { path: "/portfolio", changeFrequency: "monthly", priority: 0.8 },
    { path: "/blog", changeFrequency: "weekly", priority: 0.8 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.8 },
    { path: "/careers", changeFrequency: "monthly", priority: 0.7 },
    { path: "/faqs", changeFrequency: "monthly", priority: 0.7 },
    { path: "/hire-developers", changeFrequency: "monthly", priority: 0.6 },
    { path: "/privacy-policy", changeFrequency: "yearly", priority: 0.4 },
    { path: "/terms-and-conditions", changeFrequency: "yearly", priority: 0.4 },
  ];

  const blogCategories = Array.from(
    new Set(
      blogPostsData.map((b) =>
        b.category.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
      ),
    ),
  );

  const dynamicPaths = [
    ...servicesData.map((s) => ({ path: `/services/${s.slug}`, priority: 0.8 })),
    ...solutionsData.map((s) => ({ path: `/solutions/${s.slug}`, priority: 0.85 })),
    ...industriesData.map((i) => ({ path: `/industries/${i.slug}`, priority: 0.8 })),
    ...caseStudiesData.map((c) => ({ path: `/case-studies/${c.slug}`, priority: 0.8 })),
    ...blogPostsData.map((b) => ({ path: `/blog/${b.slug}`, priority: 0.75 })),
    ...blogCategories.map((cat) => ({ path: `/blog/category/${cat}`, priority: 0.6 })),
    ...hireRolesData.map((h) => ({ path: `/hire-developers/${h.slug}`, priority: 0.6 })),
  ];

  return [
    ...staticRoutes.map((r) => ({
      url: `${base}${r.path}`,
      lastModified: now,
      changeFrequency: r.changeFrequency,
      priority: r.priority,
    })),
    ...dynamicPaths.map((d) => ({
      url: `${base}${d.path}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: d.priority,
    })),
  ];
}
