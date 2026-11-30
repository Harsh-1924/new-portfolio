// ─── FAQPage ──────────────────────────────────────────────────────────────────
// Use on any page that has a FAQ section.
// Renders as rich results in Google and signals Q&A content to AI overviews.

interface FaqItem {
  question: string;
  answer: string;
}

export function faqJsonLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

// ─── WebPage + Speakable ──────────────────────────────────────────────────────
// Speakable tells Google (and AI assistants) which parts of the page are
// suitable for audio playback / summarisation.
// cssSelector targets elements by class or tag — tune per page.

export function speakableJsonLd(
  url: string,
  name: string,
  cssSelector: string[] = ["h1", "h2", "[data-speakable]"]
) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name,
    url,
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector,
    },
  };
}
