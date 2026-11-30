import { pageAlternates } from "@/lib/seo";
import { faqJsonLd, speakableJsonLd } from "@/lib/schema";
import { SITE_URL } from "@/lib/config";

const pageSlug = "/faq";

export const metadata = pageAlternates(pageSlug);

const FAQS = [
  {
    question: "What does Brand Name do?",
    answer: "We help businesses with X, Y, and Z.",
  },
  {
    question: "Where are you based?",
    answer: "We are based in City, India.",
  },
];

const faq = faqJsonLd(FAQS);
const speakable = speakableJsonLd(`${SITE_URL}${pageSlug}`, "FAQ");

export default function FaqPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(speakable) }}
      />
      <main className="mx-auto max-w-3xl px-6 py-16">
        <h1 data-speakable className="text-3xl font-semibold">
          Frequently Asked Questions
        </h1>
        <dl className="mt-8 space-y-6">
          {FAQS.map(({ question, answer }) => (
            <div key={question}>
              <dt className="font-medium">{question}</dt>
              <dd data-speakable className="mt-1">
                {answer}
              </dd>
            </div>
          ))}
        </dl>
      </main>
    </>
  );
}
