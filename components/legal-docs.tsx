"use client";

import { useEffect, useState } from "react";
import { Printer } from "lucide-react";
import { LEGAL } from "@/lib/data/content";

/** Tabbed legal documents. The URL hash selects the document, so each policy is linkable. */
export function LegalDocs() {
  const [id, setId] = useState<string>(LEGAL[0].hash);

  useEffect(() => {
    const read = () => { const h = window.location.hash.slice(1); if (LEGAL.some((d) => d.hash === h)) setId(h); };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  const doc = LEGAL.find((d) => d.hash === id)!;
  const pick = (h: string) => { setId(h); history.replaceState(null, "", `#${h}`); };

  return (
    <div className="grid gap-12 lg:grid-cols-12">
      <aside className="lg:col-span-3">
        <div className="lg:sticky lg:top-28">
          <div role="tablist" aria-label="Policies" className="no-print flex gap-2 overflow-x-auto lg:block lg:space-y-px">
            {LEGAL.map((d) => (
              <button key={d.id} role="tab" aria-selected={d.hash === id} onClick={() => pick(d.hash)} className={`shrink-0 border px-4 py-3 text-left text-[0.9375rem] transition-colors lg:block lg:w-full lg:border-0 lg:border-l-2 ${d.hash === id ? "border-fg bg-fg text-bg lg:bg-transparent lg:text-fg lg:font-medium" : "border-line text-dim hover:text-fg"}`}>
                {d.label}
              </button>
            ))}
          </div>
          <nav aria-label="On this page" className="mt-10 hidden lg:block">
            <p className="eyebrow">On this page</p>
            <ul className="mt-4 space-y-2 text-[0.875rem]">
              {doc.sections.map((s) => <li key={s.id}><a href={`#${doc.hash}`} onClick={(e) => { e.preventDefault(); document.getElementById(`${doc.id}-${s.id}`)?.scrollIntoView({ behavior: "smooth" }); }} className="text-dim hover:text-fg">{s.title}</a></li>)}
            </ul>
          </nav>
        </div>
      </aside>
      <article role="tabpanel" className="lg:col-span-9" id={doc.hash}>
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-fg pb-6">
          <div><span className="tag tag-accent">{doc.badge}</span><h2 className="display mt-4 text-[clamp(2.5rem,5vw,4rem)]">{doc.title}</h2><p className="mt-2 text-dim">{doc.subtitle}</p></div>
          <button type="button" onClick={() => window.print()} className="btn btn-ghost btn-sm no-print"><Printer size={14} />Print</button>
        </div>
        <p className="mono mt-4 text-[0.75rem] text-faint">Last updated {doc.updated}</p>
        <div className="mt-8 space-y-10">
          {doc.sections.map((s, i) => (
            <section key={s.id} id={`${doc.id}-${s.id}`} className="grid gap-3 sm:grid-cols-12">
              <h3 className="sm:col-span-4"><span className="mono mr-3 text-[0.75rem] text-accent">{String(i + 1).padStart(2, "0")}</span><span className="text-[1.0625rem] font-medium">{s.title}</span></h3>
              <div className="prose-x sm:col-span-8">{s.body.map((p) => <p key={p}>{p}</p>)}</div>
            </section>
          ))}
        </div>
        <p className="mt-14 border-t border-line pt-6 text-[0.8125rem] text-faint">These documents are plain-language summaries. Questions? Contact us on Discord or at info@veloraclouds.vercel.app.</p>
      </article>
    </div>
  );
}
