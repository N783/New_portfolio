import { portfolioData } from "@/lib/data";

export default function Hero() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center px-6 pt-16 text-center bg-slate-900 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-800 via-slate-900 to-slate-900">
      <h1 className="mb-6 text-5xl font-extrabold tracking-tight text-white sm:text-7xl">
        {portfolioData.personalInfo.name}
      </h1>
      <p className="mb-4 text-2xl font-medium text-blue-400 sm:text-3xl">
        {portfolioData.personalInfo.title}
      </p>
      <p className="mb-10 max-w-2xl text-lg text-slate-400 sm:text-xl">
        {portfolioData.personalInfo.tagline}
      </p>
      <div className="flex gap-4">
        <a
          href="#projects"
          className="rounded-full bg-blue-600 px-8 py-3 text-sm font-semibold text-white hover:bg-blue-500 transition-colors shadow-lg shadow-blue-500/20"
        >
          View Projects
        </a>
        <a
          href="#contact"
          className="rounded-full border border-slate-700 bg-slate-800 px-8 py-3 text-sm font-semibold text-slate-300 hover:bg-slate-700 hover:text-white transition-colors"
        >
          Contact Me
        </a>
      </div>
    </section>
  );
}
