const experience = [
  {
    period: "May – August 2026",
    role: "Lead Socratic Agent Developer",
    organization: "NIT Andhra Pradesh · iMentor",
    detail: "Contributed to the development and integration of a question-led AI learning experience.",
  },
  {
    period: "October – December 2025",
    role: "AI Intern",
    organization: "Infosys Springboard",
    detail: "Gained practical experience with AI development and machine learning workflows.",
  },
  {
    period: "Expected May 2027",
    role: "B.Tech Computer Science and Engineering",
    organization: "SASI Institute of Technology and Engineering",
    detail: "CGPA: 8.62/10.",
  },
];

export default function Timeline() {
  return (
    <section id="journey" className="bg-[#070b14] px-5 py-24 text-white sm:px-8">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-[.22em] text-blue-300">Experience & education</p>
        <h2 className="mb-12 mt-3 text-4xl font-black tracking-tight sm:text-6xl">My journey.</h2>
        <ol className="grid gap-5 md:grid-cols-3">
          {experience.map((item) => (
            <li key={item.role} className="rounded-3xl border border-white/10 bg-white/[.035] p-7">
              <p className="text-sm font-semibold text-blue-300">{item.period}</p>
              <h3 className="mt-4 text-xl font-bold">{item.role}</h3>
              <p className="mt-2 text-sm text-slate-200">{item.organization}</p>
              <p className="mt-4 text-sm leading-7 text-slate-400">{item.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
