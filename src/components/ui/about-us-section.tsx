import { portfolioProjectCount } from "@/lib/portfolio-projects";

export default function AboutUsSection() {
  return (
    <section id="about" className="bg-[#080e1b] px-5 py-24 text-white sm:px-8">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-[.22em] text-blue-300">About</p>
          <h2 className="text-4xl font-black tracking-tight sm:text-6xl">Designing software that <span className="bg-gradient-to-r from-slate-100 to-blue-400 bg-clip-text text-transparent">does something.</span></h2>
        </div>
        <div className="flex flex-col justify-center gap-5 text-base leading-8 text-slate-300 sm:text-lg">
          <p>I am Susatwik Manuri, a B.Tech Computer Science and Engineering student at SASI Institute of Technology and Engineering, graduating in May 2027. My CGPA is 8.62/10.</p>
          <p>I build AI-assisted applications, full-stack services and practical workflows. At NIT Andhra Pradesh, I worked as Lead Socratic Agent Developer on iMentor from May to August 2026. I completed an AI internship at Infosys Springboard from October to December 2025.</p>
          <div className="mt-3 grid grid-cols-2 gap-4 border-t border-white/10 pt-6">
            <div><p className="text-3xl font-black text-white">{portfolioProjectCount}</p><p className="text-sm text-slate-400">Featured projects</p></div>
            <div><p className="text-3xl font-black text-white">2027</p><p className="text-sm text-slate-400">Graduation year</p></div>
          </div>
        </div>
      </div>
    </section>
  );
}
