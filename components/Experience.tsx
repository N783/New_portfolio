import { portfolioData } from "@/lib/data";

export default function Experience() {
  return (
    <section className="container mx-auto px-6 py-20 bg-slate-900/50">
      <h2 className="mb-12 text-4xl font-bold text-center text-slate-100">
        Work Experience
      </h2>
      <div className="max-w-3xl mx-auto space-y-8">
        {portfolioData.experience.map((job, index) => (
          <div key={index} className="relative pl-8 md:pl-0">
            {/* Timeline Line (Hidden on mobile, visible on md+) */}
            <div className="hidden md:block absolute left-[50%] top-0 bottom-0 w-px bg-slate-700 -translate-x-1/2"></div>

            {/* Mobile Timeline Line */}
            <div className="md:hidden absolute left-0 top-0 bottom-0 w-px bg-slate-700"></div>

            <div
              className={`md:flex items-start justify-between group ${
                index % 2 === 0 ? "flex-row-reverse" : ""
              }`}
            >
              {/* Timeline Dot */}
              <div className="absolute left-[-5px] md:left-1/2 md:-translate-x-[5px] top-6 w-2.5 h-2.5 rounded-full bg-blue-500 ring-4 ring-slate-900"></div>

              {/* Content Side */}
              <div className="md:w-[45%] mb-2 md:mb-0">
                <div className="p-6 rounded-xl bg-slate-800 border border-slate-700 hover:border-blue-500/30 transition-colors shadow-sm">
                  <div className="flex flex-col mb-4">
                    <h3 className="text-xl font-bold text-white mb-1">
                      {job.role}
                    </h3>
                    <div className="flex justify-between items-center">
                      <span className="text-blue-400 font-medium">
                        {job.company}
                      </span>
                      <span className="text-xs text-slate-500 font-mono py-1 px-2 bg-slate-900 rounded">
                        {job.period}
                      </span>
                    </div>
                  </div>
                  <ul className="space-y-2 list-disc list-inside text-slate-300 text-sm">
                    {job.description.map((desc, i) => (
                      <li key={i} className="leading-relaxed">
                        {desc}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Spacer Side */}
              <div className="md:w-[45%]"></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
