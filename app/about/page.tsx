import { pageAlternates } from "@/lib/seo";
import { speakableJsonLd } from "@/lib/schema";
import { SITE_URL } from "@/lib/config";

const pageSlug = "/about";

export const metadata = pageAlternates(pageSlug);

const speakable = speakableJsonLd(`${SITE_URL}${pageSlug}`, "About Brand Name");

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(speakable) }}
      />
      <main className="mx-auto max-w-3xl px-6 py-16">
        <h1 data-speakable className="text-3xl font-semibold">
          About Brand Name
        </h1>
        <p data-speakable className="mt-4">
          Learn more about what we do and why we do it.
        </p>
      </main>
    </>
  );
}
