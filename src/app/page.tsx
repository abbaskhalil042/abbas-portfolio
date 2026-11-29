import { About } from "@/components/home/About";
import { Experience } from "@/components/home/Experience";
import { Hero } from "@/components/home/Hero";
import { Projects } from "@/components/home/Projects";
import { Skills } from "@/components/home/Skills";
import { Contact } from "@/components/Contact";

export default function HomePage() {
  return (
    <>
      <main id="main">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Experience />
      </main>
      <Contact />
    </>
  );
}
