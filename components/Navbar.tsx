import { portfolioData } from "@/lib/data";

export default function Navbar() {
  return (
    <nav className="fixed top-0 z-50 w-full border-b border-white/5 bg-slate-950/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-6">
        <a
          href="#"
          className="text-xl font-bold tracking-tight text-white hover:text-blue-400 transition-colors"
        >
          {portfolioData.personalInfo.name}
        </a>
        <div className="hidden md:flex gap-8">
          {["Skills", "Experience", "Projects"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
            >
              {item}
            </a>
          ))}
          <a
            href="#contact"
            className="text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors"
          >
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}
