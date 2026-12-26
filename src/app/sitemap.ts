import type { MetadataRoute } from "next";
import { ROOM_CATEGORIES, BLOG_POSTS, REGIONS } from "@/data/siteData";
import { HYDERABAD_AREAS } from "@/data/hyderabadAreas";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://rainterspace.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/products",
    "/services",
    "/gallery",
    "/locations",
    "/blog",
    "/company",
    "/contact",
    "/privacy-policy",
    "/terms",
  ].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));

  const productRoutes: MetadataRoute.Sitemap = ROOM_CATEGORIES.map((cat) => ({
    url: `${SITE_URL}/products/${cat.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const blogRoutes: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const locationRoutes: MetadataRoute.Sitemap = [
    ...REGIONS.map((reg) => ({
      url: `${SITE_URL}/location/${reg.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...HYDERABAD_AREAS.map((area) => ({
      url: `${SITE_URL}/location/${area.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
  ];

  return [
    ...staticRoutes,
    ...productRoutes,
    ...blogRoutes,
    ...locationRoutes,
  ];
}
