export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.example.com";

// Hreflang: one entry per locale. Remove for single-language sites.
export const LOCALES: Record<string, string> = {
  en: SITE_URL,
  // "fr": "https://www.example.fr",
  "x-default": SITE_URL,
};
