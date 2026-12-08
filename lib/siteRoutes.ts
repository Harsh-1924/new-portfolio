import type { MetadataRoute } from "next";

type ChangeFrequency = NonNullable<
  MetadataRoute.Sitemap[number]["changeFrequency"]
>;

interface SitemapRoute {
  path: string;
  priority?: number;
  changeFrequency?: ChangeFrequency;
}

// Add every static page here. CMS/DB pages are handled in dynamicRoutes.ts.
export const SITEMAP_ROUTES: SitemapRoute[] = [
  { path: "/", priority: 1.0, changeFrequency: "weekly" },
  // { path: "/about", priority: 0.8, changeFrequency: "monthly" },
  // { path: "/faq", priority: 0.7, changeFrequency: "monthly" },
  // { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" },
];
