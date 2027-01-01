"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { portfolioProjects } from "@/lib/portfolio-projects";

type Category = "All" | "AI Agents" | "Full Stack" | "Platforms";
const filters: Category[] = ["All", "AI Agents", "Full Stack", "Platforms"];

export default function Projects() {
  const [filter, setFilter] = useState<Category>("All");
  const visible = portfolioProjects.filter(
    (project) => filter === "All" || project.category === filter
  );

  return (
    <section id="projects" aria-labelledby="projects-title" className="relative bg-[#070b14] px-4 py-24 sm:px-6 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[.24em] text-blue-300">Selected work · {portfolioProjects.length} projects</p>
            <h2 id="projects-title" className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Projects <span className="bg-gradient-to-r from-slate-100 via-blue-300 to-blue-500 bg-clip-text text-transparent">with purpose.</span>
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300">
              Real software engineering work across intelligent agents, business automation, and developer platforms.
              Project descriptions identify the problem, contribution and architecture without fabricated numbers.
            </p>
          </div>
          <Link href="/projects" className="w-fit rounded-full border border-blue-400/40 px-5 py-3 text-sm font-semibold text-blue-100 transition hover:bg-blue-400/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300">Project archive →</Link>
        </div>

        <div role="group" aria-label="Filter projects" className="mb-8 flex flex-wrap gap-2">
          {filters.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setFilter(category)}
              aria-pressed={filter === category}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300 ${filter === category ? "border-blue-400 bg-blue-500/20 text-white" : "border-white/15 text-slate-300 hover:border-blue-400/50 hover:text-white"}`}
            >
              {category}
            </button>
          ))}
        </div>

        <div aria-live="polite" className="sr-only">Showing {visible.length} projects</div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {visible.map((project, index) => (
            <article key={project.slug} className={`group flex min-w-0 flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#101827] transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/50 hover:shadow-[0_18px_60px_rgba(37,99,235,.13)] ${index === 0 && filter === "All" ? "md:col-span-2" : ""}`}>
              {project.image ? (
                <div className="relative aspect-[16/9] overflow-hidden bg-slate-900">
                  <Image src={project.image} alt={`Application screenshot for ${project.title}`} fill sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.025]" />
                </div>
              ) : (
                <div className="flex aspect-[16/9] items-center justify-center border-b border-white/5 bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,.25),transparent_60%),linear-gradient(120deg,#0b1220,#101e36)] px-6">
                  <span aria-hidden="true" className="max-w-full break-words text-center text-2xl font-black tracking-tight text-blue-100/80 sm:text-4xl">{project.title}</span>
                </div>
              )}
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-bold uppercase tracking-[.18em] text-blue-300">{project.category}</p>
                <h3 className="mt-3 text-2xl font-bold text-white">{project.title}</h3>
                <p className="mt-1 text-sm text-slate-300">{project.subtitle}</p>
                <p className="mt-4 flex-1 text-sm leading-7 text-slate-300">{project.summary}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.slice(0, 4).map((technology) => <span key={technology} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-200">{technology}</span>)}
                </div>
                <div className="mt-6 flex flex-wrap gap-4 border-t border-white/10 pt-5 text-sm font-semibold">
                  <Link href={`/projects#${project.slug}`} className="text-blue-300 hover:text-blue-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300">Case study →</Link>
                  {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-slate-200 underline-offset-4 hover:underline">GitHub ↗</a>}
                  {project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer" className="text-slate-200 underline-offset-4 hover:underline">Live demo ↗</a>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
