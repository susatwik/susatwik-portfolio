import Image from "next/image";

export default function Hero() {
  return (
    <section id="home" className="hero-atmosphere relative flex min-h-[min(820px,100svh)] items-center overflow-hidden bg-[#040814] px-5 pb-20 pt-28 sm:px-8 lg:px-12">
      <div aria-hidden="true" className="hero-particles absolute inset-0 opacity-60" />
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.2fr_.8fr]">
        <div className="min-w-0">
          <p className="mb-6 inline-flex rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[.2em] text-blue-200">
            Software Engineer · AI & Full-Stack Developer
          </p>
          <h1 className="max-w-4xl text-[clamp(3.15rem,8vw,7rem)] font-black leading-[.98] tracking-[-.07em] text-white">
            Susatwik <span className="block bg-gradient-to-br from-white via-slate-300 to-blue-500 bg-clip-text text-transparent">Manuri.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-slate-300 sm:text-xl">
            I build intelligent applications, AI agents and full-stack products, with a focus on systems that solve real problems.
          </p>
          <p className="mt-3 text-sm leading-6 text-slate-400">
            B.Tech Computer Science & Engineering · SASI Institute of Technology and Engineering · May 2027
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className="rounded-full bg-blue-500 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">View projects</a>
            <a href="/resume.pdf" download="Susatwik_Manuri_Resume.pdf" className="rounded-full border border-white/25 bg-white/10 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300">Download résumé</a>
            <a href="#contact" className="rounded-full border border-blue-400/40 px-6 py-3 font-semibold text-blue-200 transition-colors hover:bg-blue-400/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300">Contact</a>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[380px] lg:max-w-[480px]">
          <div aria-hidden="true" className="absolute -inset-5 rounded-[38px] bg-blue-500/15 blur-3xl" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] border border-blue-300/20 bg-gradient-to-br from-blue-950 via-slate-900 to-black shadow-[0_24px_100px_rgba(37,99,235,.18)]">
            <Image src="/s.jpeg" alt="Portrait of Susatwik Manuri" fill priority sizes="(max-width: 1024px) 90vw, 480px" className="object-cover object-center" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040814]/60 via-transparent to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
