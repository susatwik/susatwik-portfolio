import Hero from "@/components/Hero";
import AboutUsSection from "@/components/ui/about-us-section";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Timeline from "@/components/Timeline";
import Dock from "@/components/Dock";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Dock />
      <main id="main-content" className="relative min-h-screen text-white">
        <Hero />
        <AboutUsSection />
        <Projects />
        <Skills />
        <Timeline />
        <Contact />
      </main>
    </>
  );
}
