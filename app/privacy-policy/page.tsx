import { pageAlternates } from "@/lib/seo";

const pageSlug = "/privacy-policy";

export const metadata = pageAlternates(pageSlug);

export default function PrivacyPolicyPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-semibold">Privacy Policy</h1>
      <p className="mt-2 text-sm opacity-70">Last updated: [date]</p>

      <section className="mt-8">
        <h2 className="text-xl font-medium">Information we collect</h2>
        <p className="mt-2">[Describe what data you collect and how.]</p>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-medium">How we use it</h2>
        <p className="mt-2">[Describe the purposes of processing.]</p>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-medium">Your rights</h2>
        <p className="mt-2">
          [Access, correction, deletion, and how to request them.]
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-medium">Contact</h2>
        <p className="mt-2">[Contact email or address.]</p>
      </section>
    </main>
  );
}
