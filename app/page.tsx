import { pageAlternates } from "@/lib/seo";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Navbar from "@/components/Navbar/navbar";
import Work from "@/components/work";
import Experience from "@/components/Experience";
import LetsBuildSection from "@/components/Contact";

export const metadata = pageAlternates("/");

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Work />
      <Experience />
      <LetsBuildSection />
    </main>
  );
}
