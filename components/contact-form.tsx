"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { SITE } from "@/lib/site";

const TOPICS = ["Sales question", "Custom quote", "Technical support", "Billing", "Partnership", "Abuse report"];
type Errors = Partial<Record<"name" | "email" | "message", string>>;

/** Validates, then opens the visitor's email app with the message pre-filled (no server needed). */
export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = { name: String(f.get("name") || "").trim(), email: String(f.get("email") || "").trim(), topic: String(f.get("topic")), message: String(f.get("message") || "").trim() };
    const err: Errors = {};
    if (v.name.length < 2) err.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) err.email = "Enter a valid email address.";
    if (v.message.length < 10) err.message = "Write at least a sentence so we can help.";
    setErrors(err);
    if (Object.keys(err).length) { (e.currentTarget.querySelector("[aria-invalid=true]") as HTMLElement | null)?.focus(); return; }
    const body = `${v.message}\n\n— ${v.name} (${v.email})`;
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(`[${v.topic}] from ${v.name}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  if (sent) {
    return (
      <div className="border border-fg p-8" role="status">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-accent text-accent-fg"><Check size={18} /></span>
        <h2 className="display mt-6 text-[2.5rem]">Your email app should be open.</h2>
        <p className="mt-3 text-dim">Press send there and we will reply. For anything urgent, a Discord ticket is faster.</p>
        <button type="button" className="btn btn-ghost btn-sm mt-6" onClick={() => setSent(false)}>Write another</button>
      </div>
    );
  }

  const err = (k: keyof Errors) => errors[k] && <p id={`${k}-err`} className="mt-2 text-[0.8125rem] text-[#c2371b]" role="alert">{errors[k]}</p>;
  return (
    <form onSubmit={submit} noValidate className="grid gap-8 sm:grid-cols-2">
      <div className="field">
        <label htmlFor="name" className="eyebrow">Name</label>
        <input id="name" name="name" autoComplete="name" className="input" aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-err" : undefined} />
        {err("name")}
      </div>
      <div className="field">
        <label htmlFor="email" className="eyebrow">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" className="input" aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-err" : undefined} />
        {err("email")}
      </div>
      <div className="field sm:col-span-2">
        <label htmlFor="topic" className="eyebrow">Topic</label>
        <select id="topic" name="topic" className="select">{TOPICS.map((t) => <option key={t}>{t}</option>)}</select>
      </div>
      <div className="field sm:col-span-2">
        <label htmlFor="message" className="eyebrow">Message</label>
        <textarea id="message" name="message" className="textarea" aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-err" : undefined} />
        {err("message")}
      </div>
      <div className="sm:col-span-2"><button type="submit" className="btn btn-accent">Send message</button></div>
    </form>
  );
}
