import { portfolioData } from "@/lib/data";

export default function Skills() {
  return (
    <section className="container mx-auto px-6 py-20">
      <h2 className="mb-12 text-4xl font-bold text-center text-slate-100">
        Technical Skills
      </h2>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {portfolioData.skills.map((skillGroup, index) => (
          <div
            key={index}
            className="rounded-xl bg-slate-800/50 p-6 border border-slate-700/50 hover:border-slate-600 transition-colors"
          >
            <h3 className="mb-4 text-xl font-semibold text-blue-400">
              {skillGroup.category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {skillGroup.items.map((skill, i) => (
                <span
                  key={i}
                  className="px-3 py-1 text-sm text-slate-300 bg-slate-800 rounded-full border border-slate-700 hover:text-white hover:border-slate-500 transition-all cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
