"use client";

import { useState, type FormEvent } from "react";

type FormFields = { name: string; email: string; message: string };
const initial: FormFields = { name: "", email: "", message: "" };

export default function Contact() {
  const [fields, setFields] = useState<FormFields>(initial);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    setError("");
    try {
      const response = await fetch("https://formsubmit.co/ajax/sathwvikmanuri@gmail.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: fields.name.trim(),
          email: fields.email.trim(),
          message: fields.message.trim(),
          _subject: "Portfolio inquiry",
          _template: "table",
          _captcha: "true",
        }),
      });
      const result: unknown = await response.json().catch(() => null);
      const rejected = typeof result === "object" && result !== null &&
        "success" in result && (result as { success: unknown }).success === "false";
      if (!response.ok || rejected) throw new Error("The contact service could not accept your message.");
      setStatus("success");
      setFields(initial);
    } catch {
      setStatus("error");
      setError("Your message was not sent. Please use the email link instead.");
    }
  }

  return (
    <section id="contact" className="bg-[#080e1b] px-5 py-24 pb-32 text-white sm:px-8">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[.22em] text-blue-300">Connect</p>
          <h2 className="mt-4 text-4xl font-black tracking-tight sm:text-6xl">Let&apos;s build something <span className="bg-gradient-to-r from-white to-blue-400 bg-clip-text text-transparent">useful.</span></h2>
          <p className="mt-6 max-w-lg leading-8 text-slate-300">For software engineering, full-stack and AI opportunities, contact me directly or send a message here.</p>
          <div className="mt-8 flex flex-wrap gap-5 text-sm font-medium">
            <a href="mailto:sathwvikmanuri@gmail.com" className="break-all text-blue-200 underline-offset-4 hover:underline">sathwvikmanuri@gmail.com</a>
            <a href="https://github.com/susatwik" target="_blank" rel="noopener noreferrer" className="text-blue-200 underline-offset-4 hover:underline">GitHub ↗</a>
            <a href="https://www.linkedin.com/in/susatwik/" target="_blank" rel="noopener noreferrer" className="text-blue-200 underline-offset-4 hover:underline">LinkedIn ↗</a>
          </div>
          <a href="/resume.pdf" download="Susatwik_Manuri_Resume.pdf" className="mt-10 inline-flex rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">Download résumé</a>
        </div>
        <form onSubmit={submit} className="space-y-5 rounded-3xl border border-white/10 bg-white/[.035] p-6 sm:p-9" aria-label="Contact Susatwik Manuri">
          <div>
            <label htmlFor="contact-name" className="mb-2 block text-sm font-semibold text-slate-200">Name</label>
            <input id="contact-name" name="name" autoComplete="name" required maxLength={100} value={fields.name} onChange={e => setFields({ ...fields, name: e.target.value })} className="w-full rounded-xl border border-white/20 bg-black/30 px-4 py-3 text-white placeholder:text-slate-500 focus-visible:outline-2 focus-visible:outline-blue-300" placeholder="Your name" />
          </div>
          <div>
            <label htmlFor="contact-email" className="mb-2 block text-sm font-semibold text-slate-200">Email</label>
            <input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} value={fields.email} onChange={e => setFields({ ...fields, email: e.target.value })} className="w-full rounded-xl border border-white/20 bg-black/30 px-4 py-3 text-white placeholder:text-slate-500 focus-visible:outline-2 focus-visible:outline-blue-300" placeholder="you@example.com" />
          </div>
          <div>
            <label htmlFor="contact-message" className="mb-2 block text-sm font-semibold text-slate-200">Message</label>
            <textarea id="contact-message" name="message" required minLength={10} maxLength={3000} rows={5} value={fields.message} onChange={e => setFields({ ...fields, message: e.target.value })} className="w-full resize-y rounded-xl border border-white/20 bg-black/30 px-4 py-3 text-white placeholder:text-slate-500 focus-visible:outline-2 focus-visible:outline-blue-300" placeholder="Tell me about your project or opportunity" />
          </div>
          <p className="text-xs leading-5 text-slate-400">This form uses FormSubmit to deliver messages by email. Do not include passwords or sensitive information.</p>
          <div aria-live="polite" role="status" className={status === "error" ? "text-sm text-red-300" : "text-sm text-blue-200"}>
            {status === "success" ? "Message submitted. Thank you for reaching out." : status === "error" ? error : ""}
          </div>
          <button type="submit" disabled={status === "sending"} className="w-full rounded-full bg-blue-500 px-6 py-3 font-semibold text-white transition hover:bg-blue-400 disabled:cursor-wait disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300">{status === "sending" ? "Sending…" : "Send message"}</button>
        </form>
      </div>
      <footer className="mx-auto mt-20 max-w-7xl border-t border-white/10 pt-7 text-center text-sm text-slate-400">© {new Date().getFullYear()} Susatwik Manuri. All rights reserved.</footer>
    </section>
  );
}
