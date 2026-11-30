# SEO Boilerplate

Server-rendered SEO for every new Next.js project. Metadata, Open Graph, structured data, sitemap and robots all ship from code — no plugins, no client-side tags.

## What's included

- Title template (`%s | Brand`) so every page only sets its own name
- Open Graph + Twitter card tags in server HTML
- `Organization` + `WebSite` JSON-LD in the root layout
- Dynamic sitemap (`/sitemap.xml`) — static routes + CMS items, real `lastModified`
- `robots.ts` — allows all on production, blocks everything on staging automatically
- GA4 via `next/script afterInteractive` — deferred, never blocks rendering
- System font — no external font requests

## Quick start

```bash
# 1. Clone and install
git clone <repo-url> my-project
cd my-project
npm install

# 2. Configure environment
cp .env.example .env.local
# edit .env.local — set NEXT_PUBLIC_SITE_URL and NEXT_PUBLIC_GA_ID

# 3. Run
npm run dev
```

## Per-project checklist

- [ ] `app/layout.tsx` — update `SITE_NAME`, `SITE_TITLE`, `SITE_DESCRIPTION`, `OG_IMAGE`
- [ ] `app/layout.tsx` — update `organizationJsonLd` (type, founding date, social links, address)
- [ ] `lib/siteRoutes.ts` — list all static pages
- [ ] `lib/dynamicRoutes.ts` — replace stub with real CMS/DB fetch
- [ ] `public/` — add `og.png` (1200×630), `favicon-32x32.png`, `favicon-16x16.png`, `apple-touch-icon.png`, `logo.png`
- [ ] `app/layout.tsx` — set `<html lang>` to the correct locale
- [ ] Each page — export `generateMetadata` with its own `title`, `description`, and `alternates.canonical`

## File structure

```
app/
  layout.tsx          metadata, OG, Twitter, JSON-LD, analytics
  sitemap.ts          /sitemap.xml
  robots.ts           /robots.txt
  page.tsx            home page (replace with real content)
lib/
  siteRoutes.ts       static sitemap routes
  dynamicRoutes.ts    CMS/DB sitemap routes (stub — replace)
public/
  og.png              1200×630 share image
  favicon-32x32.png
  favicon-16x16.png
  apple-touch-icon.png
  logo.png
.env.example          copy to .env.local
```

## Staging vs production

`robots.ts` reads `NEXT_PUBLIC_SITE_URL`. If the variable is not set (e.g. on a staging Vercel preview), it disallows all crawlers automatically. Set the variable only in production.

## Sitemap

- Static pages come from `lib/siteRoutes.ts`
- CMS/DB pages come from `lib/dynamicRoutes.ts` — each needs a `path` and `updatedAt`
- Revalidates every hour; trigger on-demand from a CMS webhook for immediate updates
- Over 50,000 URLs: switch to `generateSitemaps()` for a sitemap index

## Per-page SEO

```tsx
// app/about/page.tsx
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",           // renders as "About | Brand Name"
  description: "...",
  alternates: { canonical: "/about" },
};
```

For unique OG images per page use `generateMetadata` with `ImageResponse`.
