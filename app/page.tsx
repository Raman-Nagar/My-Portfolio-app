import Intro from "@/components/intro";
import CredibilityStrip from "@/components/credibility-strip";
import Projects from "@/components/projects";
import Services from "@/components/services";
import Process from "@/components/process";
import Experience from "@/components/experience";
import About from "@/components/about";
import Skills from "@/components/skills";
import Contact from "@/components/contact";

export default function Home() {
  return (
    <main id="main-content">
      <Intro />
      <CredibilityStrip />
      <Projects />
      <Services />
      <Process />
      <Experience />
      <About />
      <Skills />
      <Contact />
    </main>
  );
}
