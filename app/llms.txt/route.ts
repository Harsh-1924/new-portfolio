import { SITEMAP_ROUTES } from "@/lib/siteRoutes";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.example.com";
const SITE_NAME = "Brand Name";
const SITE_DESCRIPTION =
  "One or two sentences describing the business and what it offers.";

export async function GET() {
  const pages = SITEMAP_ROUTES.map(
    (route) =>
      `- [${route.path === "/" ? "Home" : route.path.replace("/", "")}](${
        route.path === "/" ? SITE_URL : `${SITE_URL}${route.path}`
      })`
  ).join("\n");

  const body = `# ${SITE_NAME}

> ${SITE_DESCRIPTION}

## Pages

${pages}

## Notes

- All pages are server-rendered and indexable.
- Sitemap: ${SITE_URL}/sitemap.xml
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
