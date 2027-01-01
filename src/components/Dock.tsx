"use client";

import { useState } from "react";
import Link from "next/link";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

export default function Dock() {
  const [open, setOpen] = useState(false);
  return (
    <nav aria-label="Primary navigation" className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#040814]/90 backdrop-blur-xl">
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="#home" className="shrink-0 text-base font-black tracking-tight text-white focus-visible:outline-2 focus-visible:outline-blue-300">
          SM<span className="text-blue-400">.</span>
          <span className="sr-only">Susatwik Manuri — Home</span>
        </Link>
        <button type="button" className="rounded-lg border border-white/20 px-4 py-2 text-sm font-medium text-white focus-visible:outline-2 focus-visible:outline-blue-300 md:hidden" aria-controls="mobile-menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <div className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm font-medium text-slate-300 transition-colors hover:text-blue-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300">
              {link.label}
            </Link>
          ))}
        </div>
      </div>
      {open && <div id="mobile-menu" className="grid gap-1 border-t border-white/10 bg-[#060c19] px-5 py-3 md:hidden">
        {links.map((link) => <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="rounded-lg px-4 py-3 text-base text-white hover:bg-blue-500/15 focus-visible:outline-2 focus-visible:outline-blue-300">{link.label}</Link>)}
      </div>}
    </nav>
  );
}
