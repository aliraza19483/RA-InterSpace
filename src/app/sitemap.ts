import type { MetadataRoute } from "next";
import { PACKAGES, ROOM_CATEGORIES, BLOG_POSTS, REGIONS } from "@/data/siteData";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://rainterspace.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/offers",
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
    changeFrequency: route === "" || route === "/offers" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/offers" ? 0.95 : 0.8,
  }));

  const packageRoutes: MetadataRoute.Sitemap = PACKAGES.map((pkg) => ({
    url: `${SITE_URL}/offers/${pkg.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9,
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

  const locationRoutes: MetadataRoute.Sitemap = REGIONS.map((reg) => ({
    url: `${SITE_URL}/location/${reg.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    ...staticRoutes,
    ...packageRoutes,
    ...productRoutes,
    ...blogRoutes,
    ...locationRoutes,
  ];
}
