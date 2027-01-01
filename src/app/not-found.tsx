import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: false } };

export default function NotFound() {
  return (
    <main id="main-content" className="flex min-h-screen flex-col items-center justify-center bg-[#040814] px-6 text-center text-white">
      <p className="text-sm font-semibold uppercase tracking-[.25em] text-blue-300">404 · Page not found</p>
      <h1 className="mt-5 text-5xl font-black tracking-tight sm:text-7xl">Wrong orbit.</h1>
      <p className="mt-5 max-w-md leading-7 text-slate-300">This page does not exist. Return to the portfolio or browse the project archive.</p>
      <div className="mt-9 flex flex-wrap justify-center gap-4">
        <Link href="/" className="rounded-full bg-blue-500 px-6 py-3 font-semibold text-white hover:bg-blue-400">Go home</Link>
        <Link href="/projects" className="rounded-full border border-white/20 px-6 py-3 font-semibold text-white hover:bg-white/10">View projects</Link>
      </div>
    </main>
  );
}
