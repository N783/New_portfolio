import { portfolioData } from "@/lib/data";
import { Download, Github, Linkedin, Mail } from "lucide-react";

export default function Hero() {
  return (
    <section className="flex min-h-[90vh] flex-col items-center justify-center px-6 text-center bg-slate-950 animate-fade-in">
      <h1 className="mb-4 text-5xl font-extrabold tracking-tight sm:text-7xl bg-gradient-to-r from-slate-100 to-slate-500 bg-clip-text text-transparent">
        {portfolioData.personalInfo.name}
      </h1>
      <p className="mb-6 text-xl font-mono text-emerald-400 sm:text-2xl">
        {portfolioData.personalInfo.title}
      </p>
      <p className="mb-10 max-w-2xl text-lg text-slate-400 sm:text-xl">
        {portfolioData.personalInfo.tagline}
      </p>

      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {portfolioData.personalInfo.resumeUrl && (
          <a
            href={portfolioData.personalInfo.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full bg-white px-8 py-3 text-sm font-bold text-slate-900 hover:bg-slate-200 transition-colors shadow-lg shadow-white/10"
          >
            <Download className="w-4 h-4" />
            Download Resume
          </a>
        )}
        <a
          href="#projects"
          className="rounded-full border border-slate-700 bg-transparent px-8 py-3 text-sm font-semibold text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
        >
          View My Work
        </a>
      </div>

      <div className="flex gap-6 mt-auto sm:mt-0">
        <a
          href={portfolioData.personalInfo.contact.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-slate-400 hover:text-white transition-colors p-2 hover:bg-slate-800 rounded-full"
          aria-label="GitHub"
        >
          <Github className="w-6 h-6" />
        </a>
        <a
          href={portfolioData.personalInfo.contact.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="text-slate-400 hover:text-blue-400 transition-colors p-2 hover:bg-slate-800 rounded-full"
          aria-label="LinkedIn"
        >
          <Linkedin className="w-6 h-6" />
        </a>
        <a
          href={`mailto:${portfolioData.personalInfo.contact.email}`}
          className="text-slate-400 hover:text-emerald-400 transition-colors p-2 hover:bg-slate-800 rounded-full"
          aria-label="Email"
        >
          <Mail className="w-6 h-6" />
        </a>
      </div>
    </section>
  );
}
