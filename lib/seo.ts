import type { Metadata } from "next";
import { LOCALES } from "@/lib/config";

export function pageAlternates(slug: string): Metadata {
  return {
    alternates: {
      canonical: slug,
      languages: Object.fromEntries(
        Object.entries(LOCALES).map(([locale, base]) => [
          locale,
          `${base}${slug}`,
        ]),
      ),
    },
  };
}
