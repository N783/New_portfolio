import { portfolioData } from "@/lib/data";

export default function Projects() {
  return (
    <section className="container mx-auto px-6 py-20">
      <h2 className="mb-12 text-4xl font-bold text-center text-slate-100">
        Selected Projects
      </h2>
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-8">
        {portfolioData.projects.map((project, index) => (
          <div
            key={index}
            className="group flex flex-col justify-between rounded-2xl bg-slate-800 p-8 shadow-lg transition-transform duration-300 hover:-translate-y-2 hover:bg-slate-750 hover:shadow-2xl border border-slate-700 hover:border-slate-500"
          >
            {/* Header */}
            <div className="mb-6">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                <h3 className="text-2xl font-bold text-white group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-xs font-semibold text-slate-300 bg-slate-700 rounded-full border border-slate-600"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <p className="text-slate-400 italic text-sm">
                {project.shortDescription}
              </p>
            </div>

            {/* Body: Problem vs Solution */}
            <div className="grid gap-6 md:grid-cols-2 mb-8">
              <div className="flex flex-col gap-2">
                <h4 className="flex items-center text-sm font-bold uppercase tracking-wider text-red-400">
                  <span className="mr-2 inline-block h-2 w-2 rounded-full bg-red-400" />
                  The Problem
                </h4>
                <p className="text-sm leading-relaxed text-slate-300">
                  {project.problemSolved}
                </p>
              </div>
              <div className="flex flex-col gap-2">
                <h4 className="flex items-center text-sm font-bold uppercase tracking-wider text-green-400">
                  <span className="mr-2 inline-block h-2 w-2 rounded-full bg-green-400" />
                  My Solution
                </h4>
                <p className="text-sm leading-relaxed text-slate-300">
                  {project.mySolution}
                </p>
              </div>
            </div>

            {/* Footer: Impact & Links */}
            <div className="mt-auto border-t border-slate-700 pt-6">
              <div className="mb-6">
                <h4 className="text-sm font-bold uppercase tracking-wider text-blue-400 mb-2">
                  Business Impact
                </h4>
                <p className="text-lg font-bold text-slate-100">
                  {project.impact}
                </p>
              </div>

              <div className="flex gap-4">
                {project.links.github && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-sm font-semibold text-slate-300 hover:text-white transition-colors"
                  >
                    View Code
                    <svg
                      className="ml-2 w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                      />
                    </svg>
                  </a>
                )}
                {project.links.demo && (
                  <a
                    href={project.links.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-sm font-semibold text-slate-300 hover:text-white transition-colors"
                  >
                    Live Demo
                    <svg
                      className="ml-2 w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                      />
                    </svg>
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
