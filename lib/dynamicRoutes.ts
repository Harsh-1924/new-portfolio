export interface DynamicRoute {
  path: string;
  updatedAt: string; // ISO 8601
}

/**
 * Replace this stub with a real CMS/DB fetch.
 * Each item must return a `path` (e.g. "/blog/my-post") and
 * `updatedAt` so the sitemap reflects real lastmod dates.
 *
 * Example with a CMS:
 *   const posts = await cms.getPosts({ status: "published" });
 *   return posts.map((p) => ({ path: `/blog/${p.slug}`, updatedAt: p.updatedAt }));
 */
export async function getDynamicRoutes(): Promise<DynamicRoute[]> {
  return [];
}
