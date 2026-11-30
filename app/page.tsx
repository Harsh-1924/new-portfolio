import { pageAlternates } from "@/lib/seo";

export const metadata = pageAlternates("/");

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center">
      <p className="text-gray-500">Replace this with your page content.</p>
    </main>
  );
}
