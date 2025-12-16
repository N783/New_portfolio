import { portfolioData } from "@/lib/data";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-slate-800 bg-slate-950 py-12"
    >
      <div className="container mx-auto px-6 text-center">
        <h2 className="mb-8 text-2xl font-bold text-white">Let's Connect</h2>
        <div className="flex justify-center gap-8 mb-8">
          {Object.entries(portfolioData.personalInfo.contact).map(
            ([platform, url]) => (
              <a
                key={platform}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-blue-400 capitalize transition-colors"
              >
                {platform}
              </a>
            )
          )}
        </div>
        <p className="text-sm text-slate-600">
          © {new Date().getFullYear()} {portfolioData.personalInfo.name}. All
          rights reserved.
        </p>
      </div>
    </footer>
  );
}
