import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/config";
import { SITEMAP_ROUTES } from "@/lib/siteRoutes";
import { getDynamicRoutes } from "@/lib/dynamicRoutes";

// Re-generate at most once per hour; use on-demand revalidation from a CMS webhook for immediacy
export const revalidate = 3600;

const BUILD_TIME = new Date();

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticUrls = SITEMAP_ROUTES.map((route) => ({
    url: route.path === "/" ? SITE_URL : `${SITE_URL}${route.path}`,
    lastModified: BUILD_TIME,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  let dynamicUrls: MetadataRoute.Sitemap = [];
  try {
    const dynamicRoutes = await getDynamicRoutes();
    dynamicUrls = dynamicRoutes.map((route) => ({
      url: `${SITE_URL}${route.path}`,
      lastModified: new Date(route.updatedAt),
    }));
  } catch (error) {
    console.error("Sitemap: failed to load dynamic routes", error);
  }

  return [...staticUrls, ...dynamicUrls];
}
