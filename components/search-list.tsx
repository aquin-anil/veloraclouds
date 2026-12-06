"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Accordion } from "./accordion";

export type Group = { name: string; desc?: string; items: { q: string; a: string }[] };

/** Two-pane searchable Q&A: category rail on the left, answers on the right. */
export function SearchList({ groups, label }: { groups: Group[]; label: string }) {
  const [active, setActive] = useState<string>("All");
  const [term, setTerm] = useState("");
  const t = term.trim().toLowerCase();

  const visible = useMemo(
    () => groups
      .filter((g) => active === "All" || g.name === active)
      .map((g) => ({ ...g, items: g.items.filter((i) => !t || (i.q + " " + i.a).toLowerCase().includes(t)) }))
      .filter((g) => g.items.length),
    [groups, active, t],
  );
  const count = visible.reduce((n, g) => n + g.items.length, 0);

  return (
    <div className="grid gap-12 lg:grid-cols-12">
      <aside className="lg:col-span-3">
        <div className="lg:sticky lg:top-28">
          <label htmlFor="search" className="eyebrow">{label}</label>
          <div className="relative mt-2">
            <Search size={16} className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 text-faint" />
            <input id="search" type="search" className="input pl-7" placeholder="Search…" value={term} onChange={(e) => setTerm(e.target.value)} />
          </div>
          <ul className="mt-8 flex gap-2 overflow-x-auto pb-2 lg:block lg:space-y-px lg:overflow-visible lg:pb-0">
            {["All", ...groups.map((g) => g.name)].map((n) => (
              <li key={n} className="shrink-0">
                <button type="button" onClick={() => setActive(n)} aria-pressed={active === n} className={`w-full whitespace-nowrap border px-4 py-2.5 text-left text-[0.9375rem] transition-colors lg:border-0 lg:border-l-2 lg:px-4 ${active === n ? "border-fg bg-fg text-bg lg:bg-transparent lg:text-fg lg:border-fg lg:font-medium" : "border-line text-dim hover:text-fg lg:border-line"}`}>
                  {n}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </aside>
      <div className="lg:col-span-9">
        <p className="eyebrow mb-6" role="status" aria-live="polite">{count} {count === 1 ? "result" : "results"}</p>
        {visible.length === 0 && <p className="border-t border-fg py-10 text-dim">Nothing matched. Try a shorter word, or ask on Discord.</p>}
        <div className="space-y-14">
          {visible.map((g) => (
            <section key={g.name}>
              <h2 className="display mb-1 text-[2.25rem]">{g.name}</h2>
              {g.desc && <p className="mb-6 text-[0.9375rem] text-dim">{g.desc}</p>}
              <Accordion items={g.items} />
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
