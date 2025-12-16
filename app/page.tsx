import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-900 text-slate-200 selection:bg-blue-500/30">
      <Navbar />

      <Hero />

      <div id="skills" className="scroll-mt-20">
        <Skills />
      </div>

      <div id="experience" className="bg-slate-950/30 scroll-mt-20">
        <Experience />
      </div>

      <div id="projects" className="scroll-mt-20">
        <Projects />
      </div>

      <Footer />
    </main>
  );
}
