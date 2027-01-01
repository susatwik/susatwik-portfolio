import type { Metadata } from "next";
import Link from "next/link";
import { portfolioProjects } from "@/lib/portfolio-projects";

export const metadata: Metadata = {
  title: "Projects | AI Agents & Full-Stack Applications",
  description: "Explore software engineering case studies by Susatwik Manuri, including iMentor, RecoveryMate, the Stateful AI Interview Platform, Certify and SASI AICTE IDEA Lab CMS.",
  alternates: { canonical: "/projects" },
  openGraph: { url: "/projects", title: "Projects | Susatwik Manuri" },
};

export default function ProjectArchive() {
  return (
    <main id="main-content" className="min-h-screen bg-[#050914] px-5 pb-24 pt-16 text-white sm:px-8">
      <div className="mx-auto max-w-5xl">
        <Link href="/#projects" className="text-sm font-medium text-blue-300 hover:underline">← Back to portfolio</Link>
        <header className="mb-16 mt-10">
          <p className="text-sm font-semibold uppercase tracking-[.25em] text-blue-300">Project archive · {portfolioProjects.length} case studies</p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl">Engineering work, explained.</h1>
          <p className="mt-5 max-w-2xl leading-relaxed text-slate-300">
            Technical context and personal contributions, without invented usage statistics or unsupported claims.
          </p>
        </header>
        <div className="space-y-8">
          {portfolioProjects.map((project, index) => (
            <article key={project.slug} id={project.slug} className="scroll-mt-10 rounded-3xl border border-white/10 bg-white/[.035] p-6 sm:p-10">
              <p className="text-sm font-semibold uppercase tracking-[.2em] text-blue-300">{String(index + 1).padStart(2, "0")} / {project.category}</p>
              <h2 className="mt-3 text-3xl font-bold">{project.title}</h2>
              <p className="mt-2 text-lg text-slate-300">{project.subtitle}</p>
              <p className="mt-5 leading-7 text-slate-200">{project.summary}</p>
              <dl className="mt-8 grid gap-7 sm:grid-cols-2">
                <div><dt className="font-semibold text-white">Problem</dt><dd className="mt-2 leading-7 text-slate-300">{project.problem}</dd></div>
                <div><dt className="font-semibold text-white">My contribution</dt><dd className="mt-2 leading-7 text-slate-300">{project.contribution}</dd></div>
                <div><dt className="font-semibold text-white">Technical architecture</dt><dd className="mt-2 leading-7 text-slate-300">{project.architecture}</dd></div>
                <div><dt className="font-semibold text-white">Technology stack</dt><dd className="mt-2 leading-7 text-slate-300">{project.stack.join(" · ")}</dd></div>
              </dl>
              <div className="mt-8 flex flex-wrap gap-3">
                {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" className="rounded-full border border-blue-400/50 px-5 py-3 text-sm font-semibold text-blue-100 hover:bg-blue-500/15">View repository ↗</a>}
                {project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10">Open live demo ↗</a>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
